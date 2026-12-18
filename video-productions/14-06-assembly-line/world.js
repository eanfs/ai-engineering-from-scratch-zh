// 14-06 · 工具调用流水线 · the cut-away dispatch works
// Coordinates: world space, flat front elevation. The building is cut open like a doll's house.

const B = { x0: 100, y0: 120, x1: 2520, y1: 4400 };
const GROUND = 4400;
const WALL = 56;

// helpers the demo keeps in its world module
function inView(x0, y0, x1, y1) { return !(x1 < VB[0] || x0 > VB[2] || y1 < VB[1] || y0 > VB[3]); }
function detail(lo, hi, fn) { const o = ss(seg(ZL, lo, hi)); if (o <= .01) return; if (o < .99) out(`<g opacity="${f1(o * 100) / 100}">`); fn(); if (o < .99) out('</g>'); }
// moving conveyor: one spoke on each roller turns with ph
function belt2(a, b, k = 1, ph = 0) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  gline([a, b], 22 * k + 6 * KS, C.ink); gline([a, b], 18 * k, '#4A4D5C');
  if (ZL < .2) return;
  const r = 6.5 * k;
  for (let s = 8; s <= len - 6; s += 32 * k) {
    const u = s / len, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u;
    out(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${C.wallD}" stroke="${C.ink}" stroke-width="${f1(2 * KS)}"/>`);
    out(`<path d="M${f1(x - Math.cos(ph) * r * .7)} ${f1(y - Math.sin(ph) * r * .7)}L${f1(x + Math.cos(ph) * r * .7)} ${f1(y + Math.sin(ph) * r * .7)}" stroke="${C.ink}" stroke-width="${f1(1.6 * KS)}"/>`);
  }
}

// ---------- shell ----------
function buildingShell(t) {
  // ground
  fillOnly(R(-4000, GROUND, 12000, 160), C.paperD);
  out(`<path d="M-4000 ${GROUND}H8000" stroke="${C.ink}" stroke-width="${f1(3 * KS)}"/>`);
  // chimney + smoke
  shadow(R(2140, -360, 140, 480, 3), 16, 12, C.groundD);
  shape(R(2140, -360, 140, 480, 3), C.blush, 3.2);
  for (let y = -330; y < 100; y += 46) line([[2144, y], [2276, y]], 2.2, C.blushD);
  shape(R(2122, -392, 176, 36, 3), C.blushD, 3);
  for (let i = 0; i < 3; i++) {
    const p = ((t * .08 + i * .33) % 1);
    out(`<circle cx="${f1(2210 + Math.sin(p * 6 + i) * 40)}" cy="${f1(-410 - p * 260)}" r="${f1(26 + p * 46)}" fill="${C.cream}" opacity="${f1((1 - p) * .45 * 100) / 100}"/>`);
  }
  // sawtooth roof teeth
  for (let i = 0; i < 3; i++) {
    const x0 = B.x0 + i * 806.6, x1 = x0 + 806.6;
    shape(`M${f1(x0)} ${B.y0}L${f1(x1)} ${B.y0}L${f1(x1)} -30Z`, C.blush, 3.2);
    fillOnly(`M${f1(x0 + 6)} ${B.y0 - 4}L${f1(x1 - 6)} ${B.y0 - 4}L${f1(x1 - 6)} 10Z`, C.blushL);
  }
  // outer wall band + dark interior
  shadow(R(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0, 10), 26, 18, C.groundD);
  shape(R(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0, 10), C.blush, 4);
  shape(R(B.x0 + WALL, B.y0 + WALL, B.x1 - B.x0 - WALL * 2, B.y1 - B.y0 - WALL * 2, 4), C.ground, 3);
  // wall rivets
  for (let y = B.y0 + 90; y < B.y1 - 40; y += 120) {
    out(`<circle cx="${B.x0 + 28}" cy="${y}" r="4" fill="${C.ink}"/>`);
    out(`<circle cx="${B.x1 - 28}" cy="${y}" r="4" fill="${C.ink}"/>`);
  }
  // intake door at the bottom left, delivery hatch bottom right
  shape(`M${B.x0 + WALL} ${GROUND - 150}V${GROUND - 40}H${B.x0 + WALL + 150}V${GROUND - 150}Q${B.x0 + WALL + 75} ${GROUND - 230} ${B.x0 + WALL} ${GROUND - 150}Z`, C.ink, 0);
  shape(`M${B.x1 - WALL} ${GROUND - 150}V${GROUND - 40}H${B.x1 - WALL - 150}V${GROUND - 150}Q${B.x1 - WALL - 75} ${GROUND - 230} ${B.x1 - WALL} ${GROUND - 150}Z`, C.ink, 0);
}

