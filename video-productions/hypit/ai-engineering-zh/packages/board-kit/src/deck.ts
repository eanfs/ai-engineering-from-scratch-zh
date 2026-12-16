import type { Theme } from "./theme.ts";
import { defaultTheme, roughScale } from "./theme.ts";

export type Beat = number;
export type Pos = { x: number; y: number };
export type Cell = { color: string; fill: string; glyph?: string };

export type DrawContext = {
  text(id: string, value: string, x: number, y: number, size?: number, color?: string, beat?: Beat, width?: number): void;
  stroke(id: string, d: string, beat?: Beat, color?: string, strokeWidth?: number, fill?: string, delay?: number): void;
  line(x: number, y: number, a: number, b: number, beat?: Beat, color?: string): void;
  arrow(x: number, y: number, a: number, b: number, beat?: Beat, color?: string): void;
  box(x: number, y: number, w: number, h: number, beat?: Beat, color?: string, fill?: string): void;
  person(x: number, y: number, beat?: Beat, color?: string): void;
  matrix(x: number, y: number, rows: number, cols: number, beat?: Beat, cell?: (i: number, j: number) => Cell, gap?: { x: number; y: number }): void;
  highlight(x: number, y: number, w: number, h: number, beat?: Beat): void;
  stamp(d: string, beat?: Beat, color?: string): void;
  cart(x: number, y: number, w: number, h: number, dx: number, dy: number, beat?: Beat, color?: string): void;
};

export type Scene = { id: string; title: string; pos: Pos; lines: string[]; draw: (d: DrawContext) => void };

export type CameraConfig = {
  fps: number;
  panel: { width: number; height: number };
  fit: { width: number; height: number };
  local: { z: number[]; nudgeX: number; nudgeY: number };
  move: { minSeconds: number; maxSeconds: number; baseSeconds: number; distanceDivisor: number; lead: number; wideFactor: number };
  opening: { cx: number; cy: number; z: number };
  overview: { cx: number; cy: number; z: number };
  /**
   * 回顾段取景。`wideFloor` 是回顾转场拉背深度的下限，缺省 0.3——所有既有集都不写这个字段，
   * 所以 `?? 0.3` 逐字节复现今天的行为；只有明确不想要那一下大幅拉背的集才抬高它。
   */
  recap: { firstReview: number[]; secondReview: number[]; tailFrames: number; wideFloor?: number };
  motion?: "board" | "spotify";
};

export type Deck = {
  id: string;
  title: string;
  subtitle: string;
  chapter?: string;
  world: { width: number; height: number };
  theme: Theme;
  camera: CameraConfig;
  /**
   * 手绘观感。**显式写死可以脱离相机独立控制**——不写则跟随相机预设
   * （用 `spotifyCamera` 的集默认开），这样换相机会无声改掉画面风格。
   * 07-03 就是显式开的。
   */
  style?: { hand?: boolean; rough?: number; pace?: number };
  /** 可选：用图片替换 CSS 笔（data URI 或 URL），配合 style.penTip 定位笔尖。 */
  penImage?: string;
  /** 图片笔的显示尺寸与笔尖在图片内的偏移（px）。不写则用 250×500 / (31,10)。 */
  penBox?: { w: number; h: number; nibX: number; nibY: number };
  scenes: Scene[];
};

/** 记录图元被绘制时的顺序与 beat，用于校验和动画排期。 */
export function collectBeats(scene: Scene): number[] {
  const beats: number[] = [];
  const rec = (beat: Beat) => { beats.push(beat); };
  scene.draw({
    text: (_id, _v, _x, _y, _s, _c, beat = 0) => rec(beat),
    stroke: (_id, _d, beat = 0) => rec(beat),
    line: (_x, _y, _a, _b, beat = 0) => rec(beat),
    arrow: (_x, _y, _a, _b, beat = 0) => rec(beat),
    box: (_x, _y, _w, _h, beat = 0) => rec(beat),
    person: (_x, _y, beat = 0) => rec(beat),
    matrix: (_x, _y, _r, _c, beat = 0) => rec(beat),
    highlight: (_x, _y, _w, _h, beat = 0) => rec(beat),
    stamp: (_d, beat = 0) => rec(beat),
    cart: (_x, _y, _w, _h, _dx, _dy, beat = 0) => rec(beat),
  } as DrawContext);
  return beats;
}

export function assertDeck(deck: Deck): void {
  const at = (message: string) => new Error(`${deck.id}: ${message}`);
  if (!deck.id) throw new Error("deck.id is required");
  if (!deck.scenes.length) throw at("at least one scene is required");
  if (!deck.title.trim()) throw at("title is required");
  const sceneCount = deck.scenes.length;
  const expectedLines = deck.scenes[0]?.lines.length ?? 0;
  const seen = new Set<string>();
  for (const scene of deck.scenes) {
    if (!scene.id) throw at("scene id is required");
    if (seen.has(scene.id)) throw at(`duplicate scene id ${scene.id}`);
    seen.add(scene.id);
    if (!scene.title.trim()) throw at(`${scene.id}: title is required`);
    if (scene.lines.length !== expectedLines) throw at(`all scenes must all declare the same number of lines (${scene.id})`);
    if (scene.lines.length < 2) throw at(`${scene.id}: at least two lines are required`);
    if (scene.lines.some(line => !line.trim())) throw at(`${scene.id}: lines must not be empty`);
    if (!Number.isFinite(scene.pos.x) || !Number.isFinite(scene.pos.y)) throw at(`${scene.id}: pos must be finite`);
    const beats = collectBeats(scene);
    for (const beat of beats) {
      if (!Number.isInteger(beat) || beat < 0 || beat >= scene.lines.length)
        throw at(`${scene.id}: beat ${beat} is outside 0..${scene.lines.length - 1}`);
    }
    for (let beat = 0; beat < scene.lines.length; beat++) {
      if (!beats.includes(beat)) throw at(`${scene.id}: beat ${beat} has no primitives`);
    }
  }
  const z = deck.camera.local.z;
  if (z.length !== sceneCount) throw at(`camera.local.z must list exactly ${sceneCount} entries, got ${z.length}`);
  if (z.some(value => !Number.isFinite(value) || value <= 0)) throw at("camera.local.z entries must be positive finite numbers");
  if (!(deck.camera.fps > 0)) throw at("camera.fps must be positive");
}

/** 场景 id 与各场景的 beat 上界。激活模块与测试共用，避免两处各写一份。 */
export function describeDeck(deck: Deck): { sceneIds: string[]; beatLimits: Record<string, number>; sceneCount: number } {
  return {
    sceneIds: deck.scenes.map(scene => scene.id),
    beatLimits: Object.fromEntries(deck.scenes.map(scene => [scene.id, scene.lines.length])),
    sceneCount: deck.scenes.length,
  };
}

/**
 * 手绘观感的最终取值。deck 显式声明优先，否则回落到相机预设。
 * 抽成纯函数是为了让"换相机会不会改风格"这件事可被测试固定住——
 * render.ts 与 preview-canvas.mjs 必须都走这里，否则预览与成片会不一致。
 */
export function resolveStyle(deck: Deck): { hand: boolean; rough: number } {
  const hand = deck.style?.hand ?? deck.camera.motion === "spotify";
  return { hand, rough: deck.style?.rough ?? (hand ? roughScale : 0) };
}

export { defaultTheme };
