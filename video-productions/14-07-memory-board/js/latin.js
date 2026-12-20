// 14-07 · single-line Latin chalk from the OFL EMS handwriting font (SVG font parsed here).
import { Stroke } from './chalk.js';
import { clamp } from '/core/lib.js';

const FONTS = {};
export async function loadSvgFont(url, name = 'main') {
  const doc = new DOMParser().parseFromString(await (await fetch(url)).text(), 'image/svg+xml');
  const G = {};
  for (const g of doc.querySelectorAll('glyph')) {
    const u = g.getAttribute('unicode'); if (!u || [...u].length !== 1) continue;
    G[u] = { adv: +(g.getAttribute('horiz-adv-x') || 378), paths: pathToPolys(g.getAttribute('d') || '') };
  }
  FONTS[name] = { G, cap: 700 };
}
function pathToPolys(d) {
  const tok = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], out = []; let i = 0, cmd = '', x = 0, y = 0, cur = null, sx = 0, sy = 0;
  const num = () => +tok[i++];
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) cmd = tok[i++];
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    if (C === 'M') { x = num() + (rel ? x : 0); y = num() + (rel ? y : 0); sx = x; sy = y; cur = [[x, y]]; out.push(cur); cmd = rel ? 'l' : 'L'; }
    else if (C === 'L') { x = num() + (rel ? x : 0); y = num() + (rel ? y : 0); cur.push([x, y]); }
    else if (C === 'H') { x = num() + (rel ? x : 0); cur.push([x, y]); }
    else if (C === 'V') { y = num() + (rel ? y : 0); cur.push([x, y]); }
    else if (C === 'C' || C === 'Q') {
      const n = C === 'C' ? 3 : 2, p = []; for (let k = 0; k < n; k++) p.push([num() + (rel ? x : 0), num() + (rel ? y : 0)]);
      const P0 = [x, y];
      for (let k = 1; k <= 10; k++) { const t = k / 10, u = 1 - t;
        if (n === 3) cur.push([u*u*u*P0[0] + 3*u*u*t*p[0][0] + 3*u*t*t*p[1][0] + t*t*t*p[2][0], u*u*u*P0[1] + 3*u*u*t*p[0][1] + 3*u*t*t*p[1][1] + t*t*t*p[2][1]]);
        else cur.push([u*u*P0[0] + 2*u*t*p[0][0] + t*t*p[1][0], u*u*P0[1] + 2*u*t*p[0][1] + t*t*p[1][1]]); }
      [x, y] = p[n - 1];
    } else if (C === 'Z') { cur && cur.push([sx, sy]); x = sx; y = sy; } else i++;
  }
  return out.filter(p => p.length > 1);
}
export function latinWidth(text, cap, name = 'main') { const F = FONTS[name], k = cap / F.cap; return [...text].reduce((a, c) => a + (F.G[c]?.adv ?? 300) * k, 0); }
export function writeLatin(text, x, by, cap, clock, o = {}) {
  const F = FONTS[o.font || 'main'], k = cap / F.cap, out = []; let X = x, t = clock;
  for (const ch of [...text]) {
    const g = F.G[ch]; if (!g) { X += 300 * k; continue; }
    for (const poly of g.paths) {
      const P = poly.map(([px, py]) => [X + px * k, by - py * k]);
      const s = new Stroke(P, { w: cap * (o.lw ?? .07), color: o.color || 'white', seed: (o.seed ?? 5) * 17 + out.length * 3.1 });
      const d = clamp(.02 + s.len / (cap * (o.lspeed ?? 40)), .02, .22);
      s.t0 = t; s.t1 = t + d; t += d + .008; out.push(s);
    }
    X += g.adv * k;
  }
  out.end = t; out.x = X; return out;
}