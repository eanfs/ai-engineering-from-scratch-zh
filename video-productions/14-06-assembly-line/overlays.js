// 14-06 · screen layer: work-ticket subtitles and the end nameplate
function subtitles(t) {
  if (typeof TL === 'undefined' || !TL) return;
  for (const s of TL.subs) {
    if (t < s.t0 - .01 || t > s.t1 + .01) continue;
    const pin = eo(seg(t, s.t0, s.t0 + .2)), pout = ei(seg(t, s.t1 - .14, s.t1));
    const zs = 34;
    const wz = tw(s.zh, zs, 700, FONT.zh);
    const stub = 72, pad = 24, w = stub + pad + wz + pad + 4, h = 88;
    const x = 56, y = 1080 - 40 - h + (1 - pin) * 34 + pout * 40;
    const op = Math.min(pin, 1 - pout);
    out(`<g data-sub="1" opacity="${f1(op * 100) / 100}">`);
    out(`<path d="${R(x, y, w, h, 4)}" fill="${C.ground}" opacity=".28" transform="translate(7 6)"/>`);
    shape(R(x, y, w, h, 4), C.cream, 2.8);
    fillOnly(R(x + 2, y + 2, stub - 2, h - 4, 3), s.n ? C.sun : C.red);
    out(`<path d="M${x + stub} ${y + 8}V${y + h - 8}" stroke="${C.ink}" stroke-width="2.4" stroke-dasharray="5 6"/>`);
    shape(E(x + stub / 2, y + h / 2, 22), C.cream, 2.6);
    if (s.n) txt(x + stub / 2, y + h / 2 + 9.5, String(s.n), 28, { fam: FONT.en, w: 900, anchor: 'middle' });
    else { line([[x + stub / 2, y + h / 2], [x + stub / 2, y + h / 2 - 13]], 3); line([[x + stub / 2, y + h / 2], [x + stub / 2 + 10, y + h / 2 + 4]], 3); }
    shape(R(x, y, w, h, 4), null, 2.8);
    txt(x + stub + pad, y + 56, s.zh, zs, { fam: FONT.zh, w: 700 });
    out('</g>');
  }
}

// screen-space nameplate on the ground line, last shot
function endPlate(t, cam) {
  const a = 68.2;
  if (t < a) return;
  const q = t - a, s = spring(q, 7, .45);
  const w = 780, h = 210, x = 1920 - 80 - w, y = 1080 - 90 - h;
  const dy = (1 - s) * 90;
  out(`<g opacity="${f1(clamp(q * 6) * 100) / 100}" transform="translate(0 ${f1(dy)})">`);
  shadow(R(x, y, w, h, 6), 14, 10);
  shape(R(x, y, w, h, 6), C.cream, 4);
  out(`<path d="${R(x + 12, y + 12, w - 24, h - 24, 3)}" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".5"/>`);
  for (const [cx, cy] of [[x + 22, y + 22], [x + w - 22, y + 22], [x + 22, y + h - 22], [x + w - 22, y + h - 22]]) out(`<circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.ink}"/>`);
  txt(x + 48, y + 78, '工具调用流水线', 54, { fam: FONT.zh, w: 900 });
  fillOnly(R(x + 48, y + 96, w - 96, 4), C.red);
  txt(x + 48, y + 146, 'Tool Use & Function Calling', 30, { fam: FONT.sans, w: 600 });
  txt(x + 48, y + 182, '阶段 14 · 第 06 课', 26, { fam: FONT.zh, w: 700 });
  out('</g>');
}