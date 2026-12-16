import { strict as assert } from "node:assert";
import { test } from "node:test";
import { PANEL, defaultCamera, layout, spotifyCamera } from "../src/layout.ts";
import { localPose, planCamera } from "../src/camera.ts";


test("layout 为每个场景给出互不重复的世界坐标", () => {
  const positions = layout(12);
  assert.equal(positions.length, 12);
  assert.equal(new Set(positions.map(p => `${p.x},${p.y}`)).size, 12);
});

test("layout 每行 3 个，第二行反向（蛇形）", () => {
  const p = layout(12);
  assert.equal(p[0].y, p[1].y);
  assert.equal(p[1].y, p[2].y);
  assert.equal(p[3].y > p[0].y, true);
  assert.equal(p[2].x, p[3].x);
  assert.ok(p[3].x > p[4].x && p[4].x > p[5].x, "第二行应从右向左");
});

test("layout 的行间距大于面板高度，避免相邻行图形重叠", () => {
  const p = layout(6);
  assert.ok(p[3].y - p[0].y >= PANEL.height + 100);
});

test("defaultCamera 的 local.z 长度等于场景数，首场景倍率更大", () => {
  const positions = layout(6);
  const cfg = defaultCamera(6, positions);
  assert.equal(cfg.local.z.length, 6);
  assert.ok(cfg.local.z[0] > cfg.local.z[1]);
  assert.ok(cfg.overview.z > 0 && cfg.overview.z < 0.4);
});

test("defaultCamera 对 6 / 9 / 12 场景都自适应，帧率与面板恒定", () => {
  for (const count of [6, 9, 12]) {
    const cfg = defaultCamera(count, layout(count));
    assert.equal(cfg.local.z.length, count);
    assert.equal(cfg.fps, 24);
    assert.deepEqual(cfg.panel, PANEL);
    assert.ok(Number.isFinite(cfg.opening.cx) && Number.isFinite(cfg.overview.cy));
  }
});

test("defaultCamera 的 recap 下标不越界，单场景探针也能取到合法下标", () => {
  for (const count of [1, 6, 9, 12]) {
    const cfg = defaultCamera(count, layout(count));
    for (const index of [...cfg.recap.firstReview, ...cfg.recap.secondReview]) {
      assert.ok(index >= 0 && index < count, `${count} 场景时下标 ${index} 越界`);
    }
    assert.ok(cfg.recap.firstReview.length > 0);
    assert.ok(cfg.recap.secondReview.length > 0);
  }
});

test("localPose 把越界下标夹回合法范围，不返回 undefined", () => {
  const positions = layout(3);
  const cfg = defaultCamera(3, positions);
  for (const index of [-1, 3, 99]) {
    const pose = localPose(positions, index, cfg);
    assert.ok(Number.isFinite(pose.cx) && Number.isFinite(pose.cy) && pose.z > 0);
  }
});

test("spotifyCamera 相邻转场为 1.5–2.2 秒，标题退出约 1.3 秒", () => {
  const positions = layout(12);
  const cfg = spotifyCamera(12, positions);
  assert.equal(cfg.motion, "spotify");
  assert.equal(cfg.local.z.length, 12);
  assert.ok(cfg.local.z.every(z => z === 0.78));
  const starts = positions.map((_, i) => 120 + i * 500);
  const eventFrames = starts.map(s => [s, s + 80, s + 160]);
  const plan = planCamera({ starts, eventFrames, end: 8000, positions, cfg });
  const hops = plan.moves.slice(1, 11);
  assert.equal(hops.length, 10);
  for (const hop of hops) {
    const seconds = (hop.end - hop.start) / 24;
    assert.ok(seconds >= 1.45 && seconds <= 2.25, `转场 ${seconds.toFixed(2)}s 不在 Spotify 窗口`);
  }
  const title = plan.moves[0];
  const titleSeconds = (title.end - title.start) / 24;
  assert.ok(titleSeconds >= 1.2 && titleSeconds <= 1.4, `标题退出 ${titleSeconds.toFixed(2)}s`);
});
