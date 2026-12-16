import type { CameraConfig, Pos } from "./deck.ts";

export type Pose = { cx: number; cy: number; z: number };
export type Move = { start: number; end: number; from: Pose; to: Pose; wide: number };
export type CameraPlan = { opening: Pose; moves: Move[] };

const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** 五次缓动：起止速度与加速度同时归零。 */
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

export function fitRegion(positions: Pos[], indices: number[], pad: number, cfg: CameraConfig): Pose {
  const ps = indices.map(i => positions[i]);
  const l = Math.min(...ps.map(p => p.x)) - pad;
  const r = Math.max(...ps.map(p => p.x + cfg.panel.width)) + pad;
  const t = Math.min(...ps.map(p => p.y)) - pad;
  const b = Math.max(...ps.map(p => p.y + cfg.panel.height)) + pad;
  return { cx: (l + r) / 2, cy: (t + b) / 2, z: Math.min(cfg.fit.width / (r - l), cfg.fit.height / (b - t)) };
}

export function localPose(positions: Pos[], index: number, cfg: CameraConfig): Pose {
  // 夹到合法范围：回顾段会请求最后一个场景的前一个机位，单场景探针会请求 -1。
  const i = Math.max(0, Math.min(index, positions.length - 1));
  const p = positions[i], prev = positions[Math.max(0, i - 1)];
  return {
    cx: p.x + cfg.panel.width / 2 + Math.sign(prev.x - p.x) * cfg.local.nudgeX,
    cy: p.y + cfg.panel.height / 2 + Math.sign(prev.y - p.y) * cfg.local.nudgeY,
    z: cfg.local.z[i],
  };
}

export function planCamera(input: { starts: number[]; eventFrames: number[][]; end: number; positions: Pos[]; cfg: CameraConfig }): CameraPlan {
  const { starts, eventFrames, end, positions, cfg } = input;
  const moves: Move[] = [];
  const add = (start: number, stop: number, from: Pose, to: Pose, wide: number) => {
    const a = Math.max(0, Math.round(start), moves.at(-1)?.end ?? 0);
    const b = Math.min(end, Math.round(stop));
    if (b <= a) return;
    moves.push({ start: a, end: b, from: moves.at(-1)?.to ?? from, to, wide });
  };
  const last = positions.length - 1;
  const opening = starts[0] > 0 ? cfg.opening : localPose(positions, 0, cfg);

  if (starts[0] > 0) {
    const titleExit = cfg.motion === "spotify" ? 1.3 : 2.5;
    add(Math.max(0, starts[0] - Math.round(cfg.fps * titleExit)), starts[0], opening, localPose(positions, 0, cfg), cfg.move.wideFactor);
  }
  for (let i = 1; i < last; i++) {
    const from = localPose(positions, i - 1, cfg), to = localPose(positions, i, cfg);
    const distance = Math.hypot(to.cx - from.cx, to.cy - from.cy);
    const duration = Math.round(cfg.fps * Math.min(cfg.move.maxSeconds, cfg.move.baseSeconds + distance / cfg.move.distanceDivisor));
    const start = starts[i] - Math.round(duration * cfg.move.lead);
    add(start, start + duration, from, to, Math.max(fitRegion(positions, [i - 1, i], 65, cfg).z, Math.min(from.z, to.z) * cfg.move.wideFactor));
  }

  if (last === 0) return { opening, moves };

  const firstReview = fitRegion(positions, cfg.recap.firstReview, 100, cfg);
  const secondReview = fitRegion(positions, cfg.recap.secondReview, 100, cfg);
  const recapFrames = eventFrames[last];
  // 缺省 0.3，与历史行为逐字节一致；集可以显式抬高，避免回顾转场把画面拉成看不清的地图。
  const wideFloor = cfg.recap.wideFloor ?? 0.3;
  add(starts[last] - 55, starts[last] + 55, localPose(positions, Math.max(0, last - 1), cfg), firstReview, Math.min(firstReview.z, wideFloor));
  add(recapFrames[1] - 40, recapFrames[1] + 55, firstReview, secondReview, Math.min(firstReview.z, secondReview.z));
  add(recapFrames[2] - 24, recapFrames[2] + 65, secondReview, localPose(positions, last, cfg), Math.min(secondReview.z, wideFloor));
  const finalStart = Math.max(recapFrames[2] + 95, end - cfg.recap.tailFrames);
  add(finalStart, end - 48, localPose(positions, last, cfg), cfg.overview, cfg.overview.z);

  return { opening, moves };
}

export function cameraAt(plan: CameraPlan, frame: number): Pose {
  let pose = plan.opening;
  for (const m of plan.moves) {
    if (frame < m.start) break;
    if (frame >= m.end) { pose = m.to; continue; }
    const u = clamp((frame - m.start) / (m.end - m.start)), t = smoother(u);
    // 倍率在对数空间插值，避免缩放速度跳变；wide 制造中途拉远。
    const baseline = Math.exp(Math.log(m.from.z) * (1 - t) + Math.log(m.to.z) * t);
    const midpoint = Math.sqrt(m.from.z * m.to.z);
    const dip = Math.max(0, Math.log(midpoint / m.wide));
    pose = {
      cx: m.from.cx + (m.to.cx - m.from.cx) * t,
      cy: m.from.cy + (m.to.cy - m.from.cy) * t,
      z: baseline * Math.exp(-dip * Math.sin(Math.PI * t) ** 2),
    };
    break;
  }
  return pose;
}
