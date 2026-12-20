// 14-07 · chalk engine: strokes with a hand's width profile, baked chalk texture, reveal by time.
// Written for this film from the Chalkboard style guide; no demo code used.
import { clamp, lerp } from '/core/lib.js';

export const CH = { white: [238, 235, 224], orange: [240, 158, 82], yellow: [234, 210, 118] };

export function rng(seed) { let s = (seed * 2654435761) % 4294967296; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
export function n1(x, seed = 1) { const i = Math.floor(x), f = x - i, r = rng(seed + i * 131); const a = r(), b = rng(seed + (i + 1) * 131)(); return lerp(a, b, f * f * (3 - 2 * f)); }

// Catmull-Rom through the points, one sample every `step` units
export function catmull(pts, step = 6) {
  if (pts.length < 3) return pts.map(p => p.slice());
  const P = [pts[0], ...pts, pts[pts.length - 1]], out = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const seg = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < seg; k++) { const t = k / seg, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); }
  }
  out.push(pts[pts.length - 1].slice());
  return out;
}

export class Stroke {
  constructor(pts, o = {}) {
    this.pts = o.raw ? pts : catmull(pts, o.step || 7);
    this.o = o; this.color = o.color || 'white'; this.w = o.w || 6; this.seed = o.seed || 3;
    this.cum = [0]; for (let i = 1; i < this.pts.length; i++) this.cum.push(this.cum[i - 1] + Math.hypot(this.pts[i][0] - this.pts[i - 1][0], this.pts[i][1] - this.pts[i - 1][1]));
    this.len = this.cum[this.cum.length - 1] || 1;
    this.start = this.pts[0]; this.end = this.pts[this.pts.length - 1];
    this.t0 = o.t0 || 0; this.t1 = o.t1 || 0;
  }
  at(s) {
    s = clamp(s, 0, this.len); let i = 1; while (i < this.cum.length - 1 && this.cum[i] < s) i++;
    const a = this.cum[i - 1], b = this.cum[i], u = b > a ? (s - a) / (b - a) : 0;
    return [lerp(this.pts[i - 1][0], this.pts[i][0], u), lerp(this.pts[i - 1][1], this.pts[i][1], u)];
  }
  prog(t) { return this.t1 > this.t0 ? clamp((t - this.t0) / (this.t1 - this.t0)) : (t >= this.t0 ? 1 : 0); }
  widthAt(s) {
    const u = s / this.len, w = this.w;
    const start = 1 + .35 * Math.exp(-Math.pow(s / (w * 2.2), 2));
    const end = 1 - .45 * Math.pow(clamp((u - .55) / .45), 1.6);
    return w * start * end * (1 - .12 * Math.sin(Math.PI * u));
  }
}

// bake the chalk texture once: grains along the centre line, a faint powder halo, a few loose specks at the end
export function bake(s, R = 1) {
  if (s.img) return s;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of s.pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const pad = s.w * 2.6 + 8;
  x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const w = Math.max(2, Math.ceil((x1 - x0) * R)), h = Math.max(2, Math.ceil((y1 - y0) * R));
  const cv = new OffscreenCanvas(w, h), c = cv.getContext('2d');
  c.scale(R, R); c.translate(-x0, -y0);
  const col = CH[s.color] || CH.white, Rr = rng(s.seed * 977 + 13);
  const n = Math.max(8, Math.floor(s.len / 1.6));
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = s.at(u * s.len), q = s.at(Math.min(s.len, u * s.len + 1.5));
    let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
    const ww = s.widthAt(u * s.len) * .5;
    for (let k = 0; k < 4; k++) {
      const off = (Rr() - .5) * 2 * ww, a = .1 + Rr() * .38, rr = .5 + Rr() * 1.2;
      c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${a})`;
      c.beginPath(); c.arc(p[0] + nx * off + (Rr() - .5) * 1.4, p[1] + ny * off + (Rr() - .5) * 1.4, rr, 0, 6.29); c.fill();
    }
    if (Rr() < .22) { const off = (Rr() - .5) * ww * 3; c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${.05 + Rr() * .1})`; c.beginPath(); c.arc(p[0] + nx * off, p[1] + ny * off, .4 + Rr(), 0, 6.29); c.fill(); }
  }
  // powder halo
  c.globalAlpha = .06; c.strokeStyle = `rgb(${col[0]},${col[1]},${col[2]})`; c.lineWidth = s.w * 2.1; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); s.pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  c.globalAlpha = 1;
  // loose specks at the lift-off
  for (let k = 0; k < 4; k++) { const e = s.end; c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${.15 + Rr() * .25})`; c.beginPath(); c.arc(e[0] + (Rr() - .5) * s.w * 2.4, e[1] + (Rr() - .5) * s.w * 2.4, .4 + Rr() * .9, 0, 6.29); c.fill(); }
  s.img = cv; s.ix = x0; s.iy = y0; s.rw = w; s.rh = h; s.R = R;
  return s;
}

// draw the part of the stroke written by time t
export function drawStroke(ctx, s, t) {
  if (!s.img || t <= s.t0) return;
  const p = s.prog(t);
  const draw = () => ctx.drawImage(s.img, s.ix, s.iy, s.rw / s.R, s.rh / s.R);
  if (p < 1) {
    const n = Math.max(2, Math.ceil(s.pts.length * p)), L = [], Rt = [];
    for (let i = 0; i < n; i++) {
      const a = s.pts[Math.max(0, i - 1)], b = s.pts[Math.min(s.pts.length - 1, i + 1)], q = s.pts[i];
      let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      const w = s.w * 1.5;
      L.push([q[0] + nx * w, q[1] + ny * w]); Rt.push([q[0] - nx * w, q[1] - ny * w]);
    }
    const poly = new Path2D();
    L.forEach(([x, y], i) => i ? poly.lineTo(x, y) : poly.moveTo(x, y));
    Rt.reverse().forEach(([x, y]) => poly.lineTo(x, y)); poly.closePath();
    ctx.save(); ctx.clip(poly); draw(); ctx.restore();
  } else draw();
  if (p > 0 && p < 1) { const q = s.at(p * s.len), col = CH[s.color] || CH.white; ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},.55)`; ctx.beginPath(); ctx.arc(q[0], q[1], s.w * .35, 0, 6.29); ctx.fill(); }
}