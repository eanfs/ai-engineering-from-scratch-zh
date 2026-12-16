import { strict as assert } from "node:assert";
import { test } from "node:test";
import { cameraAt, fitRegion, localPose, planCamera } from "../src/camera.ts";
import type { CameraConfig, Pos } from "../src/deck.ts";

const cfg: CameraConfig = {
  fps: 24,
  panel: { width: 1280, height: 620 },
  fit: { width: 1180, height: 585 },
  local: { z: [0.82, 0.76, 0.76], nudgeX: 75, nudgeY: 25 },
  move: { minSeconds: 3.3, maxSeconds: 4.6, baseSeconds: 3.3, distanceDivisor: 2400, lead: 0.56, wideFactor: 0.72 },
  opening: { cx: 1490, cy: -195, z: 1.05 },
  overview: { cx: 1450, cy: 1440, z: 0.178 },
  recap: { firstReview: [0, 1], secondReview: [1, 2], tailFrames: 180 },
};

const positions: Pos[] = [{ x: 0, y: 0 }, { x: 1320, y: 120 }, { x: 2600, y: 0 }];
const starts = [120, 900, 1700];
const eventFrames = starts.map(s => [s, s + 100, s + 200]);
const end = 3000;

test("fitRegion 把给定区域装进画面，倍率随区域变大而变小", () => {
  const one = fitRegion(positions, [0], 80, cfg);
  const two = fitRegion(positions, [0, 1], 0, cfg);
  assert.ok(one.z > two.z);
  assert.ok(Number.isFinite(one.cx) && Number.isFinite(one.cy));
});

test("localPose 以面板中心为基准，并按前后场景方向做偏移", () => {
  const p = localPose(positions, 1, cfg);
  assert.equal(p.z, 0.76);
  assert.equal(p.cx, 1320 + 640 + Math.sign(positions[0].x - positions[1].x) * 75);
  assert.equal(p.cy, 120 + 310 + Math.sign(positions[0].y - positions[1].y) * 25);
});

test("planCamera 的运动区间严格递增且不重叠", () => {
  const plan = planCamera({ starts, eventFrames, end, positions, cfg });
  assert.ok(plan.moves.length >= positions.length);
  for (let i = 0; i < plan.moves.length; i++) {
    const m = plan.moves[i];
    assert.ok(m.end > m.start, `move ${i} 需要 end > start`);
    if (i) assert.ok(m.start >= plan.moves[i - 1].end, `move ${i} 与前一个重叠`);
  }
});

test("cameraAt 在运动端点两侧连续，且全片有限", () => {
  const plan = planCamera({ starts, eventFrames, end, positions, cfg });
  for (const m of plan.moves) {
    for (const edge of [m.start, m.end]) {
      const a = cameraAt(plan, edge - 1e-5), b = cameraAt(plan, edge + 1e-5);
      assert.ok(Math.hypot(a.cx - b.cx, a.cy - b.cy) < 0.01, `位置在 ${edge} 断点`);
      assert.ok(Math.abs(a.z - b.z) < 1e-5, `倍率在 ${edge} 断点`);
    }
  }
  for (let f = 0; f < end; f++) {
    const p = cameraAt(plan, f);
    assert.ok(Number.isFinite(p.cx) && Number.isFinite(p.cy) && p.z > 0);
  }
});

test("倍率始终为正且带开场时首段从 opening 出发", () => {
  const plan = planCamera({ starts, eventFrames, end, positions, cfg });
  assert.deepEqual(plan.moves[0].from, cfg.opening);
  assert.equal(plan.opening, cfg.opening);
});

test("无开场时首段从第一个局部机位出发", () => {
  const plan = planCamera({ starts: [0, 900, 1700], eventFrames, end, positions, cfg });
  assert.deepEqual(plan.opening, localPose(positions, 0, cfg));
});