function floors() {
  for (const y of [1020, 1940, 3020]) slab(B.x0 + WALL, y, B.x1 - B.x0 - WALL * 2, 34);
}

// ---------- rooms ----------
function rooms(t) {
  // top: the model's office + the mail room
  if (inView(B.x0, 160, 1400, 980)) {
    const r = room(300, 220, 1060, 700, C.teal);
    modelDesk(r, t);
    plaque(320, 188, 'MODEL', '模型值班室', { n: 1, size: 32 });
  }
  if (inView(1400, 160, 2400, 980)) {
    const r = room(1500, 220, 800, 700, C.sun);
    mailRoom(r, t);
    plaque(1520, 188, 'MAIL ROOM', '回执间', { size: 32 });
  }
  // middle: the tool library + the address desk
  if (inView(240, 1080, 1100, 1900)) {
    const r = room(300, 1140, 720, 720, C.sun);
    toolLibrary(r, t);
    plaque(320, 1108, 'TOOL SHED', '工具架', { n: 2, size: 32 });
  }
  if (inView(1100, 1080, 2400, 1900)) {
    const r = room(1180, 1140, 1120, 720, C.teal);
    addressDesk(r, t);
    plaque(1200, 1108, 'ADDRESS READER', '地址读取', { size: 32 });
  }
  // lower middle: validation + the printer / reject office
  if (inView(240, 2000, 1500, 2980)) {
    const r = room(300, 2060, 1160, 880, C.red);
    validationHall(r, t);
    plaque(320, 2028, 'INSPECTOR', '校验车间', { n: 3, size: 32 });
  }
  if (inView(1500, 2000, 2400, 2980)) {
    const r = room(1560, 2060, 740, 880, C.teal);
    printRoom(r, t);
    plaque(1580, 2028, 'TICKET OFFICE', '错误单', { size: 32 });
  }
  // ground: the sandbox yard + packing
  if (inView(240, 3080, 1450, 4340)) {
    const r = room(300, 3140, 1100, 1180, C.sun);
    sandboxYard(r, t);
    plaque(320, 3108, 'SANDBOX', '执行沙箱', { n: 4, size: 32 });
  }
  if (inView(1450, 3080, 2400, 4340)) {
    const r = room(1460, 3140, 860, 1180, C.teal);
    packingHall(r, t);
    plaque(1480, 3108, 'PACKING', '结果打包', { size: 32 });
  }
}

// ---------- room contents (first pass, refined after the look test) ----------
function modelDesk(r, t) {
  // desk
  shadow(R(r.x + 120, r.fl - 150, 480, 150, 4), 14, 10, C.wallS);
  shape(R(r.x + 120, r.fl - 150, 480, 150, 4), C.wallD, 3);
  shape(R(r.x + 140, r.fl - 138, 440, 18, 2), C.wallS, 2.2);
  // terminal
  shape(R(r.x + 160, r.fl - 330, 190, 130, 4), C.ink, 3);
  shape(R(r.x + 172, r.fl - 318, 166, 100, 2), C.tealL, 2);
  line([[r.x + 190, r.fl - 290], [r.x + 270, r.fl - 290]], 3, C.tealD);
  line([[r.x + 190, r.fl - 270], [r.x + 250, r.fl - 270]], 3, C.tealD);
  line([[r.x + 190, r.fl - 250], [r.x + 290, r.fl - 250]], 3, C.tealD);
  // operator
  worker(r.x + 430, r.fl, { s: 1.45, cap: C.sun, front: [38, 12], back: [-24, 6], prop: h => { if (!h) return; shape(R(h[0] - 2, h[1] - 8, 22, 8, 2), C.ink, 0); } });
  // wall chart: the agent loop
  shape(R(r.x + 720, r.y + 50, 280, 200, 3), C.cream, 2.6);
  for (let i = 0; i < 3; i++) {
    const cx = r.x + 790 + i * 90, cy = r.y + 130;
    shape(E(cx, cy, 28), i === 1 ? C.sun : C.cream, 2.4);
    txt(cx, cy + 8, String(i + 1), 22, { fam: FONT.en, w: 900, anchor: 'middle' });
    if (i < 2) line([[cx + 30, cy], [cx + 58, cy]], 3);
  }
  txt(r.x + 740, r.y + 200, 'CALL → RUN → RESULT', 22, { fam: FONT.en, w: 700 });
}

