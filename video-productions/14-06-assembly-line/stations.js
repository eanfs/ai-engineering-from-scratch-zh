// 14-06 · 工具调用流水线 · station interiors (drawn in world space inside each room)

// ---------- shared bits ----------
function checkbox(x, y, on, col = C.sun) {
  shape(R(x, y, 24, 24, 2), on ? col : C.cream, 2.4);
  if (on) line([[x + 5, y + 13], [x + 11, y + 19], [x + 21, y + 5]], 3.2);
}
function lamp(x, y, on, col = C.red, r = 16) {
  if (on) out(`<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${col}" opacity=".18"/>`);
  shape(E(x, y, r), on ? col : C.wallD, 2.6);
  out(`<circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="${on ? C.cream : C.wallS}"/>`);
}
function arrow(x0, y0, x1, y1, col = C.ink, w = 3) {
  line([[x0, y0], [x1, y1]], w, col);
  const a = Math.atan2(y1 - y0, x1 - x0), L = 14;
  line([[x1, y1], [x1 - Math.cos(a - .5) * L, y1 - Math.sin(a - .5) * L]], w, col);
  line([[x1, y1], [x1 - Math.cos(a + .5) * L, y1 - Math.sin(a + .5) * L]], w, col);
}
function screen(x, y, w, h, t, col = C.tealL) {
  shape(R(x, y, w, h, 4), C.ink, 3);
  shape(R(x + 10, y + 10, w - 20, h - 20, 2), col, 2);
  for (let i = 0; i < 3; i++) { const l = (w - 40) * (.4 + .25 * Math.sin(t * 1.6 + i)); line([[x + 20, y + 32 + i * 20], [x + 20 + l, y + 32 + i * 20]], 3, C.tealD); }
}

// ---------- ① model office ----------
function modelDesk(r, t) {
  // desk
  shadow(R(r.x + 90, r.fl - 150, 520, 150, 4), 14, 10, C.wallS);
  shape(R(r.x + 90, r.fl - 150, 520, 150, 4), C.wallD, 3);
  shape(R(r.x + 108, r.fl - 138, 484, 18, 2), C.wallS, 2.2);
  // terminal
  screen(r.x + 130, r.fl - 340, 200, 140, t);
  shape(R(r.x + 222, r.fl - 200, 16, 52, 2), C.ink, 0);
  shape(R(r.x + 190, r.fl - 152, 80, 12, 2), C.ink, 0);
  // stack of blank call slips
  for (let i = 0; i < 4; i++) shape(R(r.x + 370, r.fl - 162 - i * 7, 120, 8, 1), i % 2 ? C.cream : C.cream, 1.6);
  // stamp rack
  for (let i = 0; i < 3; i++) { shape(R(r.x + 520 + i * 28, r.fl - 180, 18, 32, 2), [C.sun, C.red, C.teal][i], 2); }
  // operator
  worker(r.x + 430, r.fl, { s: 1.45, cap: C.sun, front: [40, 14], back: [-24, 6], prop: h => { if (!h) return; shape(R(h[0] - 2, h[1] - 8, 24, 8, 2), C.ink, 0); } });
  // wall chart: the agent loop
  shape(R(r.x + 720, r.y + 50, 280, 200, 3), C.cream, 2.6);
  for (let i = 0; i < 3; i++) {
    const cx = r.x + 790 + i * 90, cy = r.y + 130;
    shape(E(cx, cy, 28), i === 1 ? C.sun : C.cream, 2.4);
    txt(cx, cy + 8, String(i + 1), 22, { fam: FONT.en, w: 900, anchor: 'middle' });
    if (i < 2) line([[cx + 30, cy], [cx + 58, cy]], 3);
  }
  txt(r.x + 740, r.y + 200, 'CALL → RUN → RESULT', 22, { fam: FONT.en, w: 700 });
  // wall clock
  shape(E(r.x + 900, r.y + 330, 34), C.cream, 2.6);
  line([[r.x + 900, r.y + 330], [r.x + 900, r.y + 304]], 3); line([[r.x + 900, r.y + 330], [r.x + 920, r.y + 340]], 2.4);
}

