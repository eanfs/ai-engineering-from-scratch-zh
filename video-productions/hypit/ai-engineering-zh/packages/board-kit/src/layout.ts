import type { CameraConfig, Pos } from "./deck.ts";

export const PANEL = { width: 1280, height: 620 };

/** 蛇形布局：每行 3 个场景，下一行反向，形成可连续巡览的一张大画布。 */
export function layout(count: number): Pos[] {
  const stepX = PANEL.width + 40, stepY = PANEL.height + 220, cols = 3;
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / cols), col = i % cols;
    const c = row % 2 === 0 ? col : cols - 1 - col;
    return { x: c * stepX, y: row * stepY };
  });
}

export function defaultCamera(count: number, positions: Pos[], panel = PANEL): CameraConfig {
  const l = Math.min(...positions.map(p => p.x));
  const r = Math.max(...positions.map(p => p.x)) + panel.width;
  const t = Math.min(...positions.map(p => p.y));
  const b = Math.max(...positions.map(p => p.y)) + panel.height;
  // 回顾段的下标按实际场景数裁剪：T-L(12)/T-M(9)/T-S(6) 以及探针单集都不能越界。
  const at = (indices: number[]) => {
    const kept = indices.filter(i => i < count);
    return kept.length ? kept : Array.from({ length: count }, (_, i) => i);
  };
  return {
    fps: 24,
    panel,
    fit: { width: 1180, height: 585 },
    local: { z: positions.map((_, i) => (i === 0 ? 0.82 : 0.76)), nudgeX: 75, nudgeY: 25 },
    move: { minSeconds: 3.3, maxSeconds: 4.6, baseSeconds: 3.3, distanceDivisor: 2400, lead: 0.56, wideFactor: 0.72 },
    opening: { cx: l + panel.width * 0.55, cy: t - 195, z: 1.05 },
    overview: { cx: (l + r) / 2, cy: (t + b) / 2, z: Math.min(1180 / (r - l), 585 / (b - t)) },
    recap: { firstReview: at([1, 2, 3, 4]), secondReview: at([4, 5, 6, 7, 8]), tailFrames: 180 },
  };
}

/** Spotify 式转场：1.5–2.2 秒平移，几乎不中途拉远，局部机位露出上一块的边缘。 */
export function spotifyCamera(count: number, positions: Pos[], panel = PANEL): CameraConfig {
  const base = defaultCamera(count, positions, panel);
  const origin = positions[0] ?? { x: 0, y: 0 };
  return {
    ...base,
    motion: "spotify",
    local: { z: positions.map(() => 0.78), nudgeX: 55, nudgeY: 12 },
    move: { minSeconds: 1.5, maxSeconds: 2.2, baseSeconds: 1.6, distanceDivisor: 2800, lead: 0.65, wideFactor: 0.94 },
    opening: { cx: origin.x + 520, cy: origin.y - 90, z: 0.95 },
  };
}
