// 14-06 · 工具调用流水线 · camera path and frame
let ZL = 1, VB = [0, 0, 1920, 1080];
let T = null, TL = null;
window.DUR = 72;

// camera keys: [time, x, y, zoom]
const CAM = [
  [0, 760, 900, 1.5], [4.5, 760, 900, 1.5],
  [6.5, 1300, 780, 0.52], [9.5, 1300, 780, 0.55],
  [12, 760, 1400, 1.3], [16, 900, 1550, 1.25], [18, 1700, 1550, 1.25], [20, 1700, 1650, 1.35],
  [22, 1000, 2350, 1.5], [27, 900, 2550, 1.5], [30, 1300, 2600, 1.45], [33, 1700, 2450, 1.4], [36, 1650, 2400, 1.35],
  [38, 800, 3500, 1.4], [44, 1000, 3600, 1.35], [46, 1700, 3750, 1.2],
  [50, 1850, 3650, 1.0], [53, 2300, 1200, 1.0], [56, 2100, 750, 1.2], [60, 1700, 700, 1.4],
  [64, 1900, 3600, 1.15], [68, 1900, 3650, 1.0], [70, 1600, 3000, 0.45], [72, 1400, 2300, 0.26]
];
const camX = monotone(CAM.map(k => [k[0], k[1]])), camY = monotone(CAM.map(k => [k[0], k[2]])), camZ = monotone(CAM.map(k => [k[0], Math.log(k[3])]));
function camera(t) { return { x: camX(t), y: camY(t), z: Math.exp(camZ(t)) }; }

function world(t, cam) {
  ZL = cam.z;
  KS = cam.z < 1 ? Math.pow(cam.z, -0.6) : Math.pow(cam.z, -0.75);
  const m = 300 / cam.z;
  VB = [cam.x - 960 / cam.z - m, cam.y - 540 / cam.z - m, cam.x + 960 / cam.z + m, cam.y + 540 / cam.z + m];
  out(`<g transform="translate(960 540) scale(${cam.z.toFixed(5)}) translate(${(-cam.x).toFixed(2)} ${(-cam.y).toFixed(2)})">`);
  drawWorld(t);
  out('</g>');
}

function frame(t) {
  S.length = 0; UID = 0;
  out(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">`);
  out(`<rect width="1920" height="1080" fill="${C.paper}"/>`);
  const cam = camera(t);
  world(t, cam);
  KS = 1; ZL = 1;
  subtitles(t);
  endPlate(t, cam);
  out('</svg>');
  return S.join('\n');
}

async function boot() {
  T = await (await fetch('cues.json')).json();
  try { TL = await (await fetch('timeline.json')).json(); } catch (e) { TL = null; }
  window.DUR = T.dur;
  await Promise.all([
    document.fonts.load('900 40px BSD', 'A'), document.fonts.load('800 40px BSD', 'A'), document.fonts.load('700 40px BSD', 'A'),
    document.fonts.load('800 40px ARC', 'A'), document.fonts.load('600 40px ARC', 'A'),
    document.fonts.load('700 40px XSans', '拆'), document.fonts.load('900 40px XSans', '拆'), document.fonts.load('500 40px XSans', '拆'),
  ]);
  await document.fonts.ready;
  window.render = t => { document.getElementById('stage').innerHTML = frame(t); };
  window.TEXTS = t => {
    window.render(t);
    const res = [];
    for (const el of document.querySelectorAll('#stage text')) {
      if (el.closest('[data-sub]')) continue;
      let op = 1;
      for (let n = el; n && n.id !== 'stage'; n = n.parentElement) { const o = n.getAttribute('opacity'); if (o != null) op *= +o; }
      if (op < .5) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 14 || r.right <= 0 || r.bottom <= 0 || r.left >= 1920 || r.top >= 1080) continue;
      const s = el.textContent.trim(); if (!s) continue;
      res.push({ id: s, text: s, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom, pass: !!el.closest('[data-pass]') });
    }
    return res;
  };
  window.render(0);
  window.READY = true;
}
boot();