// Compares the current codemap scan against the stored baseline snapshot.
// Structural fingerprint per source file: exports + imports + LOC bucket.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const ROOT = process.argv[2] ?? ".";
const SNAPSHOT = join(ROOT, ".reports", "codemap-baseline.json");
const scan = JSON.parse(readFileSync(join(ROOT, ".reports", "codemap-scan.json"), "utf8"));

const fingerprints = {};
for (const r of scan.records) {
  if (r.kind !== "source") continue;
  const shape = [
    r.lang, r.loc,
    ...(r.exports ?? []).slice().sort(),
    ...(r.imports ?? []).map(i => i.spec).sort(),
  ].join("|");
  fingerprints[r.path] = { hash: createHash("sha256").update(shape).digest("hex").slice(0, 12), loc: r.loc, exports: (r.exports ?? []).length };
}

const prev = existsSync(SNAPSHOT) ? JSON.parse(readFileSync(SNAPSHOT, "utf8")) : null;
const prevFp = prev?.fingerprints ?? {};

const added = Object.keys(fingerprints).filter(p => !prevFp[p]);
const removed = Object.keys(prevFp).filter(p => !fingerprints[p]);
const changed = Object.keys(fingerprints).filter(p => prevFp[p] && prevFp[p].hash !== fingerprints[p].hash);
const unchanged = Object.keys(fingerprints).filter(p => prevFp[p] && prevFp[p].hash === fingerprints[p].hash);
const total = new Set([...Object.keys(fingerprints), ...Object.keys(prevFp)]).size;
const touched = added.length + removed.length + changed.length;
const diffPercent = total === 0 ? 0 : (touched / total) * 100;

const lines = [];
lines.push(`Codemap diff report`);
lines.push(`generated: ${new Date().toISOString()}`);
lines.push(`root: ${ROOT}`);
lines.push(`baseline: ${prev ? prev.generatedAt : "(none — this run establishes the baseline)"}`);
lines.push("");
lines.push(`source files now:    ${Object.keys(fingerprints).length}`);
lines.push(`source files before: ${Object.keys(prevFp).length}`);
lines.push(`total considered:    ${total}`);
lines.push(`added: ${added.length}  removed: ${removed.length}  changed: ${changed.length}  unchanged: ${unchanged.length}`);
lines.push(`diff: ${touched}/${total} = ${diffPercent.toFixed(2)}%`);
lines.push("");
lines.push(`threshold(30%): ${diffPercent > 30 ? "EXCEEDED — approval required before overwriting existing codemaps" : "within limit"}`);
lines.push(`gate result: ${prev ? (diffPercent > 30 ? "BLOCK" : "PASS") : "N/A (baseline creation — no prior codemaps to overwrite)"}`);
for (const [label, list] of [["ADDED", added], ["REMOVED", removed], ["CHANGED", changed]]) {
  if (!list.length) continue;
  lines.push("", `${label}:`);
  for (const p of list.sort()) lines.push(`  ${p}${changed.includes(p) ? `  (loc ${prevFp[p].loc} -> ${fingerprints[p].loc})` : ""}`);
}
if (unchanged.length) {
  lines.push("", `UNCHANGED (${unchanged.length}):`);
  for (const p of unchanged.sort()) lines.push(`  ${p}`);
}

writeFileSync(join(ROOT, ".reports", "codemap-diff.txt"), lines.join("\n") + "\n");
writeFileSync(SNAPSHOT, JSON.stringify({ generatedAt: new Date().toISOString(), fingerprints }, null, 2));
console.log(lines.join("\n"));
