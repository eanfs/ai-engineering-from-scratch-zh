// 14-07 · writing: hanzi stroke data and Latin single-line font, both as timed chalk strokes.
import { Stroke } from './chalk.js';
import { clamp } from '/core/lib.js';
import { HZ } from './hanzi.js';
import { writeLatin } from './latin.js';

export function writeChar(ch, cx, cy, size, clock, o = {}) {
  const data = HZ[ch]; if (!data) throw new Error('no stroke data for ' + ch);
  const sc = size / 100, out = []; let t = clock;
  data.forEach(([type, flat], si) => {
    const pts = []; for (let i = 0; i < flat.length; i += 2) pts.push([cx + (flat[i] - 50) * sc, cy + (flat[i + 1] - 50) * sc]);
    // a two-point horizontal arches slightly, as a hand does
    if (pts.length === 2 && type[0] === 'h') { const [a, b] = pts; pts.splice(1, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - size * .006]); }
    const s = new Stroke(pts, { w: size * (size < 150 ? .04 : .032), color: o.color || 'white', seed: (o.seed ?? 1) * 31 + si * 7 + ch.codePointAt(0) % 97, type });
    const d = clamp(.02 + s.len / ((o.speed ?? 11) * size), size < 150 ? .03 : .04, .5) * (type[0] === 'd' ? .8 : 1);
    if (out.length) { const pe = out[out.length - 1].end; t += (o.gap ?? (size < 150 ? .008 : .015)) + Math.hypot(s.start[0] - pe[0], s.start[1] - pe[1]) / ((o.speed ?? 11) * size * 3); }
    s.t0 = t; s.t1 = t + d; t += d; s.ch = ch; s.si = si; out.push(s);
  });
  out.end = t; return out;
}

export function writeLine(text, x, cy, size, clock, o = {}) {
  const out = []; let t = clock, X = x;
  for (const ch of [...text]) {
    if (ch === ' ') { X += size * .38; continue; }
    if (HZ[ch]) {
      const adv = size * 1.04 * (ch === '？' ? .78 : 1);
      const s = writeChar(ch, X + adv * .5, cy, size, t, { ...o, seed: (o.seed ?? 1) + out.length });
      out.push(...s); t = s.end + (o.cgap ?? .02); X += adv;
    } else {
      const s = writeLatin(ch, X, cy + size * .3, size * .62, t, o);
      out.push(...s); t = s.end; X = s.x;
    }
  }
  out.end = t; out.x = X; return out;
}