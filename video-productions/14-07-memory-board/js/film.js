// 14-07 记忆的换页 · the film as data: every stroke, its time, the camera, subtitles and sound events.
import { clamp, lerp, eio, monotone } from '/core/lib.js';
import { Stroke, catmull } from './chalk.js';
import { writeChar, writeLine } from './hand.js';
import { writeLatin } from './latin.js';

// narration (MiniMax voice), lengths from voice/out
export const VO = { v01: 4.5, v02: 5.4, v03: 6.8, v04: 4.2, v05: 5.0, v06: 6.6, v07: 5.2, v08: 3.4 };
export const SUBSRC = [
  ['v01', '黑板只有这么大，可要写的东西，越来越多。', 'The board is only this big, and there is more and more to write.'],
  ['v02', '换一块更大的？板会更大，可你要看的地方，也更多。', 'A bigger board? It gets bigger - and so does everything you have to look at.'],
  ['v03', '真正的问题，不是容量，是选择：什么留在板上，什么收起来。', 'The real problem is not capacity. It is choice: what stays on the board, what gets put away.'],
  ['v04', '擦掉最老的一段，收进旁边的记忆抽屉。', 'Wipe the oldest lines and file them in the memory drawer beside you.'],
  ['v05', '板面，是主上下文；抽屉，是外部记忆。', 'The board is the main context; the drawer is external memory.'],
  ['v06', '需要时，调用记忆工具取回来：一次中断，结果拼回下一轮。', 'When you need it, call a memory tool: an interrupt, and the result is stitched into the next turn.'],
  ['v07', '所以，记忆不是更大的窗口，是换入、换出。', 'So memory is not a bigger window. It is paging in and out.'],
  ['v08', '你的 agent，记得上一次对话吗？', 'Does your agent remember the last conversation?']];

