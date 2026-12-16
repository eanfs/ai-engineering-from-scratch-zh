// Codemap scanner: walks the repo, extracts imports/exports/symbols, emits JSON.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname, dirname, resolve } from "node:path";

const ROOT = resolve(process.argv[2] ?? ".");
const SKIP_DIRS = new Set(["node_modules", ".git", ".hypit", "__pycache__", "tts-cache", ".reports", ".remember"]);
const SRC_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".py"]);
const SKIP_EXT = new Set([".mp4", ".wav", ".jpg", ".png", ".srt", ".svml", ".zip"]);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    let st;
    try { st = statSync(full); } catch { continue; }
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT);

// --- import extraction -------------------------------------------------------
function tsImports(src) {
  const out = [];
  const re = /(?:^|\n)\s*import\s+(?:type\s+)?(?:([\w*{},\s$]+?)\s+from\s+)?["']([^"']+)["']|(?:^|\n)\s*export\s+(?:type\s+)?(?:\*|\{[^}]*\})\s+from\s+["']([^"']+)["']|require\(\s*["']([^"']+)["']\s*\)|import\(\s*["']([^"']+)["']\s*\)/g;
  let m;
  while ((m = re.exec(src))) {
    const spec = m[2] ?? m[3] ?? m[4] ?? m[5];
    if (spec) out.push({ spec, clause: (m[1] ?? "").replace(/\s+/g, " ").trim() });
  }
  return out;
}

function pyImports(src) {
  const out = [];
  const re = /^\s*(?:from\s+([\w.]+)\s+import\s+([^\n#]+)|import\s+([\w.,\s]+))/gm;
  let m;
  while ((m = re.exec(src))) {
    if (m[1]) out.push({ spec: m[1], clause: m[2].trim().replace(/\s+/g, " ") });
    else for (const mod of m[3].split(",")) out.push({ spec: mod.trim(), clause: "" });
  }
  return out;
}

function tsExports(src) {
  const names = new Set();
  for (const m of src.matchAll(/export\s+(?:async\s+)?(?:function|class|const|let|var|interface|type|enum)\s+([A-Za-z_$][\w$]*)/g)) names.add(m[1]);
  for (const m of src.matchAll(/export\s*\{([^}]*)\}/g))
    for (const part of m[1].split(",")) {
      const t = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop();
      if (t && /^[A-Za-z_$][\w$]*$/.test(t)) names.add(t);
    }
  for (const m of src.matchAll(/export\s+default\s+(?:async\s+)?(?:function|class)\s+([A-Za-z_$][\w$]*)?/g)) names.add(m[1] ?? "default");
  return [...names];
}

function pyExports(src) {
  const names = new Set();
  for (const m of src.matchAll(/^(?:async\s+)?def\s+([A-Za-z_]\w*)/gm)) names.add(m[1]);
  for (const m of src.matchAll(/^class\s+([A-Za-z_]\w*)/gm)) names.add(m[1]);
  for (const m of src.matchAll(/^([A-Z][A-Z0-9_]{2,})\s*=/gm)) names.add(m[1]);
  return [...names].filter(n => !n.startsWith("_"));
}

function topLevelFns(src, ext) {
  const names = new Set();
  const re = ext === ".py" ? /^(?:async\s+)?def\s+([A-Za-z_]\w*)/gm
    : /^(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/gm;
  for (const m of src.matchAll(re)) names.add(m[1]);
  return [...names];
}

const records = [];
for (const full of files) {
  const rel = relative(ROOT, full).replaceAll("\\", "/");
  const ext = extname(full);
  if (SKIP_EXT.has(ext)) continue;
  if (ext === ".json") {
    records.push({ path: rel, kind: "data", bytes: statSync(full).size });
    continue;
  }
  if (!SRC_EXT.has(ext)) {
    records.push({ path: rel, kind: "asset", bytes: statSync(full).size });
    continue;
  }
  const src = readFileSync(full, "utf8");
  const isPy = ext === ".py";
  const loc = src.split("\n").length;
  records.push({
    path: rel, kind: "source", lang: isPy ? "python" : "typescript", loc,
    bytes: statSync(full).size,
    imports: isPy ? pyImports(src) : tsImports(src),
    exports: isPy ? pyExports(src) : tsExports(src),
    functions: topLevelFns(src, ext),
    testCount: (src.match(/\b(?:test|it)\s*\(/g) ?? []).length,
  });
}

// --- resolve internal edges --------------------------------------------------
const byPath = new Map(records.map(r => [r.path, r]));
const edges = [];
for (const r of records) {
  if (r.kind !== "source") continue;
  for (const imp of r.imports) {
    let target = null;
    const spec = imp.spec;
    let resolved = null;
    if (spec.startsWith(".")) resolved = resolve(dirname(join(ROOT, r.path)), spec);
    else if (spec.startsWith("@production/") || spec.startsWith("@hypit/")) resolved = null;
    if (resolved) {
      for (const cand of [resolved, resolved + ".ts", resolved + ".js", resolved + ".py", join(resolved, "index.ts"), join(resolved, "index.js"), join(resolved, "package.json")]) {
        const relCand = relative(ROOT, cand).replaceAll("\\", "/");
        if (byPath.has(relCand)) { target = relCand; break; }
      }
    }
    edges.push({ from: r.path, to: target, spec, external: !target, clause: imp.clause });
  }
}

// --- per-directory rollup ----------------------------------------------------
const dirs = new Map();
for (const r of records) {
  const d = r.path.includes("/") ? dirname(r.path) : ".";
  if (!dirs.has(d)) dirs.set(d, { files: 0, loc: 0, bytes: 0, tests: 0 });
  const cur = dirs.get(d);
  cur.files++; cur.loc += r.loc ?? 0; cur.bytes += r.bytes; cur.tests += r.testCount ?? 0;
}

const externals = new Map();
for (const e of edges) if (e.external) externals.set(e.spec, (externals.get(e.spec) ?? 0) + 1);

const summary = {
  scannedAt: new Date().toISOString().slice(0, 10),
  root: ROOT,
  totals: {
    files: records.length,
    source: records.filter(r => r.kind === "source").length,
    loc: records.reduce((a, r) => a + (r.loc ?? 0), 0),
    tests: records.reduce((a, r) => a + (r.testCount ?? 0), 0),
  },
  byLang: Object.entries(records.filter(r => r.kind === "source").reduce((a, r) => { a[r.lang] = (a[r.lang] ?? 0) + 1; return a; }, {})),
  externals: [...externals].sort((a, b) => b[1] - a[1]),
  dirs: [...dirs].sort((a, b) => b[1].loc - a[1].loc),
  records, edges,
};

writeFileSync(join(ROOT, ".reports", "codemap-scan.json"), JSON.stringify(summary, null, 2));

console.log(`files=${summary.totals.files} source=${summary.totals.source} loc=${summary.totals.loc} tests=${summary.totals.tests}`);
console.log(`langs: ${JSON.stringify(summary.byLang)}`);
console.log("\ntop dirs by LOC:");
for (const [d, v] of summary.dirs.slice(0, 18)) console.log(`  ${String(v.loc).padStart(6)}  f=${String(v.files).padStart(3)}  ${d}`);
console.log("\nexternal deps:");
for (const [s, n] of summary.externals.slice(0, 25)) console.log(`  ${String(n).padStart(4)}x  ${s}`);
