// 14-07 记忆的换页 · the page: board, chalk, wipes, light, subtitles.
import { clamp } from '/core/lib.js';
import { bake, drawStroke } from './chalk.js';
import { loadSvgFont } from './latin.js';
import { bakeWall, bakeSlate, WALL, BW, BH } from './board.js';
import { build } from './film.js';

const W = innerWidth, H = innerHeight;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const sc = document.getElementById('s'); sc.width = W; sc.height = H;
await loadSvgFont('fonts/EMSDelight.svg');
const F = build(W, H);
for (const s of F.S) bake(s, 1.2);
const wall = bakeWall(), slate = bakeSlate();
const main = new OffscreenCanvas(W, H), mx = main.getContext('2d');
const layer = new OffscreenCanvas(W, H), lx = layer.getContext('2d');

const view = c => { const s = c.s * W / 1920; return { s, tx: W / 2 - c.cx * s, ty: H / 2 - c.cy * s, toScreen: (x, y) => [W / 2 + (x - c.cx) * s, H / 2 + (y - c.cy) * s] }; };

function frame(t) {
  const c = F.camAt(t), v = view(c);
  mx.setTransform(1, 0, 0, 1, 0, 0); mx.globalCompositeOperation = 'source-over'; mx.globalAlpha = 1; mx.filter = 'none';
  mx.fillStyle = '#000'; mx.fillRect(0, 0, W, H);
  mx.setTransform(v.s, 0, 0, v.s, v.tx, v.ty);
  mx.drawImage(wall.cv, WALL[0], WALL[1], WALL[2], WALL[3]);
  mx.drawImage(slate.cv, 0, 0, BW, BH);
  // chalk layer
  lx.setTransform(1, 0, 0, 1, 0, 0); lx.clearRect(0, 0, W, H);
  lx.setTransform(v.s, 0, 0, v.s, v.tx, v.ty);
  for (const s of F.S) if (t > s.t0) drawStroke(lx, s, t);
  for (const w of F.WIPES) {
    if (t <= w.t0) continue;
    const n = Math.max(2, Math.round(w.path.length * clamp((t - w.t0) / (w.t1 - w.t0))));
    lx.save(); lx.globalCompositeOperation = 'destination-out'; lx.lineCap = 'round'; lx.lineJoin = 'round'; lx.lineWidth = w.w;
    lx.beginPath(); w.path.slice(0, n).forEach(([x, y], i) => i ? lx.lineTo(x, y) : lx.moveTo(x, y)); lx.stroke(); lx.restore();
  }
  mx.setTransform(1, 0, 0, 1, 0, 0); mx.drawImage(layer, 0, 0);
  // light: warm from the windows on the left, a soft falloff to the right
  mx.save(); mx.globalCompositeOperation = 'multiply';
  const lg = mx.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, 'rgb(255,250,240)'); lg.addColorStop(.45, 'rgb(236,236,232)'); lg.addColorStop(1, 'rgb(198,200,202)');
  mx.fillStyle = lg; mx.fillRect(0, 0, W, H);
  mx.globalCompositeOperation = 'screen'; mx.filter = 'blur(30px)';
  for (let i = 0; i < 3; i++) { mx.fillStyle = 'rgba(255,212,150,.05)'; mx.beginPath(); mx.moveTo(-40 + i * 90, H * .55 + i * 40); mx.lineTo(60 + i * 90, H * .6 + i * 40); mx.lineTo(60 + i * 90, H * .95); mx.lineTo(-40 + i * 90, H * .9); mx.closePath(); mx.fill(); }
  mx.restore();
  // vignette
  const vg = mx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.28)');
  mx.fillStyle = vg; mx.fillRect(0, 0, W, H);
  subtitle(t);
  cv.getContext('2d').drawImage(main, 0, 0);
  return c;
}

const K = W / 1920;
function subtitle(t) {
  const q = F.SUBS.find(s => t >= s.t0 && t < s.t1);
  sc.getContext('2d').clearRect(0, 0, W, H);
  if (!q) return;
  const x = sc.getContext('2d'), a = Math.min(1, (t - q.t0) / .12, (q.t1 - t) / .12);
  const zs = Math.round(38 * K), es = Math.round(25 * K);
  x.font = `${zs}px SubKai`; const wz = x.measureText(q.zh).width;
  x.font = `${es}px SubKai`; const we = x.measureText(q.en).width;
  const w = Math.max(wz, we) + 56 * K, x0 = (W - w) / 2, y0 = H - 150 * K, y1 = H - 30 * K;
  x.globalAlpha = a * .62; x.fillStyle = '#0a0f0c'; x.beginPath(); x.roundRect(x0, y0, w, y1 - y0, 10 * K); x.fill();
  x.globalAlpha = a; x.textAlign = 'center';
  x.font = `${zs}px SubKai`; x.fillStyle = '#f3efe4'; x.fillText(q.zh, W / 2, H - 92 * K);
  x.font = `${es}px SubKai`; x.fillStyle = '#d9d4c6'; x.fillText(q.en, W / 2, H - 54 * K);
  x.globalAlpha = 1;
}

window.render = t => { frame(t); };
window.TEXTS = t => {
  const c = F.camAt(t), v = view(c), out = [];
  for (const q of F.TX) {
    if (t < q.t0 || t >= q.t1) continue;
    const [a, b] = v.toScreen(q.box[0], q.box[1]), [d, e] = v.toScreen(q.box[2], q.box[3]);
    out.push({ id: q.id, text: q.text, x0: a, y0: b, x1: d, y1: e });
  }
  return out;
};
window.DUR = F.DUR;
window.EV = F.EV;
window.SUBS = F.SUBS;
window.DBG = { F, wall, slate, main, layer };
window.render(0);
window.READY = true;