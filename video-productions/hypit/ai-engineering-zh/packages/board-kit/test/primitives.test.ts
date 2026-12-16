import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createBoardGraphics } from "../src/primitives.ts";
import { defaultTheme } from "../src/theme.ts";
import type { Scene } from "../src/deck.ts";

const scene = (draw: Scene["draw"], id = "s1"): Scene =>
  ({ id, title: "场景", pos: { x: 100, y: 200 }, lines: ["一", "二", "三"], draw });

const g = () => createBoardGraphics({ theme: defaultTheme, font: { faces: ["f"] } });

test("text 生成 label 标记与 text 记录，id 带场景前缀，用 {{id}} 占位", () => {
  const b = g();
  const p = b.drawScene(scene(d => d.text("t1", "你好", 10, 20, 40, "#111", 1, 500)));
  assert.equal(p.labels.length, 1);
  assert.match(p.labels[0], /class="label reveal"/);
  assert.match(p.labels[0], /data-beat="1"/);
  assert.match(p.labels[0], /left:10px;top:20px;width:500px/);
  assert.match(p.labels[0], /\{\{s1-t1\}\}/);
  assert.deepEqual(p.beats, [1]);
  assert.equal(b.texts.length, 1);
  assert.equal(b.texts[0].id, "s1-t1");
  assert.equal(b.texts[0].kind, "text");
  assert.equal(b.texts[0].parent, "board");
  assert.equal(b.texts[0].text, "你好");
  assert.deepEqual(b.texts[0].style.map(s => s.name), ["font-size", "line-height", "color"]);
  assert.deepEqual(b.texts[0].style.map(s => s.value), ["40px", "1.3", "#111"]);
});

test("stroke 生成可描画的 path，id 带场景前缀，带 beat 与 delay", () => {
  const p = g().drawScene(scene(d => d.stroke("p1", "M0,0 L10,10", 2, "#0a0", 5, "#eee", 3)));
  assert.equal(p.strokes.length, 1);
  assert.match(p.strokes[0], /id="s1-p1"/);
  assert.match(p.strokes[0], /class="draw"/);
  assert.match(p.strokes[0], /data-beat="2"/);
  assert.match(p.strokes[0], /data-delay="3"/);
  assert.match(p.strokes[0], /stroke="#0a0" stroke-width="5" fill="#eee"/);
  assert.match(p.strokes[0], /stroke-linecap="round"/);
});

test("box 是闭合手绘路径，arrow 生成两段（杆 + 箭头）", () => {
  const p = g().drawScene(scene(d => {
    d.box(0, 0, 100, 50, 0);
    d.arrow(0, 0, 100, 0, 1);
  }));
  assert.equal(p.strokes.length, 3);
  assert.match(p.strokes[0], /Z" stroke/);
  assert.deepEqual(p.beats, [0, 1, 1]);
});

test("matrix 生成 rows*cols 个格子，并按 cell 回调着色", () => {
  const p = g().drawScene(scene(d => d.matrix(0, 0, 2, 3, 0, (i, j) => ({ color: "#f00", fill: "#fee", glyph: `${i}${j}` }))));
  assert.equal(p.strokes.length, 6);
  assert.equal(p.labels.length, 6);
  assert.match(p.labels[0], /\{\{s1-m0-0-g\}\}/);
});

test("两个场景使用相同的局部 id 时不会互相覆盖，order 全局递增", () => {
  const b = g();
  const a = b.drawScene(scene(d => d.text("title", "A", 0, 0, 30), "s1"));
  const c = b.drawScene(scene(d => d.text("title", "B", 0, 0, 30), "s2"));
  assert.equal(a.labels[0].includes("{{s1-title}}"), true);
  assert.equal(c.labels[0].includes("{{s2-title}}"), true);
  assert.deepEqual(b.texts.map(t => t.id), ["s1-title", "s2-title"]);
  assert.deepEqual(b.texts.map(t => t.order), [0, 1]);
});

test("highlight、stamp、cart 带上各自的动画类，并记录 beat", () => {
  const p = g().drawScene(scene(d => {
    d.highlight(10, 20, 80, 40, 0);
    d.stamp("M0,0 L10,10", 1, "#f00");
    d.cart(0, 0, 40, 24, 120, 0, 2, "#0a0");
  }));
  assert.match(p.strokes[0], /class="draw highlight"/);
  assert.match(p.strokes[1], /class="stamp"/);
  assert.match(p.strokes[1], /data-beat="1"/);
  assert.match(p.strokes[2], /class="travel"/);
  assert.match(p.strokes[2], /data-dx="120"/);
  assert.deepEqual(p.beats, [0, 1, 2]);
});

test("hand 模式的方框仍是闭合路径", () => {
  const p = createBoardGraphics({ theme: defaultTheme, font: { faces: ["f"] }, hand: true })
    .drawScene(scene(d => d.box(0, 0, 80, 40, 0)));
  // strokes[0] 是手绘滤镜的 <defs>，方框要按类找，不能写死下标。
  const box = p.strokes.find(s => s.includes('class="draw"'))!;
  assert.match(box, /Z" stroke/);
  assert.match(box, / Q/);
});

test("手绘滤镜只作用于 hand 模式，且每条图元都引用同一个场景内滤镜", () => {
  const hand = createBoardGraphics({ theme: defaultTheme, font: { faces: ["f"] }, hand: true })
    .drawScene(scene(d => { d.box(0, 0, 80, 40, 0); d.arrow(0, 0, 60, 0, 1); }));
  const defs = hand.strokes.filter(s => s.startsWith("<defs>"));
  assert.equal(defs.length, 1, "每个场景只定义一次滤镜");
  assert.match(defs[0], /<filter id="s1-rough"/);
  assert.match(defs[0], /feDisplacementMap/);
  // 四条直接 push 的图元（stroke / highlight / stamp / cart）都要带上引用。
  for (const s of hand.strokes.filter(s => s.startsWith("<path")))
    assert.match(s, /filter="url\(#s1-rough\)"/);

  // 其余 8 集走非 hand 路径，输出必须与加滤镜之前逐字节一致。
  const plain = g().drawScene(scene(d => { d.box(0, 0, 80, 40, 0); d.arrow(0, 0, 60, 0, 1); }));
  assert.equal(plain.strokes.filter(s => s.includes("<defs>") || s.includes("filter=")).length, 0);

  // rough 可以显式覆盖默认值；0 等于关掉。
  const off = createBoardGraphics({ theme: defaultTheme, font: { faces: ["f"] }, hand: true, rough: 0 })
    .drawScene(scene(d => d.box(0, 0, 80, 40, 0)));
  assert.equal(off.strokes.filter(s => s.includes("<defs>")).length, 0);
});
