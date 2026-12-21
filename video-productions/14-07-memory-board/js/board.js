// 14-07 · the classroom: wall, wooden frame, slate, tray, clock and the painted grids.
// Baked once in world units; the camera only moves over it.
import { rng, n1 } from './chalk.js';

export const BW = 6400, BH = 1700;
export const WALL = [-1500, -1500, 9400, 4900], WR = .5, SR = 1;
export const GRIDS = [{ x: 600, y: 1400, size: 300 }, { x: 1000, y: 1400, size: 300 }];

function noiseLayer(w, h, seed, rgb, aMax, pow = 1) {
  const o = new OffscreenCanvas(w, h), x = o.getContext('2d'), img = x.createImageData(w, h), R = rng(seed);
  const g = Array.from({ length: (w + 2) * (h + 2) }, R);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const v = (g[j * (w + 2) + i] + g[(j + 1) * (w + 2) + i + 1] + g[(j + 2) * (w + 2) + i + 2] + g[j * (w + 2) + i + 2]) / 4, q = 4 * (j * w + i);
    img.data[q] = rgb[0]; img.data[q + 1] = rgb[1]; img.data[q + 2] = rgb[2]; img.data[q + 3] = Math.round(Math.pow(Math.max(0, Math.min(1, (v - .2) / .6)), pow) * aMax * 255);
  }
  x.putImageData(img, 0, 0); return o;
}

function wood(c, x, y, w, h, horiz, seed, base = '#6a4a2e') {
  const R = rng(seed); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = base; c.fillRect(x, y, w, h);
  for (let i = 0; i < 46; i++) {
    const t = R(), a = .04 + R() * .1, lw = .6 + R() * 2; c.strokeStyle = R() < .5 ? `rgba(40,22,10,${a})` : `rgba(160,118,74,${a})`; c.lineWidth = lw; c.beginPath();
    if (horiz) { const yy = y + t * h; c.moveTo(x, yy); for (let k = 1; k <= 20; k++) c.lineTo(x + w * k / 20, yy + (n1(k * .7 + i, seed) - .5) * 4); }
    else { const xx = x + t * w; c.moveTo(xx, y); for (let k = 1; k <= 20; k++) c.lineTo(xx + (n1(k * .7 + i, seed) - .5) * 4, y + h * k / 20); }
    c.stroke();
  }
  const g = horiz ? c.createLinearGradient(0, y, 0, y + h) : c.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, 'rgba(255,225,180,.16)'); g.addColorStop(.45, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)');
  c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
}

function chalkStick(c, x, y, len, r, col, ang = 0) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.save(); c.filter = 'blur(3px)'; c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(4, r * .9, len / 2, r * .45, 0, 0, 6.29); c.fill(); c.restore();
  const g = c.createLinearGradient(0, -r, 0, r);
  g.addColorStop(0, `rgb(${col.map(v => Math.min(255, v + 20))})`); g.addColorStop(.45, `rgb(${col})`); g.addColorStop(1, `rgb(${col.map(v => v * .62)})`);
  c.fillStyle = g; c.beginPath(); c.roundRect(-len / 2, -r, len, 2 * r, r * .5); c.fill(); c.restore();
}