// ---------- mail room ----------
function mailRoom(r, t) {
  // pigeon holes
  for (let i = 0; i < 3; i++) {
    const y = r.y + 70 + i * 130;
    shape(R(r.x + 70, y, 360, 104, 3), C.wallD, 2.6);
    shape(R(r.x + 84, y + 14, 332, 76, 2), C.groundD, 2.2);
    txt(r.x + 104, y + 62, 'u0' + (i + 1), 30, { fam: FONT.en, w: 800, fill: C.cream });
    if (i === 1) shape(R(r.x + 110, y + 34, 120, 40, 2), C.teal, 2.2);
  }
  // return pipe mouth
  shape(E(r.x + 600, r.y + 200, 60), C.cream, 3);
  shape(E(r.x + 600, r.y + 200, 44), C.teal, 2.6);
  txt(r.x + 600, r.y + 280, 'RETURN', 22, { fam: FONT.en, w: 700, anchor: 'middle' });
  // reject bin
  shape(R(r.x + 530, r.fl - 120, 140, 120, 4), C.red, 3);
  txt(r.x + 600, r.fl - 56, '退回', 26, { fam: FONT.zh, w: 700, anchor: 'middle', fill: C.cream });
  // postman + cart
  worker(r.x + 320, r.fl, { s: 1.35, cap: C.red, front: [20, 0], back: [-160, 0] });
  shape(R(r.x + 80, r.fl - 70, 150, 60, 3), C.wallD, 2.6);
  for (const x of [r.x + 100, r.x + 210]) shape(E(x, r.fl - 4, 12), C.ink, 0);
  for (let i = 0; i < 3; i++) shape(R(r.x + 92 + i * 40, r.fl - 100, 32, 30, 2), C.cream, 2);
}

// ---------- ② tool shed ----------
function toolLibrary(r, t) {
  for (let row = 0; row < 3; row++) {
    const y = r.y + 60 + row * 150;
    line([[r.x + 30, y + 110], [r.x + 690, y + 110]], 5);
    for (let i = 0; i < 3; i++) {
      const x = r.x + 60 + i * 210;
      shape(R(x, y + 24, 150, 86, 3), C.cream, 2.2);
      txt(x + 14, y + 58, ['add', 'multiply', 'classify'][(row + i) % 3], 22, { fam: FONT.en, w: 800 });
      line([[x + 14, y + 74], [x + 120, y + 74]], 2.2, C.ink, 'opacity=".4"');
      line([[x + 14, y + 88], [x + 96, y + 88]], 2.2, C.ink, 'opacity=".4"');
    }
  }
  // ladder
  line([[r.x + 640, r.y + 60], [r.x + 620, r.fl - 20]], 4); line([[r.x + 690, r.y + 60], [r.x + 670, r.fl - 20]], 4);
  for (let y = r.y + 110; y < r.fl - 40; y += 60) line([[r.x + 636, y], [r.x + 686, y]], 3);
  worker(r.x + 380, r.fl, { s: 1.3, cap: C.teal, front: [150, 10], back: [-30, 0] });
}

// ---------- ③ address desk ----------
function addressDesk(r, t) {
  shape(R(r.x + 80, r.y + 80, 620, 380, 4), C.cream, 3);
  for (let i = 0; i < 4; i++) line([[r.x + 110, r.y + 140 + i * 80], [r.x + 670, r.y + 140 + i * 80]], 2.4, C.ink, 'opacity=".35"');
  for (let i = 0; i < 5; i++) line([[r.x + 130 + i * 120, r.y + 110], [r.x + 130 + i * 120, r.y + 430]], 2.4, C.ink, 'opacity=".35"');
  txt(r.x + 110, r.y + 120, 'TOOL → ADDRESS', 26, { fam: FONT.en, w: 800 });
  // tool name stamps on the grid
  for (const [x, y, s] of [[r.x + 150, r.y + 200, 'add'], [r.x + 390, r.y + 200, 'multiply'], [r.x + 270, r.y + 360, 'classify']]) {
    shape(R(x, y - 20, 150, 34, 3), C.sunL, 2); txt(x + 10, y + 4, s, 20, { fam: FONT.en, w: 800 });
  }
  // pointer
  const px = r.x + 380 + Math.sin(t * .8) * 90;
  line([[px, r.y + 40], [px, r.y + 250]], 4, C.red);
  shape(`M${px - 14} ${r.y + 250}L${px + 14} ${r.y + 250}L${px} ${r.y + 286}Z`, C.red, 2.4);
  // card drawers
  shape(R(r.x + 80, r.fl - 180, 320, 180, 4), C.wallD, 3);
  for (let i = 0; i < 3; i++) { shape(R(r.x + 100, r.fl - 160 + i * 50, 280, 38, 2), C.cream, 2); shape(E(r.x + 240, r.fl - 141 + i * 50, 8), C.ink, 0); }
  // the hole
  shape(E(r.x + 850, r.fl - 120, 70, 24), C.ink, 0);
  shape(E(r.x + 850, r.fl - 120, 52, 14), C.groundD, 0);
  txt(r.x + 850, r.fl - 60, 'NO SUCH TOOL', 22, { fam: FONT.en, w: 800, anchor: 'middle' });
  worker(r.x + 760, r.fl - 120, { s: 1.25, cap: C.sun, front: [-40, 0], back: [20, 0] });
}

