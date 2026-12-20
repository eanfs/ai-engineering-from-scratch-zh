// 14-07 Agent 记忆：虚拟上下文与记忆分页 · the whole film as data.
// Units: world = the board's slate (x 0…6400, y 0…1700). Front-panel things are in panel-local units (layer 'FL');
// back-board things are in world units (layer 'BK').
import { clamp, lerp, eio } from '/core/lib.js';
import { Stroke, catmull } from './chalk.js';
import { writeChar, writeLine, writeLatin } from './hand.js';
import { PW } from './stage.js';

// voice-over (voice/out, MiniMax): lengths from the wav files; the picture is timed to the voice
export const VO = { v01: 3.3, v02: 6.2, v03: 5.7, v04: 5.1, v05: 5.0, v06: 7.1, v07: 5.3, v08: 3.4 };

// subtitles: the spoken Chinese and a free English translation, split at sentence ends
export const SUB = {
  v01: [['上下文窗口，就是一块黑板。', 'The context window is a blackboard.']],
  v02: [['写满了怎么办？', 'What happens when it is full?'], ['换一块更大的？', 'A bigger board?'], ['墙上全是板，还是不够。', 'The whole wall is boards, and it is still not enough.']],
  v03: [['真正的办法，是擦掉最老的一段，', 'The real fix: wipe the oldest lines'], ['收进旁边的记忆抽屉。', 'and file them in the memory drawer.']],
  v04: [['需要的时候，', 'When you need it,'], ['再把那张卡片取回来，写回板角。', 'fetch the card and write it back in the corner.']],
  v05: [['板面，叫主上下文；', 'The board is the main context;'], ['抽屉，叫外部记忆。', 'the drawer is external memory.']],
  v06: [['记忆工具一调用，就是一次中断：', 'A memory-tool call is an interrupt:'], ['运行时去取数，结果拼回下一轮。', 'the runtime fetches, and the result is stitched into the next turn.']],
  v07: [['所以，记忆不是更大的窗口，', 'So memory is not a bigger window.'], ['是学会换入换出。', 'It is learning to page in and out.']],
  v08: [['你的 agent，记得上一次对话吗？', 'Does your agent remember the last conversation?']],
};
const isCJK = c => /[\p{Script=Han}]/u.test(c);

export const G1 = { x: 600, y: 1150, size: 260 }, G2 = { x: 900, y: 1150, size: 260 };

