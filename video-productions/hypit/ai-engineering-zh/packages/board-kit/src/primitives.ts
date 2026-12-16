import type { Beat, Cell, DrawContext, Pos, Scene } from "./deck.ts";
import type { Theme } from "./theme.ts";
import { roughScale, sizes } from "./theme.ts";

export type TextRecord = {
  id: string; kind: "text"; parent: string; order: number; text: string;
  fonts: unknown; style: { name: string; value: string }[];
};
export type PanelGraphics = { id: string; pos: Pos; strokes: string[]; labels: string[]; beats: number[] };
export type BoardGraphics = { drawScene(scene: Scene): PanelGraphics; texts: TextRecord[] };

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * 手绘抖动。默认跟随 `hand`：开了手绘方框的集（目前只有用 spotifyCamera 的 07-03）也拿到手抖描边，
 * 其余集 `rough = 0`，输出与以前逐字节一致。
 *
 * 做法是给每个场景挂一个 feTurbulence + feDisplacementMap 滤镜，整体把描边推歪——比逐条路径重写控制点简单，
 * 且不需要解析 M/L/Q/C/a 各种指令。种子由场景 id 推导，所以每个场景的抖动不同但每次构建完全相同。
 * 只作用于 SVG 图形；文字是 HTML 标签，不受影响（否则字会被推糊）。
 */
function roughDefs(id: string, scale: number, seed: string): string {
  const s = [...seed].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 991, 7);
  return `<defs><filter id="${id}" x="-4%" y="-4%" width="108%" height="108%">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves="3" seed="${s}" result="n"/>` +
    `<feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>` +
    `</filter></defs>`;
}

