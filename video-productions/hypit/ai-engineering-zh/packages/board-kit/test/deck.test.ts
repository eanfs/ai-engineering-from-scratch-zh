import { strict as assert } from "node:assert";
import { test } from "node:test";
import { assertDeck, collectBeats, describeDeck, resolveStyle } from "../src/deck.ts";
import { defaultTheme, roughScale } from "../src/theme.ts";
import type { Deck, DrawContext, Scene } from "../src/deck.ts";

const camera = {
  fps: 24,
  panel: { width: 1280, height: 620 },
  fit: { width: 1180, height: 585 },
  local: { z: [0.82, 0.76], nudgeX: 75, nudgeY: 25 },
  move: { minSeconds: 3.3, maxSeconds: 4.6, baseSeconds: 3.3, distanceDivisor: 2400, lead: 0.56, wideFactor: 0.72 },
  opening: { cx: 1490, cy: -195, z: 1.05 },
  overview: { cx: 1450, cy: 1440, z: 0.178 },
  recap: { firstReview: [0], secondReview: [1], tailFrames: 180 },
};

const scene = (id: string, lines: string[], draw: Scene["draw"]): Scene =>
  ({ id, title: `标题 ${id}`, pos: { x: 0, y: 0 }, lines, draw });

const deckWith = (scenes: Scene[]): Deck => ({
  id: "demo", title: "演示", subtitle: "副标题", world: { width: 4400, height: 3400 },
  theme: defaultTheme, camera: { ...camera, local: { ...camera.local, z: scenes.map(() => 0.76) } }, scenes,
});

const threeLines = ["一", "二", "三"];
const fullDraw: Scene["draw"] = d => { for (let i=0;i<3;i++) d.text(`t${i}`, "x", 0, 0, 30, undefined, i); };

test("assertDeck 接受合法 deck", () => {
  const deck = deckWith([scene("a", threeLines, fullDraw)]);
  assert.doesNotThrow(() => assertDeck(deck));
});

test("assertDeck 拒绝空 id、重复场景 id、空旁白", () => {
  assert.throws(() => assertDeck({ ...deckWith([]), id: "" }), /deck\.id/);
  const dup = deckWith([scene("a", threeLines, fullDraw), scene("a", threeLines, fullDraw)]);
  assert.throws(() => assertDeck(dup), /duplicate scene id a/);
  assert.throws(() => assertDeck(deckWith([scene("a", ["", "二", "三"], () => {})])), /lines must not be empty/);
});

test("assertDeck 拒绝超出范围的 beat", () => {
  const bad = deckWith([scene("a", threeLines, d => d.text("x", "x", 0, 0, 30, undefined, 3))]);
  assert.throws(() => assertDeck(bad), /beat 3 is outside 0\.\.2/);
});

test("assertDeck 要求每个 beat 至少有一个图元", () => {
  const thin = deckWith([scene("a", threeLines, d => d.text("x", "x", 0, 0, 30, undefined, 0))]);
  assert.throws(() => assertDeck(thin), /beat 1 has no primitives/);
});

test("assertDeck 要求 camera.local.z 与场景数一致", () => {
  const deck = deckWith([scene("a", threeLines, fullDraw)]);
  deck.camera.local.z = [];
  assert.throws(() => assertDeck(deck), /camera\.local\.z/);
});

test("assertDeck 要求同集内每个场景段数一致", () => {
  const deck = deckWith([scene("a", threeLines, fullDraw), scene("b", ["一", "二"], () => {})]);
  assert.throws(() => assertDeck(deck), /must all declare the same number of lines/);
});

test("collectBeats 返回每个图元的 beat，顺序与绘制顺序一致", () => {
  const beats = collectBeats(scene("a", threeLines, d => {
    d.text("t", "x", 0, 0, 30, undefined, 0);
    d.box(0, 0, 10, 10, 2);
    d.arrow(0, 0, 10, 10, 1);
  }));
  assert.deepEqual(beats, [0, 2, 1]);
});

test("describeDeck 给出场景 id、各场景 beat 上界与场景数", () => {
  const deck = deckWith([scene("a", threeLines, fullDraw), scene("b", threeLines, fullDraw)]);
  assert.deepEqual(describeDeck(deck), { sceneIds: ["a", "b"], beatLimits: { a: 3, b: 3 }, sceneCount: 2 });
});

test("resolveStyle 显式声明优先，缺省回落到相机预设", () => {
  const base = deckWith([scene("a", threeLines, fullDraw)]);
  const spotify = { ...base, camera: { ...base.camera, motion: "spotify" as const } };

  // 缺省 + 非 spotify：其余 8 集走这条，必须完全关掉手绘。
  assert.deepEqual(resolveStyle(base), { hand: false, rough: 0 });
  // 缺省 + spotify：旧行为，靠相机反推。
  assert.deepEqual(resolveStyle(spotify), { hand: true, rough: roughScale });
  // 07-03 的写法：普通相机 + 显式开手绘。换相机不再改风格，这是本次移植的重点。
  assert.deepEqual(resolveStyle({ ...base, style: { hand: true } }), { hand: true, rough: roughScale });
  // 显式关可以压过 spotify；显式幅度可以压过默认。
  assert.deepEqual(resolveStyle({ ...spotify, style: { hand: false } }), { hand: false, rough: 0 });
  assert.deepEqual(resolveStyle({ ...spotify, style: { hand: true, rough: 0 } }), { hand: true, rough: 0 });
  assert.deepEqual(resolveStyle({ ...base, style: { rough: 1.5 } }), { hand: false, rough: 1.5 });
});