export function build(W = 1920, H = 1080) {
  const S = [], TX = [], EV = [], SUBS = [];
  const add = (arr, layer = 'FL', phase = 'pre') => { arr.forEach(s => { s.layer = layer; s.phase = phase; S.push(s); }); return arr; };
  const text = (id, txt, layer, strokes, t1 = 1e9, pad = 8) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const s of strokes) for (const [x, y] of s.pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    TX.push({ id, text: txt, layer, box: [x0 - pad, y0 - pad, x1 + pad, y1 + pad], t0: strokes[0].t0, t1 });
  };
  const line = (pts, o, t0, dur) => { const s = new Stroke(o.smooth ? catmull(pts, 10) : pts, { kind: 'write', taper: .2, taperLen: .2, land: .6, skip: .14, endSpecks: true, specks: .6, ...o }); s.t0 = t0; s.t1 = t0 + dur; return s; };
  const wc = (ch, x, y, size, t, o = {}) => add(writeChar(ch, x, y, size, t, { speed: 11, gap: .012, ...o }), o.layer || 'FL');
  const wl = (txt, x, cy, size, t, o = {}) => add(writeLine(txt, x, cy, size, t, { speed: 60, cgap: .015, ...o }), o.layer || 'FL');
  const wla = (txt, x, by, cap, t, o = {}) => add(writeLatin(txt, x, by, cap, t, { lspeed: 160, ...o }), o.layer || 'FL');
  const vo = (id, t) => {
    EV.push({ t, type: 'vo', id });
    const parts = SUB[id], end = t + VO[id], t0 = Math.max(0, t - .08);
    const wt = parts.map(p => [...p[0]].reduce((a, c) => a + (isCJK(c) ? 1 : /[，。；？：]/.test(c) ? .5 : 0), 0)), W0 = wt.reduce((a, b) => a + b, 0);
    let acc = 0;
    parts.forEach((p, k) => {
      const a = k ? t + VO[id] * acc / W0 : t0; acc += wt[k];
      const b = k === parts.length - 1 ? end + .35 : t + VO[id] * acc / W0;
      SUBS.push({ id: id + (parts.length > 1 ? '-' + (k + 1) : ''), t0: a, t1: b, zh: p[0], en: p[1], vend: end });
      EV.push({ t: +a.toFixed(3), type: 'sub', t1: +b.toFixed(3), zh: p[0], en: p[1] });
    });
    T[id] = end; return end + .45;
  };
  const T = {};

  // ───────── the wet band from the opening wipe, drying as the lesson starts
  const wet = { x0: 170, y0: 70, y1: 330, xEnd: 980, t0: .1, t1: 2.6, bx0: 180 };

  // ───────── S1 · 上下文
  T.v01 = 1.2; vo('v01', T.v01);
  const ctx = wl('上下文', 450, 300, 260, .35, { speed: 14, gap: .02 });
  text('ctx', '上下文', 'FL', ctx);
  const ctxe = wla('CONTEXT WINDOW', 470, 500, 44, ctx.end + .05, { lspeed: 190 });
  text('ctx-en', 'CONTEXT WINDOW', 'FL', ctxe);

  // ───────── S2 · the window fills; a bigger board?
  T.v02 = 5.0; vo('v02', T.v02);
  const WR = [200, 620, 1500, 1020];
  add([line([[WR[0], WR[1]], [WR[2], WR[1]]], { w: 7 }, 5.0, .18), line([[WR[2], WR[1]], [WR[2], WR[3]]], { w: 7 }, 5.18, .14), line([[WR[2], WR[3]], [WR[0], WR[3]]], { w: 7 }, 5.32, .18), line([[WR[0], WR[3]], [WR[0], WR[1]]], { w: 7 }, 5.5, .14)]);
  const msgs = [];
  for (let i = 0; i < 9; i++) { const y = 665 + i * 38, len = 980 - (i % 4) * 170; msgs.push(line([[250, y], [250 + len, y - 2]], { w: 5 }, 5.7 + i * .22, .16)); }
  add(msgs);
  const full = wla('FULL', 1180, 660, 40, 8.4, { lspeed: 220 }); text('full', 'FULL', 'FL', full);
  const wallB = [];
  for (let i = 0; i < 4; i++) { const x = 1750 + (i % 2) * 660, y = 600 + Math.floor(i / 2) * 230; wallB.push(line([[x, y], [x + 590, y], [x + 590, y + 190], [x, y + 190], [x, y]], { w: 6 }, 9.0 + i * .12, .3)); for (let k = 0; k < 4; k++) wallB.push(line([[x + 26, y + 34 + k * 32], [x + 240 + (k % 2) * 120, y + 33 + k * 32]], { w: 3.5 }, 9.2 + i * .12 + k * .04, .1)); }
  add(wallB);
  const da = wc('大', 2050, 900, 170, 9.9, { seed: 4 }); text('big', '大', 'FL', da);
  const bu = wl('不对', 2380, 900, 130, 10.7, { speed: 40 }); text('wrong', '不对', 'FL', bu);

  // ───────── S3 · wipe the oldest, the memory drawer, 记忆 in the grids
  T.v03 = 11.7; vo('v03', T.v03);
  T.wipe0 = 11.9; T.wipe1 = 12.7;
  const wipe = { t0: T.wipe0, t1: T.wipe1, w: 150, path: catmull([[240, 665], [700, 690], [1200, 730], [1460, 790], [1460, 980], [900, 1000], [400, 980], [240, 940]], 12) };
  msgs.slice(0, 5).forEach(s => s.wiped = true);
  EV.push({ t: T.wipe0, type: 'wipe', d: .8 });
  add([line([[1700, 1120], [2120, 1120], [2120, 1370], [1700, 1370], [1700, 1120]], { w: 6 }, 12.2, .5), line([[1724, 1150], [2096, 1150]], { w: 4 }, 12.7, .2), line([[1880, 1240], [1920, 1240]], { w: 8 }, 12.9, .12)]);
  EV.push({ t: 12.9, type: 'drawer' });
  const ji = wc('记', G1.x, G1.y, 260, 13.0, { seed: 12 }); text('ji', '记', 'FL', ji);
  const yi = wc('忆', G2.x, G2.y, 260, ji.end + .05, { seed: 13 }); text('yi', '忆', 'FL', yi);
  const mem = wla('MEMORY', 1010, 1120, 40, yi.end + .05, { lspeed: 200 }); text('mem', 'MEMORY', 'FL', mem);

  // ───────── S4 · the card comes back
  T.v04 = 17.9; vo('v04', T.v04);
  add([line([[2200, 1180], [2520, 1180], [2520, 1300], [2200, 1300], [2200, 1180]], { w: 5 }, 18.1, .4), line([[2230, 1216], [2470, 1214]], { w: 3.5 }, 18.5, .15), line([[2230, 1256], [2420, 1254]], { w: 3.5 }, 18.65, .15)]);
  const link = line([[2520, 1240], [2600, 1210], [2660, 1250]], { w: 6, color: 'orange', smooth: true }, 19.2, .5);
  add([link]);
  const ru = wc('入', 2650, 1130, 200, 19.8, { seed: 14 }); text('in', '入', 'FL', ru);
  const pin = wla('PAGE IN', 2460, 1360, 38, ru.end + .05, { lspeed: 200 }); text('pagein', 'PAGE IN', 'FL', pin);

  // ───────── S5 · 主上下文; the panel slides away
  T.v05 = 23.5; vo('v05', T.v05);
  const zh = wc('主', 140, 300, 260, 23.6, { seed: 15 }); text('main', '主', 'FL', zh);
  T.slide0 = 27.0; T.slide1 = 28.0; EV.push({ t: T.slide0, type: 'slide', d: 1.0 });

  // ───────── S6 · the archive board, INTERRUPT
  T.v06 = 29.0; vo('v06', T.v06);
  const arch = wla('ARCHIVAL MEMORY', 600, 300, 46, 29.2, { layer: 'BK', lspeed: 180 }); text('arch', 'ARCHIVAL MEMORY', 'BK', arch);
  for (let i = 0; i < 3; i++) { const y = 420 + i * 240; add([line([[260, y], [2900, y + 2]], { w: 6 }, 29.4 + i * .15, .5), line([[260, y + 180], [2900, y + 182]], { w: 6 }, 29.55 + i * .15, .5), line([[280, y + 40], [700, y + 42]], { w: 4 }, 29.8 + i * .15, .2), line([[280, y + 100], [500, y + 100]], { w: 4 }, 30.0 + i * .15, .15)], 'BK'); }
  const intr = wla('INTERRUPT', 800, 1140, 55, 30.6, { layer: 'BK', lspeed: 200 }); text('intr', 'INTERRUPT', 'BK', intr);
  add([line([[1200, 980], [2000, 980], [2000, 1280], [1200, 1280], [1200, 980]], { w: 6 }, 31.0, .6)], 'BK');
  const rtl = wla('RUNTIME', 1280, 1220, 38, 31.6, { layer: 'BK', lspeed: 180 }); text('rt', 'RUNTIME', 'BK', rtl);
  add([line([[1060, 1130], [1180, 1130]], { w: 6 }, 32.0, .2)], 'BK');
  const ci = wc('入', 930, 1090, 140, 32.2, { layer: 'BK', seed: 16 }); text('in2', '入', 'BK', ci);
  add([line([[2020, 1130], [2100, 1130]], { w: 6 }, 32.9, .2)], 'BK');
  const co = wc('出', 2140, 1090, 140, 33.1, { layer: 'BK', seed: 17 }); text('out2', '出', 'BK', co);
  const nxt = wla('RESULT -> NEXT TURN', 1230, 1400, 32, 33.8, { layer: 'BK', lspeed: 200 }); text('next', 'RESULT -> NEXT TURN', 'BK', nxt);

  // ───────── S7 · the panel slides back; the conclusion
  T.v07 = 36.8; vo('v07', T.v07);
  T.back0 = 36.9; T.back1 = 37.8; EV.push({ t: T.back0, type: 'slide', d: .9 });
  T.wipe2 = 40.0; T.wipe3 = 40.6;
  const wipe2 = { t0: T.wipe2, t1: T.wipe3, w: 170, path: catmull([[1750, 220], [2300, 200], [2900, 240], [2900, 430], [2200, 450], [1750, 430]], 12) };
  EV.push({ t: T.wipe2, type: 'wipe', d: .7 });
  const wrongBit = wl('不是大', 1800, 240, 150, 39.2, { speed: 50 }); text('notbig', '不是大', 'FL', wrongBit, T.wipe3);
  wrongBit.forEach(s => s.wiped = true);
  const pin2 = wc('入', 1880, 330, 160, 40.8, { seed: 18 }); text('in3', '入', 'FL', pin2);
  const pout2 = wc('出', 2150, 330, 160, pin2.end + .05, { seed: 19 }); text('out3', '出', 'FL', pout2);
  const loop = line([[1860, 230], [2170, 190], [2490, 250], [2470, 500], [2150, 560], [1840, 500]], { w: 7, color: 'orange', smooth: true }, pout2.end + .05, .9);
  add([loop]); EV.push({ t: loop.t1, type: 'loop' });

  // ───────── S8 · the question
  T.v08 = 42.8; vo('v08', T.v08);
  const ses = wl('会话', 450, 1450, 180, 43.0, { speed: 40 }); text('sess', '会话', 'FL', ses);
  const sese = wla('THE LAST SESSION?', 460, 1600, 42, ses.end + .05, { lspeed: 180 }); text('sess-en', 'THE LAST SESSION?', 'FL', sese);
  const qm = wc('？', 950, 1450, 200, 45.0, { seed: 20 }); text('qm', '？', 'FL', qm);

  // ───────── S9 · pull back to the classroom
  T.wall = 46.6; T.DUR = 51.0;
  // the clean right panel: the end card
  const frt = wl('记忆', 3600, 700, 300, 46.5, { layer: 'FR', speed: 14, gap: .02 }); text('fr-title', '记忆', 'FR', frt);
  const fre = wla('MEMORY PAGING', 3620, 920, 70, frt.end + .05, { layer: 'FR', lspeed: 200 }); text('fr-en', 'MEMORY PAGING', 'FR', fre);
  const frn = wla('14-07 · AGENT MEMORY', 3620, 1060, 40, fre.end + .05, { layer: 'FR', lspeed: 200 }); text('fr-num', '14-07 · AGENT MEMORY', 'FR', frn);
  // chalk recording credit (CC BY 4.0): already on the panel, drawn whole, no chalk sound
  const cr = wla('CHALK SOUND: WWS CHALK · WORK WITH SOUNDS / LA FONDERIE · CC BY 4.0', 3500, 1230, 34, -3, { layer: 'FR', lspeed: 4000 });
  cr.forEach(s => { s.t0 = -3; s.t1 = -2; });

  // ───────── the sliding panel
  const slideX = tt => PW * (eio(clamp((tt - T.slide0) / (T.slide1 - T.slide0))) - eio(clamp((tt - T.back0) / (T.back1 - T.back0))));

  // ───────── camera: shots of keys [t, cx, cy, s] (world units), eased inside each shot
  const shots = [
    { t0: 0, keys: [[0, 720, 330, 1.5], [5.0, 740, 350, 1.46]] },
    { t0: 5.0, keys: [[5.0, 1050, 600, .96], [9.0, 1120, 640, .94]] },
    { t0: 9.0, keys: [[9.0, 1550, 720, .86], [11.7, 1600, 760, .84]] },
    { t0: 11.7, keys: [[11.7, 850, 880, 1.08], [16.0, 950, 920, 1.04]] },
    { t0: 16.0, keys: [[16.0, 1850, 1030, 1.02], [17.9, 1950, 1060, .98]] },
    { t0: 17.9, keys: [[17.9, 2050, 1120, 1.02], [23.0, 2150, 1160, .98]] },
    { t0: 23.5, keys: [[23.5, 900, 520, .8], [26.9, 960, 560, .8]] },
    { t0: 27.0, keys: [[27.0, 1500, 760, .8], [36.1, 1600, 850, .78]] },
    { t0: 36.8, keys: [[36.8, 1550, 800, .82], [37.9, 1850, 820, .9]] },
    { t0: 37.9, keys: [[37.9, 2250, 330, 1.05], [42.1, 2300, 360, 1.0]] },
    { t0: 42.8, keys: [[42.8, 760, 1420, 1.02], [46.2, 800, 1430, .98]] },
    { t0: 46.3, keys: [[46.3, 3200, 900, .29], [51.0, 3200, 880, .275]] },
  ];
  shots.forEach((s, i) => s.t1 = i + 1 < shots.length ? shots[i + 1].t0 : 1e9);
  const camAt = tt => {
    let i = 0; while (i + 1 < shots.length && tt >= shots[i + 1].t0) i++;
    const K = shots[i].keys; let k = 0; while (k + 1 < K.length - 1 && tt > K[k + 1][0]) k++;
    const a = K[k], b = K[Math.min(K.length - 1, k + 1)], u = b[0] > a[0] ? eio(clamp((tt - a[0]) / (b[0] - a[0]))) : 1;
    return { cx: lerp(a[1], b[1], u), cy: lerp(a[2], b[2], u), s: lerp(a[3], b[3], u), shot: i };
  };

  // ───────── chalk sound events
  for (const st of S) {
    if (st.t1 <= 0 || st.t0 >= T.DUR) continue;
    const c = camAt((st.t0 + st.t1) / 2), p = st.at(st.len / 2), x = p[0] + (st.layer === 'FL' ? slideX(st.t0) : st.layer === 'FR' ? PW : 0);
    const sx = (x - c.cx) * c.s / W * 2;
    if (Math.abs(sx) > 1.3) continue;
    EV.push({ t: +st.t0.toFixed(3), type: 'chalk', d: +(st.t1 - st.t0).toFixed(3), len: Math.round(st.len * c.s), color: st.color, pan: +clamp(sx * .6, -.7, .7).toFixed(2), big: st.w > 12 ? 1 : 0 });
  }
  EV.sort((a, b) => a.t - b.t);
  return { S, TX, EV, SUBS, T, wet, wipe, wipe2, slideX, camAt, shots, DUR: T.DUR, G1, G2, SMALL: [] };
}