// ---------- ③ validation hall ----------
function validationHall(r, t) {
  // the belt
  belt2([r.x + 40, r.fl - 120], [r.x + 1080, r.fl - 120], 1, t * 4);
  // type gate: two rollers
  const gx = r.x + 140, gy = r.y + 260;
  shape(E(gx, gy - 60, 54), C.wallD, 3); shape(E(gx, gy + 60, 54), C.wallD, 3);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + t * 3; line([[gx + Math.cos(a) * 40, gy - 60 + Math.sin(a) * 40], [gx + Math.cos(a) * 52, gy - 60 + Math.sin(a) * 52]], 2.4); line([[gx + Math.cos(a) * 40, gy + 60 + Math.sin(a) * 40], [gx + Math.cos(a) * 52, gy + 60 + Math.sin(a) * 52]], 2.4); }
  txt(gx, gy - 140, 'TYPE', 24, { fam: FONT.en, w: 800, anchor: 'middle' });
  txt(gx, gy + 160, '\"4\" → 4', 28, { fam: FONT.en, w: 800, anchor: 'middle' });
  // required checklist
  const cx = r.x + 400;
  shape(R(cx, r.y + 70, 250, 220, 3), C.cream, 2.6);
  txt(cx + 20, r.y + 110, 'REQUIRED', 24, { fam: FONT.en, w: 800 });
  for (let i = 0; i < 3; i++) {
    const y = r.y + 150 + i * 44;
    checkbox(cx + 20, y, i < 2);
    txt(cx + 56, y + 19, ['name', 'args', 'schema'][i], 22, { fam: FONT.en, w: 700 });
  }
  // enum sieve
  const sx = r.x + 760, sy = r.y + 300;
  shape(R(sx, sy - 50, 300, 110, 4), C.wallD, 3);
  for (let i = 0; i < 3; i++) { shape(E(sx + 60 + i * 90, sy, 28, 34), i === 1 ? C.sun : C.cream, 2.6); txt(sx + 60 + i * 90, sy + 8, ['open', 'closed', 'pending'][i].slice(0, 4), 16, { fam: FONT.en, w: 700, anchor: 'middle' }); }
  txt(sx + 150, sy - 80, 'ENUM SIEVE', 24, { fam: FONT.en, w: 800, anchor: 'middle' });
  // verdict lamps
  lamp(r.x + 1080, r.y + 100, t > 24 && t < 30, C.red, 18);
  lamp(r.x + 1080, r.y + 180, (t > 34 && t < 40) || t > 63, C.teal, 18);
  // inspector
  worker(r.x + 640, r.fl - 120, { s: 1.4, cap: C.red, front: [120, -10], back: [-40, 0] });
}

// ---------- ticket office ----------
function printRoom(r, t) {
  shadow(R(r.x + 90, r.fl - 260, 380, 260, 6), 12, 8, C.wallS);
  shape(R(r.x + 90, r.fl - 260, 380, 260, 6), C.wallD, 3);
  shape(R(r.x + 120, r.fl - 230, 320, 120, 3), C.ink, 2.4);
  txt(r.x + 140, r.fl - 160, 'ERR', 54, { fam: FONT.en, w: 900, fill: C.red });
  // paper coming out
  const pp = clamp((t - 27) / 2);
  out(`<g transform="translate(${r.x + 130} ${r.fl - 100})">`);
  shape(R(0, 0, 300, 60 + 120 * pp, 2), C.cream, 2.2);
  for (let i = 0; i < 3; i++) line([[14, 26 + i * 30], [280, 26 + i * 30]], 2.2, C.red, `opacity="${pp > i * .3 ? .8 : .2}"`);
  out('</g>');
  txt(r.x + 120, r.fl - 300, 'STRUCTURED OBSERVATION', 22, { fam: FONT.en, w: 800 });
  // big stamp
  out(`<g transform="translate(${r.x + 560} ${r.fl - 320}) rotate(-8)">`);
  shape(R(-60, -34, 120, 68, 4), C.red, 3); txt(0, 12, '退回', 34, { fam: FONT.zh, w: 700, anchor: 'middle', fill: C.cream }); out('</g>');
  worker(r.x + 300, r.fl, { s: 1.3, cap: C.teal, front: [120, 0], back: [-30, 0] });
}

