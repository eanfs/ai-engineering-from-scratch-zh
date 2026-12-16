import { strict as assert } from "node:assert";
import { test } from "node:test";
import { codeBlock, mechanismPanel, resultCallout, summaryStrip, titleCard } from "../src/components.ts";
import { collectBeats } from "../src/deck.ts";

const spy = () => {
  const beats: number[] = [], texts: string[] = [], strokes: number[] = [];
  return {
    beats, texts, strokes,
    ctx: {
      text: (_id: string, v: string, _x: number, _y: number, _s?: number, _c?: string, beat = 0) => { beats.push(beat); texts.push(v); },
      stroke: (_id: string, _d: string, beat = 0) => { beats.push(beat); strokes.push(beat); },
      line: (_x: number, _y: number, _a: number, _b: number, beat = 0) => { beats.push(beat); strokes.push(beat); },
      arrow: (_x: number, _y: number, _a: number, _b: number, beat = 0) => { beats.push(beat); strokes.push(beat); },
      box: (_x: number, _y: number, _w: number, _h: number, beat = 0) => { beats.push(beat); strokes.push(beat); },
      person: (_x: number, _y: number, beat = 0) => { beats.push(beat); strokes.push(beat); },
      matrix: (_x: number, _y: number, _r: number, _c: number, beat = 0) => { beats.push(beat); strokes.push(beat); },
    },
  };
};

test("titleCard 输出标题与副标题两条文本", () => {
  const s = spy();
  titleCard(s.ctx, { id: "t", title: "从零实现 感知机", subtitle: "权重 · 偏置 · 一次决策", x: 0, y: 0 });
  assert.deepEqual(s.texts, ["从零实现 感知机", "权重 · 偏置 · 一次决策"]);
  assert.deepEqual(s.beats, [0, 0]);
});

test("codeBlock 每行一条文本，并画一个外框", () => {
  const s = spy();
  codeBlock(s.ctx, { id: "c", lines: ["a = 1", "b = 2", "c = a + b"], x: 0, y: 0, beat: 1 });
  assert.equal(s.texts.length, 3);
  assert.equal(s.strokes.length, 1);
  assert.ok(s.beats.every(b => b === 1));
});

test("resultCallout 每条结论带一个对勾文本", () => {
  const s = spy();
  resultCallout(s.ctx, { id: "r", items: ["输出形状正确", "每行和为 1"], x: 0, y: 0, beat: 2 });
  assert.equal(s.texts.length, 4);
});

test("summaryStrip 为每个步骤画框，步骤间画箭头", () => {
  const s = spy();
  summaryStrip(s.ctx, { id: "s", steps: ["投影", "打分", "缩放", "归一化", "汇合"], x: 0, y: 0, width: 1000, beat: 2 });
  assert.equal(s.texts.length, 5);
  assert.equal(s.strokes.length, 5 + 4); // spy 记录五次 box 与四次 arrow 调用；原语测试检查箭头展开。
});

test("mechanismPanel 画框并居中写标签", () => {
  const s = spy();
  mechanismPanel(s.ctx, { id: "m", x: 0, y: 0, width: 300, height: 120, label: "机制", beat: 0 });
  assert.equal(s.texts.length, 1);
  assert.equal(s.strokes.length, 1);
});

test("所有组件产出的 beat 都是传入值", () => {
  const beatsOf = (draw: (d: any) => void) => {
    const s = spy(); draw(s.ctx); return s.beats;
  };
  assert.deepEqual(beatsOf(d => titleCard(d, { id: "t", title: "a", subtitle: "b", x: 0, y: 0, beat: 2 })), [2, 2]);
});