export function bakeWall() {
  const [X0, Y0, W, H] = WALL, cv = new OffscreenCanvas(Math.ceil(W * WR), Math.ceil(H * WR)), c = cv.getContext('2d');
  c.scale(WR, WR); c.translate(-X0, -Y0); c.imageSmoothingQuality = 'high';
  c.fillStyle = '#bdb8a8'; c.fillRect(X0, Y0, W, H);
  c.drawImage(noiseLayer(90, 50, 31, [205, 200, 186], .5), X0, Y0, W, H);
  c.drawImage(noiseLayer(400, 220, 32, [150, 146, 134], .12), X0, Y0, W, H);
  const DY = 2380;
  c.fillStyle = '#56705f'; c.fillRect(X0, DY, W, Y0 + H - DY);
  c.drawImage(noiseLayer(90, 20, 33, [70, 90, 76], .45), X0, DY, W, Y0 + H - DY);
  c.fillStyle = 'rgba(30,40,34,.5)'; c.fillRect(X0, DY - 6, W, 10);
  c.fillStyle = 'rgba(255,255,240,.18)'; c.fillRect(X0, DY + 4, W, 3);
  // shadow of the board unit
  c.save(); c.filter = 'blur(40px)'; c.fillStyle = 'rgba(30,26,20,.45)'; c.fillRect(-40, -40, BW + 150, BH + 230); c.restore();
  // frame
  const F = 70; c.fillStyle = '#0b130f'; c.fillRect(0, 0, BW, BH);
  wood(c, -F, -F, BW + 2 * F, F, true, 1); wood(c, -F, BH, BW + 2 * F, F, true, 2); wood(c, -F, 0, F, BH, false, 3); wood(c, BW, 0, F, BH, false, 4);
  c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 3; c.strokeRect(-1.5, -1.5, BW + 3, BH + 3);
  // tray
  const TY = BH + F;
  c.save(); c.filter = 'blur(12px)'; c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(-F - 30, TY + 40, BW + 2 * F + 60, 46); c.restore();
  wood(c, -F - 30, TY, BW + 2 * F + 60, 34, true, 5, '#7a5838'); wood(c, -F - 30, TY + 34, BW + 2 * F + 60, 40, true, 6, '#5d4128');
  chalkStick(c, 900, TY + 17, 92, 9, [236, 233, 222], -.04);
  chalkStick(c, 1010, TY + 19, 70, 9, [236, 233, 222], .03);
  chalkStick(c, 1105, TY + 18, 36, 9, [240, 150, 86], .1);
  chalkStick(c, 5600, TY + 18, 88, 9, [236, 233, 222], .02);
  // clock
  const cx = 3200, cy = -560, rr = 200;
  c.save(); c.filter = 'blur(14px)'; c.fillStyle = 'rgba(30,26,20,.4)'; c.beginPath(); c.arc(cx + 14, cy + 18, rr + 8, 0, 6.29); c.fill(); c.restore();
  c.fillStyle = '#2a2a28'; c.beginPath(); c.arc(cx, cy, rr + 16, 0, 6.29); c.fill();
  const fg = c.createRadialGradient(cx - 40, cy - 60, 10, cx, cy, rr); fg.addColorStop(0, '#f6f3ea'); fg.addColorStop(1, '#d9d4c6');
  c.fillStyle = fg; c.beginPath(); c.arc(cx, cy, rr, 0, 6.29); c.fill();
  c.strokeStyle = '#2b2b29'; c.lineCap = 'round';
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.2832, big = i % 5 === 0; c.lineWidth = big ? 9 : 3; c.beginPath(); c.moveTo(cx + Math.sin(a) * rr * (big ? .78 : .86), cy - Math.cos(a) * rr * (big ? .78 : .86)); c.lineTo(cx + Math.sin(a) * rr * .92, cy - Math.cos(a) * rr * .92); c.stroke(); }
  const hand = (a, l, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(a) * l, cy - Math.cos(a) * l); c.stroke(); };
  hand((7 + 58 / 60) / 12 * 6.2832, rr * .5, 14); hand(58 / 60 * 6.2832, rr * .78, 9);
  c.fillStyle = '#222'; c.beginPath(); c.arc(cx, cy, 12, 0, 6.29); c.fill();
  return { cv };
}

export function bakeSlate() {
  const cv = new OffscreenCanvas(BW * SR, BH * SR), c = cv.getContext('2d'); c.scale(SR, SR);
  c.fillStyle = '#0f1c15'; c.fillRect(0, 0, BW, BH);
  c.drawImage(noiseLayer(Math.ceil(BW / 260), Math.ceil(BH / 260), 61, [22, 36, 29], .5), 0, 0, BW, BH);
  c.drawImage(noiseLayer(Math.ceil(BW / 60), Math.ceil(BH / 60), 62, [10, 18, 14], .28), 0, 0, BW, BH);
  for (const g of GRIDS) paintGrid(c, g.x, g.y, g.size);
  return { cv };
}

export function paintGrid(c, cx, cy, size, a = 1) {
  const h = size / 2; c.save(); c.globalAlpha = a;
  c.strokeStyle = 'rgba(196,176,112,.36)'; c.lineWidth = 5; c.strokeRect(cx - h, cy - h, size, size);
  c.setLineDash([size / 34, size / 46]); c.lineWidth = 3; c.strokeStyle = 'rgba(196,176,112,.24)';
  c.beginPath(); c.moveTo(cx - h, cy); c.lineTo(cx + h, cy); c.moveTo(cx, cy - h); c.lineTo(cx, cy + h); c.stroke(); c.restore();
}