function mailRoom(r, t) {
  // pigeon holes
  for (let i = 0; i < 3; i++) {
    const y = r.y + 70 + i * 130;
    shape(R(r.x + 70, y, 360, 104, 3), C.wallD, 2.6);
    shape(R(r.x + 84, y + 14, 332, 76, 2), C.groundD, 2.2);
    txt(r.x + 104, y + 62, 'u0' + (i + 1), 30, { fam: FONT.en, w: 800, fill: C.cream });
  }
  // return pipe mouth
  shape(E(r.x + 600, r.y + 200, 60), C.cream, 3);
  shape(E(r.x + 600, r.y + 200, 44), C.teal, 2.6);
  txt(r.x + 600, r.y + 280, 'RETURN', 22, { fam: FONT.en, w: 700, anchor: 'middle' });
  // postman
  worker(r.x + 300, r.fl, { s: 1.35, cap: C.red, front: [20, 0], back: [-160, 0] });
}

function toolLibrary(r, t) {
  // shelves with tool cards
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
  worker(r.x + 380, r.fl, { s: 1.3, cap: C.teal, front: [150, 10], back: [-30, 0] });
}

function addressDesk(r, t) {
  // a big routing table on the wall
  shape(R(r.x + 80, r.y + 80, 620, 380, 4), C.cream, 3);
  for (let i = 0; i < 4; i++) {
    line([[r.x + 110, r.y + 140 + i * 80], [r.x + 670, r.y + 140 + i * 80]], 2.4, C.ink, 'opacity=".35"');
  }
  for (let i = 0; i < 5; i++) line([[r.x + 130 + i * 120, r.y + 110], [r.x + 130 + i * 120, r.y + 430]], 2.4, C.ink, 'opacity=".35"');
  txt(r.x + 110, r.y + 120, 'TOOL → ADDRESS', 26, { fam: FONT.en, w: 800 });
  // pointer
  const px = r.x + 380 + Math.sin(t * .8) * 90;
  line([[px, r.y + 40], [px, r.y + 250]], 4, C.red);
  shape(`M${px - 14} ${r.y + 250}L${px + 14} ${r.y + 250}L${px} ${r.y + 286}Z`, C.red, 2.4);
  // a hole where a tool name is missing
  shape(E(r.x + 850, r.fl - 120, 70, 24), C.ink, 0);
  shape(E(r.x + 850, r.fl - 120, 52, 14), C.groundD, 0);
  txt(r.x + 850, r.fl - 60, 'NO SUCH TOOL', 22, { fam: FONT.en, w: 800, anchor: 'middle' });
  worker(r.x + 760, r.fl - 120, { s: 1.25, cap: C.sun, front: [-40, 0], back: [20, 0] });
}

function validationHall(r, t) {
  // type gate: two rollers
  const gx = r.x + 120, gy = r.y + 260;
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
    shape(R(cx + 20, y, 22, 22, 2), i < 2 ? C.sun : C.cream, 2.2);
    if (i < 2) line([[cx + 24, y + 12], [cx + 30, y + 18], [cx + 40, y + 4]], 3);
    txt(cx + 56, y + 19, ['name', 'args', 'schema'][i], 22, { fam: FONT.en, w: 700 });
  }
  // enum sieve
  const sx = r.x + 760, sy = r.y + 300;
  shape(R(sx, sy - 50, 300, 110, 4), C.wallD, 3);
  for (let i = 0; i < 3; i++) { shape(E(sx + 60 + i * 90, sy, 28, 34), i === 1 ? C.sun : C.cream, 2.6); txt(sx + 60 + i * 90, sy + 8, ['open', 'closed', 'pending'][i].slice(0, 4), 16, { fam: FONT.en, w: 700, anchor: 'middle' }); }
  txt(sx + 150, sy - 80, 'ENUM SIEVE', 24, { fam: FONT.en, w: 800, anchor: 'middle' });
  // inspector
  worker(r.x + 640, r.fl, { s: 1.4, cap: C.red, front: [120, -10], back: [-40, 0] });
}