// ---------- ④ sandbox yard ----------
function sandboxYard(r, t) {
  // fence
  for (let x = r.x + 40; x < r.x + 1060; x += 70) line([[x, r.y + 60], [x, r.fl - 20]], 3, C.ink, 'opacity=".5"');
  line([[r.x + 40, r.y + 60], [r.x + 1060, r.y + 60]], 3, C.ink, 'opacity=".5"');
  // gauges on posts
  const labels = ['网络', '读写', '超时', '内存'];
  for (let i = 0; i < 4; i++) {
    const x = r.x + 90 + i * 170, y = r.y + 160;
    shape(R(x - 64, y - 20, 128, 130, 3), C.cream, 2.4);
    gauge(x, y + 40, 34, .2 + i * .18);
    txt(x, y + 100, labels[i], 24, { fam: FONT.zh, w: 700, anchor: 'middle' });
  }
  // the press
  const px = r.x + 300, py = r.fl - 120;
  shape(R(px - 120, py - 260, 240, 80, 4), C.wallD, 3);
  gline([[px, py - 180], [px, py - 90]], 18, C.ink); gline([[px, py - 180], [px, py - 90]], 8, '#5A5E70');
  shape(R(px - 90, py - 100, 180, 60, 4), C.sun, 3);
  txt(px, py - 58, '×', 44, { fam: FONT.en, w: 900, anchor: 'middle' });
  shape(R(px - 150, py - 20, 300, 40, 3), C.blush, 3);
  // result bench
  shape(R(r.x + 700, r.fl - 120, 260, 120, 3), C.wallD, 3);
  shape(E(r.x + 830, r.fl - 160, 50), C.sun, 3);
  txt(r.x + 830, r.fl - 148, '20', 34, { fam: FONT.en, w: 900, anchor: 'middle' });
  // tool cart
  shape(R(r.x + 900, r.fl - 90, 140, 70, 3), C.wallD, 2.6);
  for (const x of [r.x + 920, r.x + 1020]) shape(E(x, r.fl - 12, 10), C.ink, 0);
  // technician
  worker(r.x + 580, r.fl, { s: 1.4, cap: C.teal, front: [140, -20], back: [-30, 0] });
}

// ---------- packing + QC ----------
function packingHall(r, t) {
  // QC board on the back wall
  qcBoard(r.x + 40, r.y + 40, t);
  // table
  shape(R(r.x + 60, r.fl - 140, 640, 140, 3), C.wallD, 3);
  // teal envelope stack
  for (let i = 0; i < 3; i++) shape(R(r.x + 100, r.fl - 190 - i * 34, 180, 34, 2), i === 0 ? C.teal : C.tealL, 2.2);
  // tag punch
  shape(R(r.x + 340, r.fl - 300, 120, 160, 3), C.wallD, 3);
  shape(E(r.x + 400, r.fl - 190, 34), C.cream, 2.4);
  txt(r.x + 400, r.fl - 178, 'u02', 20, { fam: FONT.en, w: 800, anchor: 'middle' });
  // sealing roller
  shape(E(r.x + 520, r.fl - 170, 40), C.sun, 3);
  // return pipe intake
  shape(E(r.x + 620, r.fl - 300, 60), C.cream, 3);
  shape(E(r.x + 620, r.fl - 300, 44), C.teal, 2.6);
  worker(r.x + 480, r.fl, { s: 1.35, cap: C.sun, front: [60, -10], back: [-20, 0] });
}

function qcBoard(x, y, t) {
  if (t < 60) return;
  const w = 760, h = 430;
  shadow(R(x, y, w, h, 4), 10, 8, C.wallS);
  shape(R(x, y, w, h, 4), C.cream, 3);
  txt(x + 24, y + 42, 'BFCL V4', 32, { fam: FONT.en, w: 900 });
  txt(x + 190, y + 40, '质检墙', 26, { fam: FONT.zh, w: 700 });
  const rows = [['agentic', 40], ['多轮', 30], ['live', 10], ['non-live', 10], ['幻觉', 10]];
  for (let i = 0; i < rows.length; i++) {
    const yy = y + 84 + i * 58, bw = rows[i][1] / 40 * 470;
    txt(x + 24, yy + 26, rows[i][0], 24, { fam: /[a-z]/.test(rows[i][0]) ? FONT.en : FONT.zh, w: 800 });
    shape(R(x + 150, yy, 500, 34, 3), C.wallD, 2);
    shape(R(x + 150, yy, bw, 34, 3), i === 0 ? C.sun : C.teal, 2);
    txt(x + 150 + bw + 14, yy + 26, rows[i][1] + '%', 24, { fam: FONT.en, w: 900 });
  }
  // three red tags, pinned on at the end
  const tags = ['记忆', '动态决策', '长跨度'];
  for (let i = 0; i < 3; i++) {
    const q = clamp((t - (64 + i * .8)) / .4); if (q <= 0) continue;
    const tx = x + 60 + i * 230, ty = y + 382 - (1 - spring(q, 8, .4)) * 40;
    out(`<g transform="translate(${tx} ${ty}) rotate(${-3 + i * 3}) scale(${f1((.8 + .2 * spring(q, 8, .4)) * 100) / 100})">`);
    shape(R(0, 0, 190, 46, 3), C.red, 2.6);
    txt(95, 32, tags[i], 26, { fam: FONT.zh, w: 700, anchor: 'middle', fill: C.cream });
    out('</g>');
  }
}