export function createBoardGraphics(input: { theme: Theme; font: { faces: unknown }; hand?: boolean; rough?: number }): BoardGraphics {
  const { theme, font, hand = false, rough = hand ? roughScale : 0 } = input;
  const texts: TextRecord[] = [];
  let order = 0;

  const drawScene = (scene: Scene): PanelGraphics => {
    const strokes: string[] = [], labels: string[] = [], beats: number[] = [];
    let serial = 0;
    // 调用序号：动画队列按它排序，让绘制顺序 == deck 里的书写顺序（先写字再画圈）。
    let callSeq = 0;
    // 局部 id 只需场景内唯一；对外一律加场景前缀，否则两个场景用同一个语义 id
    // （例如都叫 title）会生成重复的 DOM id 与重复的 {{占位}}。
    const local = (prefix: string) => `${prefix}${serial++}`;
    const scoped = (id: string) => `${scene.id}-${id}`;
    const roughId = scoped("rough");
    // 滤镜只定义一次，四条直接 push 的图元（stroke/highlight/stamp/cart）共用同一个引用。
    const roughAttr = rough > 0 ? ` filter="url(#${roughId})"` : "";
    if (rough > 0) strokes.push(roughDefs(roughId, rough, scene.id));

    const ctx: DrawContext = {
      text(id, value, x, y, size = sizes.body, color = theme.ink, beat = 0, width = 1000) {
        beats.push(beat);
        const full = scoped(id);
        texts.push({
          id: full, kind: "text", parent: "board", order: order++, text: value, fonts: font.faces,
          style: [{ name: "font-size", value: `${size}px` }, { name: "line-height", value: "1.3" }, { name: "color", value: color }],
        });
        labels.push(`<div class="label reveal" data-beat="${beat}" data-seq="${callSeq++}" style="left:${x}px;top:${y}px;width:${width}px">{{${full}}}</div>`);
      },
      stroke(id, d, beat = 0, color = theme.ink, strokeWidth = 3, fill = "none", delay = 0) {
        beats.push(beat);
        strokes.push(`<path class="draw" id="${scoped(id)}" data-beat="${beat}" data-seq="${callSeq++}" data-delay="${delay}" d="${d}" stroke="${color}" stroke-width="${strokeWidth}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${roughAttr}/>`);
      },
      line(x, y, a, b, beat = 0, color = theme.ink) {
        ctx.stroke(local("l"), `M${x},${y} Q${(x + a) / 2 + 2},${(y + b) / 2 - 2} ${a},${b}`, beat, color);
      },
      arrow(x, y, a, b, beat = 0, color = theme.ink) {
        ctx.line(x, y, a, b, beat, color);
        const ang = Math.atan2(b - y, a - x);
        ctx.stroke(local("h"), `M${a - 15 * Math.cos(ang - 0.4)},${b - 15 * Math.sin(ang - 0.4)} L${a},${b} L${a - 15 * Math.cos(ang + 0.4)},${b - 15 * Math.sin(ang + 0.4)}`, beat, color);
      },
      box(x, y, w, h, beat = 0, color = theme.ink, fill = "none") {
        const d = hand ? wobbleBox(x, y, w, h) : `M${x + 2},${y + 2} L${x + w - 3},${y} L${x + w},${y + h - 2} L${x},${y + h} Z`;
        ctx.stroke(local("b"), d, beat, color, 3, fill);
      },
      person(x, y, beat = 0, color = theme.ink) {
        ctx.stroke(local("p"), `M${x + 16},${y} C${x + 16},${y + 20} ${x - 17},${y + 21} ${x - 16},${y} C${x - 15},${y - 20} ${x + 15},${y - 19} ${x + 16},${y} M${x},${y + 18} L${x},${y + 60} M${x - 25},${y + 35} L${x},${y + 25} L${x + 27},${y + 38} M${x},${y + 60} L${x - 20},${y + 85} M${x},${y + 60} L${x + 22},${y + 85}`, beat, color);
      },
      matrix(x, y, rows, cols, beat = 0, cell: (i: number, j: number) => Cell = () => ({ color: theme.green, fill: "none" }), gap = { x: 69, y: 58 }) {
        const cw = gap.x - 4, ch = gap.y - 4;
        for (let i = 0; i < rows; i++) {
          for (let j = 0; j < cols; j++) {
            const { color, fill, glyph } = cell(i, j);
            ctx.stroke(local(`m${i}-${j}-`), `M${x + j * gap.x + 2},${y + i * gap.y + 2} L${x + j * gap.x + cw - 3},${y + i * gap.y} L${x + j * gap.x + cw},${y + i * gap.y + ch - 2} L${x + j * gap.x},${y + i * gap.y + ch} Z`, beat, color, 3, fill);
            if (glyph) ctx.text(`m${i}-${j}-g`, glyph, x + j * gap.x + 20, y + i * gap.y + 4, 30, color, beat, 45);
          }
        }
      },
      highlight(x, y, w, h, beat = 0) {
        beats.push(beat);
        const r = 16;
        const path = `M${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} L${x},${y + r} Q${x},${y} ${x + r},${y}`;
        strokes.push(`<path class="draw highlight" id="${scoped(local("hi"))}" data-beat="${beat}" data-seq="${callSeq++}" data-delay="0" d="${path}" stroke="${theme.green}" stroke-width="14" fill="rgba(116,171,69,0.22)" stroke-linecap="round" stroke-linejoin="round"${roughAttr}/>`);
      },
      stamp(d, beat = 0, color = theme.red) {
        beats.push(beat);
        strokes.push(`<path class="stamp" id="${scoped(local("st"))}" data-beat="${beat}" data-seq="${callSeq++}" d="${d}" stroke="${color}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"${roughAttr}/>`);
      },
      cart(x, y, w, h, dx, dy, beat = 0, color = theme.green) {
        beats.push(beat);
        const r = 10;
        const path = `M${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} L${x + r},${y + h} Q${x},${y + h} ${x},${y + h - r} L${x},${y + r} Q${x},${y} ${x + r},${y} Z`;
        strokes.push(`<path class="travel" id="${scoped(local("cart"))}" data-beat="${beat}" data-seq="${callSeq++}" data-x="${x}" data-y="${y}" data-w="${w}" data-h="${h}" data-dx="${dx}" data-dy="${dy}" data-dur="32" d="${path}" stroke="${color}" stroke-width="3" fill="rgba(116,171,69,0.28)" stroke-linecap="round"${roughAttr}/>`);
      },
    };

    scene.draw(ctx);
    return { id: scene.id, pos: scene.pos, strokes, labels, beats };
  };

  return { drawScene, texts };
}

export { esc };

function wobbleBox(x: number, y: number, w: number, h: number): string {
  const j = (seed: number) => {
    const v = Math.sin(seed * 12.9898) * 43758.5453;
    return (v - Math.floor(v) - 0.5) * 7;
  };
  const a = [x + 2 + j(x + 1), y + 2 + j(y + 2)];
  const b = [x + w - 3 + j(x + 4), y + j(y + 5)];
  const c = [x + w + j(x + 7), y + h - 2 + j(y + 8)];
  const d = [x + j(x + 10), y + h + j(y + 11)];
  return `M${a[0]},${a[1]} Q${x + w * 0.45},${y + j(x + 3)} ${b[0]},${b[1]} Q${x + w + j(y + 6)},${y + h * 0.45} ${c[0]},${c[1]} Q${x + w * 0.5},${y + h + j(x + 9)} ${d[0]},${d[1]} Q${x + j(y + 12)},${y + h * 0.4} ${a[0]},${a[1]} Z`;
}