function printRoom(r, t) {
  // printer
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
}

function sandboxYard(r, t) {
  // fence
  for (let x = r.x + 40; x < r.x + 1060; x += 70) line([[x, r.y + 60], [x, r.fl - 20]], 3, C.ink, 'opacity=".5"');
  line([[r.x + 40, r.y + 60], [r.x + 1060, r.y + 60]], 3, C.ink, 'opacity=".5"');
  // gauges on posts
  const labels = ['NET', 'FS', 'TIME', 'MEM'];
  for (let i = 0; i < 4; i++) {
    const x = r.x + 90 + i * 150, y = r.y + 160;
    shape(R(x - 56, y - 20, 112, 120, 3), C.cream, 2.4);
    gauge(x, y + 40, 34, .2 + i * .18);
    txt(x, y + 100, labels[i], 20, { fam: FONT.en, w: 800, anchor: 'middle' });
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
  // technician
  worker(r.x + 580, r.fl, { s: 1.4, cap: C.teal, front: [140, -20], back: [-30, 0] });
}

function packingHall(r, t) {
  // table
  shape(R(r.x + 80, r.fl - 140, 620, 140, 3), C.wallD, 3);
  // teal envelope stack
  for (let i = 0; i < 3; i++) shape(R(r.x + 120, r.fl - 190 - i * 34, 180, 34, 2), i === 0 ? C.teal : C.tealL, 2.2);
  // tag punch
  shape(R(r.x + 360, r.fl - 300, 120, 160, 3), C.wallD, 3);
  shape(E(r.x + 420, r.fl - 190, 34), C.cream, 2.4);
  txt(r.x + 420, r.fl - 178, 'u02', 20, { fam: FONT.en, w: 800, anchor: 'middle' });
  // return pipe intake
  shape(E(r.x + 620, r.fl - 300, 60), C.cream, 3);
  shape(E(r.x + 620, r.fl - 300, 44), C.teal, 2.6);
  worker(r.x + 500, r.fl, { s: 1.35, cap: C.sun, front: [60, -10], back: [-20, 0] });
}

// ---------- pipes ----------
function pipes(t) {
  // model office → tool shed
  pipe([[760, 920], [760, 1140]], 54, C.sun, C.sunL);
  // tool shed → address desk
  pipe([[1020, 1800], [1180, 1800]], 44, C.sun, C.sunL);
  // address desk → validation
  pipe([[1740, 1860], [1740, 1980], [1000, 1980], [1000, 2060]], 44, C.sun, C.sunL);
  // validation → sandbox
  pipe([[760, 2940], [760, 3140]], 54, C.sun, C.sunL);
  // sandbox → packing
  pipe([[1400, 4260], [1520, 4260]], 44, C.sun, C.sunL);
  // packing → mail room: the long teal return line up the right wall
  pipe([[2240, 4260], [2400, 4260], [2400, 600], [2300, 600]], 46, C.teal, C.tealL);
  // reject line: ticket office → model office, up the left wall
  pipe([[1700, 2400], [1700, 1980], [240, 1980], [240, 520], [300, 520]], 34, C.red, C.redL);
  // pipe flow chevrons
  detail(.3, .5, () => {
    for (let y = 700; y < 4200; y += 110) chev(2400, y + ((t * 60) % 110), 90, C.tealD, 1.1, .5);
    for (let y = 2100; y < 4300; y += 100) chev(760, y + ((t * 60) % 100), 90, C.sunD, 1.1, .5);
  });
}

// ---------- cargo: the call envelope ----------
function envelope(x, y, k = 1, o = {}) {
  const col = o.col || C.sun, colL = o.colL || C.sunL, rot = o.rot || 0;
  out(`<g transform="translate(${f1(x)} ${f1(y)}) scale(${k}) rotate(${rot})">`);
  shadow(R(-84, -58, 168, 116, 5), 12, 9, C.shade);
  shape(R(-84, -58, 168, 116, 5), C.cream, 3);
  shape(`M-84 -58L0 12L84 -58`, col, 3);
  fillOnly(`M-84 -58L0 12L84 -58L84 -48L0 20L-84 -48Z`, colL);
  if (o.label) {
    shape(R(-70, 22, 140, 30, 2), C.cream, 0);
    txt(-62, 45, o.label, 24, { fam: FONT.en, w: 800, pass: true });
  }
  if (o.tag) {
    shape(R(-30, -96, 92, 38, 3), col, 2.4);
    txt(16, -70, o.tag, 24, { fam: FONT.en, w: 900, anchor: 'middle', fill: C.ink, pass: true });
  }
  out('</g>');
}

// ---------- cargo: the call envelope, on its path ----------
const HERO = [[0,[760,800]],[5,[760,800]],[7,[760,980]],[12,[760,1250]],[14,[760,1450]],[17,[1000,1550]],[20,[1740,1600]],[22,[1740,1900]],[24,[1000,1980]],[26,[1000,2200]],[28,[900,2500]],[30,[900,2750]],[36,[900,2750]],[38,[800,3050]],[40,[800,3400]],[42,[900,3600]],[44,[1150,3800]],[46,[1600,3900]],[49,[1900,3900]],[50,[2200,3900]],[52,[2400,3300]],[54,[2400,1500]],[56,[2300,800]],[58,[2150,650]],[72,[2150,650]]];
const REJECT = [[0,[-600,-600]],[23,[-600,-600]],[24,[1250,2600]],[27,[1250,2600]],[29,[1500,2650]],[30,[1700,2500]],[32,[1700,1980]],[34,[1000,1980]],[35,[300,1980]],[36,[240,900]],[37,[300,600]],[40,[600,660]],[55,[600,660]],[56,[520,700]],[58,[240,900]],[59,[240,1980]],[61,[900,1980]],[62,[900,2350]],[63,[900,2650]],[72,[900,2650]]];
let _paths = null;
function paths() {
  if (_paths) return _paths;
  const mk = keys => ({ x: monotone(keys.map(k => [k[0], k[1][0]])), y: monotone(keys.map(k => [k[0], k[1][1]])) });
  _paths = { hero: mk(HERO), reject: mk(REJECT) };
  return _paths;
}

function cargo(t) {
  if (!T) return;
  const P = paths();
  // the hero call: multiply, executed, filed
  const done = t > 50, running = t > 36 && t <= 50;
  envelope(P.hero.x(t), P.hero.y(t), .86, {
    col: done ? C.teal : C.sun, colL: done ? C.tealL : C.sunL,
    tag: done ? 'u02' : running ? 'RUN' : 'CALL',
    label: done ? 'OK 20' : 'multiply'
  });
  // the rejected call: classify with a bad enum, back to the model, retried
  if (t > 23.5) {
    const retried = t > 56;
    envelope(P.reject.x(t), P.reject.y(t), .68, {
      col: retried ? C.teal : C.red, colL: retried ? C.tealL : C.redL,
      tag: retried ? 'RETRY' : 'ERR', label: retried ? 'open' : 'in_progress'
    });
    if (retried) { shape(R(P.reject.x(t) - 70, P.reject.y(t) + 70, 140, 30, 2), C.teal, 2.2); txt(P.reject.x(t) - 58, P.reject.y(t) + 92, 'PASS', 22, { fam: FONT.en, w: 900 }); }
  }
}

// ---------- the title gantry over the roof ----------
function titleSign(t) {
  if (!T) return;
  const a = 5.8, b = 15;
  if (t < a || t > b) return;
  const q = t - a, drop = spring(q, 9, .4);
  const y = -340 + drop * 230;
  for (const x of [980, 1600]) line([[x, -80], [x, y + 10]], 3, C.ink, 'opacity=".8"');
  shadow(R(890, y, 780, 132, 6), 14, 10, C.shade);
  shape(R(890, y, 780, 132, 6), C.cream, 4);
  fillOnly(R(902, y + 12, 756, 6), C.red);
  txt(926, y + 70, '工具调用流水线', 58, { fam: FONT.zh, w: 900 });
  txt(928, y + 108, 'TOOL-CALL LINE · 14-06', 26, { fam: FONT.en, w: 800 });
  for (const x of [910, 1630]) shape(E(x, y + 66, 5), C.ink, 0);
}

function drawWorld(t) {
  buildingShell(t);
  floors();
  rooms(t);
  pipes(t);
  titleSign(t);
  cargo(t);
}