export function build(W = 1920, H = 1080) {
  const S = [], TX = [], EV = [], SUBS = [], WIPES = [];
  const add = arr => { arr.forEach(s => S.push(s)); return arr; };
  const text = (id, txt, strokes, t1 = 1e9, pad = 8) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const s of strokes) for (const [x, y] of s.pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    TX.push({ id, text: txt, box: [x0 - pad, y0 - pad, x1 + pad, y1 + pad], t0: strokes[0].t0, t1 });
  };
  const line = (pts, o, t0, dur) => { const s = new Stroke(o.smooth ? catmull(pts, 10) : pts, { w: 6, ...o }); s.t0 = t0; s.t1 = t0 + dur; return s; };
  const wc = (ch, x, y, size, t, o = {}) => add(writeChar(ch, x, y, size, t, { speed: 12, gap: .014, ...o }));
  const wl = (txt, x, cy, size, t, o = {}) => add(writeLine(txt, x, cy, size, t, { speed: 70, cgap: .016, ...o }));
  const wla = (txt, x, by, cap, t, o = {}) => add(writeLatin(txt, x, by, cap, t, { lspeed: 170, ...o }));
  const vo = (id, t) => {
    EV.push({ t, type: 'vo', id });
    const [, zh, en] = SUBSRC.find(q => q[0] === id), end = t + VO[id], t0 = Math.max(0, t - .08);
    SUBS.push({ id, t0, t1: end + .35, zh, en, vend: end });
    EV.push({ t: +t0.toFixed(3), type: 'sub', t1: +(end + .35).toFixed(3), zh, en });
    return end + .45;
  };
  const T = {};

  // ───── S1 · 上下文
  vo('v01', 1.0);
  const ctx = wl('上下文', 520, 500, 280, .3, { speed: 14, gap: .02 }); text('ctx', '上下文', ctx);
  const ctxe = wla('CONTEXT WINDOW', 540, 690, 46, ctx.end + .05); text('ctx-en', 'CONTEXT WINDOW', ctxe);

  // ───── S2 · the window fills; a bigger board?
  vo('v02', 6.2);
  add([line([[200, 760], [1500, 760]], {}, 6.4, .2), line([[1500, 760], [1500, 1160]], {}, 6.6, .16), line([[1500, 1160], [200, 1160]], {}, 6.76, .2), line([[200, 1160], [200, 760]], {}, 6.96, .16)]);
  const msgs = [];
  for (let i = 0; i < 10; i++) msgs.push(line([[250, 800 + i * 34], [250 + 980 - (i % 4) * 170, 798 + i * 34]], { w: 5 }, 7.2 + i * .22, .18));
  add(msgs);
  const full = wla('FULL', 1150, 790, 40, 9.8); text('full', 'FULL', full);
  const bigger = wla('BIGGER?', 1750, 430, 62, 10.6); text('bigger', 'BIGGER?', bigger);
  const bigBoards = [];
  for (let i = 0; i < 2; i++) {
    const x = 1700 + i * 1000, y = 600;
    bigBoards.push(line([[x, y], [x + 900, y], [x + 900, y + 520], [x, y + 520], [x, y]], { w: 7 }, 10.9 + i * .25, .5));
    for (let k = 0; k < 6; k++) bigBoards.push(line([[x + 40, y + 70 + k * 70], [x + 840 - (k % 3) * 150, y + 68 + k * 70]], { w: 4 }, 11.2 + i * .25 + k * .05, .12));
  }
  add(bigBoards);
  add([line([[1770, 650], [3480, 1080]], { w: 10 }, 12.0, .3), line([[3480, 650], [1770, 1080]], { w: 10 }, 12.3, .3)]);

  // ───── S3 · wipe, keep everything?, wipe again
  vo('v03', 12.2);
  WIPES.push({ t0: 13.0, t1: 14.0, w: 150, path: catmull([[230, 810], [700, 830], [1150, 850], [1470, 870]], 12) });
  EV.push({ t: 13.0, type: 'wipe', d: 1.0 });
  const messy = [];
  for (let i = 0; i < 24; i++) messy.push(line([[250 + (i % 3) * 30, 790 + i * 15], [1250 - (i % 5) * 90, 788 + i * 15]], { w: 4, color: i % 3 ? 'white' : 'yellow' }, 14.2 + i * .05, .1));
  add(messy);
  const keep = wla('KEEP ALL?', 900, 1250, 50, 16.0); text('keep', 'KEEP ALL?', keep);
  WIPES.push({ t0: 17.0, t1: 18.1, w: 190, path: catmull([[230, 780], [800, 1000], [1470, 780], [1470, 1140], [800, 1200], [230, 1140]], 14) });
  EV.push({ t: 17.0, type: 'wipe', d: 1.1 });

  // ───── S4 · the drawer, 记忆 in the grids
  vo('v04', 19.6);
  add([line([[2400, 1300], [3100, 1300], [3100, 1580], [2400, 1580], [2400, 1300]], {}, 19.8, .6), line([[2424, 1330], [3076, 1330]], { w: 4 }, 20.3, .2), line([[2700, 1450], [2800, 1450]], { w: 9 }, 20.5, .15)]);
  EV.push({ t: 20.5, type: 'drawer' });
  add([line([[2500, 1340], [3000, 1340], [3000, 1540], [2500, 1540], [2500, 1340]], { w: 4 }, 20.7, .4)]);
  const ji = wc('记', 600, 1400, 260, 21.0, { seed: 12 }); text('ji', '记', ji);
  const yi = wc('忆', 1000, 1400, 260, ji.end + .05, { seed: 13 }); text('yi', '忆', yi);
  const mem = wla('MEMORY', 640, 1600, 40, yi.end + .05); text('mem', 'MEMORY', mem);

  // ───── S5 · 主上下文 / ARCHIVE
  vo('v05', 24.4);
  const zh = wc('主', 200, 500, 280, 24.6, { seed: 15 }); text('main', '主', zh);
  const arch = wla('ARCHIVE', 2450, 1240, 50, 26.4); text('archive', 'ARCHIVE', arch);
  const ext = wla('EXTERNAL MEMORY', 2450, 1620, 38, 27.2); text('external', 'EXTERNAL MEMORY', ext);

  // ───── S6 · INTERRUPT
  vo('v06', 30.0);
  const intr = wla('INTERRUPT', 4500, 340, 72, 30.3); text('intr', 'INTERRUPT', intr);
  add([line([[4700, 600], [5520, 600], [5520, 900], [4700, 900], [4700, 600]], {}, 30.8, .6)]);
  const rt = wla('RUNTIME', 4780, 840, 42, 31.4); text('rt', 'RUNTIME', rt);
  add([line([[4550, 730], [4660, 730]], { w: 7 }, 31.9, .2)]);
  const ci = wc('入', 4420, 690, 200, 32.1, { seed: 16 }); text('in2', '入', ci);
  add([line([[5560, 730], [5640, 730]], { w: 7 }, 32.8, .2)]);
  const co = wc('出', 5680, 690, 200, 33.0, { seed: 17 }); text('out2', '出', co);
  const nxt = wla('RESULT -> NEXT TURN', 4750, 1010, 36, 33.7); text('next', 'RESULT -> NEXT TURN', nxt);

  // ───── S7 · the conclusion
  vo('v07', 37.2);
  const pin = wc('入', 4550, 1230, 190, 37.4, { seed: 18 }); text('in3', '入', pin);
  const pout = wc('出', 4880, 1230, 190, pin.end + .05, { seed: 19 }); text('out3', '出', pout);
  const loop = line([[4520, 1120], [4840, 1080], [5180, 1140], [5160, 1400], [4830, 1460], [4500, 1400]], { w: 8, color: 'orange', smooth: true }, pout.end + .05, 1.0);
  add([loop]); EV.push({ t: loop.t1, type: 'loop' });
  const pi = wla('PAGE IN', 4420, 1560, 38, 40.4); text('pagein', 'PAGE IN', pi);
  const po = wla('PAGE OUT', 4860, 1560, 38, 41.0); text('pageout', 'PAGE OUT', po);

  // ───── S8 · the question
  vo('v08', 43.0);
  const ses = wl('记忆', 5150, 1380, 240, 43.2, { speed: 40 }); text('sess', '记忆', ses);
  const sese = wla('THE LAST SESSION?', 5130, 1580, 46, ses.end + .05); text('sess-en', 'THE LAST SESSION?', sese);
  const qm = wc('？', 5670, 1380, 220, 45.0, { seed: 20 }); text('qm', '？', qm);
  const endc = wla('14-07 · AGENT MEMORY', 5230, 1660, 30, 46.8); text('endc', '14-07 · AGENT MEMORY', endc);

  // ───── camera
  const CK = [[0, 700, 640, 1.3], [5, 760, 760, 1.12], [11, 1600, 780, .62], [18, 1600, 850, .62], [23.5, 1650, 930, .64], [29.5, 1750, 900, .64], [33, 3600, 760, .66], [36, 4700, 720, .7], [42, 4900, 1000, .68], [46.5, 5200, 1200, .66], [48, 3200, 900, .32], [55, 3200, 900, .27]];
  const cx = monotone(CK.map(k => [k[0], k[1]])), cy = monotone(CK.map(k => [k[0], k[2]])), cs = monotone(CK.map(k => [k[0], Math.log(k[3])]));
  const camAt = t => ({ cx: cx(t), cy: cy(t), s: Math.exp(cs(t)), t });

  // ───── chalk sound events
  for (const st of S) {
    if (st.t1 <= 0) continue;
    const c = camAt((st.t0 + st.t1) / 2), p = st.at(st.len / 2), sx = (p[0] - c.cx) * c.s / W * 2;
    if (Math.abs(sx) > 1.3) continue;
    EV.push({ t: +st.t0.toFixed(3), type: 'chalk', d: +(st.t1 - st.t0).toFixed(3), len: Math.round(st.len * c.s), color: st.color, pan: +clamp(sx * .6, -.7, .7).toFixed(2), big: st.w > 12 ? 1 : 0 });
  }
  EV.sort((a, b) => a.t - b.t);
  return { S, TX, EV, SUBS, WIPES, T, camAt, DUR: 54 };
}