# 画面表现层

> 最后更新：2026-10-14 · 扫描：9 个 `deck.ts`（共 487 行）+ 交付页 HTML
> **层映射说明**：本仓没有浏览器前端应用。"frontend" 指**观众看到的那一层**——`deck.ts` 手绘图形代码、图元系统、主题，以及交付页。

## 表现层的三段结构

```mermaid
graph TD
  SUB["画什么<br/>由 deck.ts 手写决定"] --> MID["怎么表达<br/>DrawContext 11 个图元"]
  MID --> LOW["渲染成什么<br/>SVG path + DOM 文本"]
  LOW --> TH["什么颜色字号<br/>theme.ts"]
  LOW --> CAM["什么时候可见<br/>beat 0..2 + 相机"]
```

**核心约束**：所有视觉都用**程序化 SVG path** 画出来，没有位图素材，没有外部图片。图元是唯一表现手段。

## `DrawContext` — 全部表现能力

`deck.ts` 里定义的 11 个图元，就是图形作者能用的全部词汇：

| 图元 | 签名要点 | 产出 |
|---|---|---|
| `text` | `(id, value, x, y, size, color, beat, width)` | 带 `{{id}}` 占位的 `<div class="label reveal">` |
| `stroke` | `(id, d, beat, color, strokeWidth, fill, delay)` | 原始 SVG path，带描画动画 |
| `line` | `(x, y, a, b, beat, color)` | 两点直线 |
| `arrow` | `(x, y, a, b, beat, color)` | 两段（杆 + 箭头） |
| `box` | `(x, y, w, h, beat, color, fill)` | 闭合路径（手绘模式下带抖动） |
| `person` | `(x, y, beat, color)` | 火柴人 |
| `matrix` | `(x, y, rows, cols, beat, cell, gap)` | `rows*cols` 个格子，`cell(i,j)` 回调着色 |
| `highlight` | `(x, y, w, h, beat)` | 荧光笔高亮块 |
| `stamp` | `(d, beat, color)` | 印章式叠加 |
| `cart` | `(x, y, w, h, dx, dy, beat, color)` | 坐标轴/笛卡尔图 |

三个横切规则：

1. **id 自动加场景前缀**（`primitives.ts` 的 `scoped()`）。两个场景都用 `title` 这种语义 id 也不会撞车。
2. **每个图元必须带 `beat`**，取值 `0..lines.length-1`。`assertDeck` 保证**每个 beat 至少有一个图元**——不允许"只讲话不画图"的 beat。
3. **顺序即 `order`**，全局递增，决定 DOM 层叠。

## 主题与排版

`theme.ts` 只有 10 行，是整个视觉系统的唯一调色板来源：

| 变量 | 值 | 用途 |
|---|---|---|
| `background` | `#fffefa` | 画布底色 |
| `ink` | `#252b28` | 主笔色 |
| `green` | `#74ab45` | 强调/正确 |
| `blue` | `#3788ae` | 代码/数据 |
| `purple` | `#9976b9` | 次级强调 |
| `red` | `#d66b60` | 警告/否定 |
| `paper` | `#fafcf7` | 面板填充 |

字号 `sizes`：`sceneTitle 38` / `body 30` / `caption 24` / `worldTitle 85` / `worldSubtitle 39`。
字体栈固定三层回退：`patrick-hand` → `zcool-kuaile` → `noto-sans-sc`。

**注意**：`deck.ts` 普遍**不用 `sizes`/`theme` 的具名常量**，而是直接写像素数与十六进制色值
（例如 `t(s.title,100,24,38)`）。`defaultTheme` 解构出 `ink/green/blue/purple/red` 后直接用；
`14-01` 等集甚至把五个颜色**重新硬编码一份**在文件顶部。调色板改动不会自动传导到已交付集。

## `deck.ts` 的两种写法

9 集分成两个风格，功能等价、无共享代码：

### 风格 A · 内联分场（8 集）

一个 `draw` 闭包内用 `if (i === N)` 分场，并在闭包里自建局部 DSL：

```ts
import {defaultTheme,layout,defaultCamera,codeBlock,resultCallout,summaryStrip,type Deck} from '.../deck-entry.ts';
import lesson from './lesson.json' with {type:'json'};
const positions = layout(12);
const {ink,green,blue,purple,red} = defaultTheme;
export const deck: Deck = {
  id:'03-01', chapter:'第 03 章 · 深度学习核心', title:'感知机', subtitle:'权重 · 偏置 · 一次决策',
  world:{width:4400,height:3400}, theme:defaultTheme, camera:defaultCamera(12,positions),
  scenes: lesson.map((s,i)=>({ ...s, pos:positions[i], draw(d){
    let n=0;
    const t  = (v,x,y,size=30,c=ink,b=0,w=1050)=>d.text(`${s.id}-t${n++}`,v,x,y,size,c,b,w);
    const path=(v,b=0,c=ink,sw=3,fill='none')=>d.stroke(`${s.id}-p${n++}`,v,b,c,sw,fill);
    const box=(v,x,y,w=220,b=0,c=ink)=>{d.box(x,y,w,82,b,c); t(v,x+18,y+20,30,c,b,w-25)};
    // …每集自己的 dot / axes / oval / head / hi / stamp / cart 快捷方法
    t(s.title,100,24,38); path('M100,74 Q220,67 370,74',0,green,8);
    if(i===0){ /* … */ }
    if(i===1){ /* … */ }
  }}))
};
export default deck;
```

局部 DSL 的名字与签名**每集自定**（`03-01` 用 `t/path/box/dot/axes`，`14-03` 用 `t/p/box/ar`），
id 由闭包内 `n++` 自增生成，再加 `s.id` 前缀保证唯一。

### 风格 B · `draws` 数组（仅 `07-03`）

把分场提升为顶层数组，并抽出一个语义化的 `pen()` 工厂：

```ts
const positions = layout(12);
const camera = spotifyCamera(12, positions);      // 唯一使用 Spotify 相机的一集
camera.recap = {firstReview:[1,2,3], secondReview:[3,4,5], tailFrames:180};

function pen(d: DrawContext) {                    // 语义化表现 DSL
  let n = 0; const id = () => 'g' + (n++);
  return {
    t:(v,x,y,size,color,beat,w=460)=>d.text(id(),v,x,y,size,color,beat,w),
    p:(path,beat,color=ink,sw=3,f='none')=>d.stroke(id(),path,beat,color,sw,f),
    box:…, ar:…, hi:…, stamp:…, cart:…,
    oval:(cx,cy,rx,ry,beat,color,sw,f)=>d.stroke(id(),ovalPath(cx,cy,rx,ry),beat,color,sw,f),
    head:…, title:(v)=>d.text(id(),v,72,16,40,ink,0,900), rule:…,
  };
}
const draws: ((d: DrawContext) => void)[] = [
  d => { const k = pen(d); k.title('一个头不够用'); k.rule(); /* … */ },
  // … 12 个闭包，每场一个
];

export const deck: Deck = { …, camera, scenes: lesson.map((s,i)=>({...s, pos:positions[i], draw:draws[i]})) };
```

风格 B 更易读（`k.title()` / `k.oval()` / `k.hi()` 有语义），代价是每场要显式 `pen(d)` 一次。
`07-03` 也是唯一显式覆写 `camera.recap` 的集。

## 场景 ↔ 讲稿绑定

`deck.ts` 的 `scenes[i]` 与 `lesson.json` 的 `[i]` 按**位置**绑定，`lines[i]` 对应 `beat i`。
`assertDeck` 强制 6 项：

| 检查 | 失败信息 |
|---|---|
| 场景 id 唯一且非空 | `duplicate scene id` |
| 同集内所有场景 `lines.length` 相等 | `all scenes must all declare the same number of lines` |
| 每场至少 2 句 | `at least two lines are required` |
| beat 在 `0..lines.length-1` 内且为整数 | `beat N is outside 0..M` |
| 每个 beat 至少一个图元 | `beat N has no primitives` |
| `camera.local.z` 长度 == 场景数且为正 | `must list exactly N entries` |

注意：`lines.length`（beat 数）由讲稿决定，`scenes[]` 长度由 `lesson.map` 自动跟随。
两者没有显式校验相等——**多写或少写一个 `if(i===N)` 分支不会报错，只会让某场缺图或某分支永不执行**。

## 已交付的 9 集

| 集号 | 主题 | 场景 | 事件 | deck.ts | 分场分支 | 相机 |
|---|---|---|---|---|---|---|
| 03-01 | 感知机 | 12 | 36 | 25 行 | 12 | default |
| 03-02 | 多层网络与前向传播 | 12 | 36 | 24 行 | 12 | default |
| 03-03 | 从零实现反向传播 | 12 | 36 | 24 行 | 12 | default |
| 07-01 | 为什么需要 Transformer | 12 | 36 | 25 行 | 12 | default |
| 07-02 | 从零实现 Self-Attention | 12 | 36 | 23 行 | 12 | default |
| 07-03 | 多头注意力 | 13 | 39 | **198 行** | 13（数组） | **spotify** |
| 14-01 | Agent 循环 | 9 | 27 | 78 行 | 9 | default |
| 14-02 | ReWOO 与 Plan-and-Execute | 9 | 27 | 69 行 | 9 | default |
| 14-03 | Reflexion：言语强化学习 | 9 | 27 | 21 行 | 9 | default |

场景规模两档：**T-L 12 场 / 36 事件**（03-xx、07-xx）与 **T-M 9 场 / 27 事件**（14-xx）。
硬约束是"每场三句"，讲稿与图形同时受此约束（`episode.json` 的 `narrationEvents` = 场景数 × 3）。

第三批（03-03 / 07-03 / 14-03）按用户要求做了两项强化：**每集第一场是钩子场**（用可核对的反差开场），
**片头副标题改写成钩子句**。07-03 额外启用 Spotify 式平移相机（1.5–2.2 s 转场、旧图留在边缘、关闭手绘抖动）。

所有 9 集共用同一世界尺寸 `world: {width: 4400, height: 3400}`，但**实际布局由 `layout(N)` 决定**，
`world` 字段本身不参与定位。

## 世界坐标与 `look.svs`

`layout(12)` 生成**蛇形大画布**：每行 3 个面板，`stepX = 1280+40`，`stepY = 620+220`，偶数行正向、奇数行反向。
所有场景同处一张连续画布，相机巡览——这是"白板"感的来源，也是 `render.ts` 画世界空间连线（`links`）的依据。

外观由 `authors/look.svs` 声明，全部集共用同一份（由 `prepare-silent.mjs` 从顶层 `authors/look.svs` 复制到各集）：

```svml
<?svml using="@hypit/svs@1"?>
<sheet version="1">film.main { background: #fffefa; }</sheet>
```

## 交付页

| 文件 | 作用 |
|---|---|
| `ai-engineering-zh/delivery.html` | 第一批（03-01 / 07-01 / 14-01）播放入口 |
| `ai-engineering-zh/batches/02/index.html` | 第二批播放入口，内联 CSS，`<video>` + MP4/SRT 下载链接 |
| `ai-engineering-zh/batches/03/` | 第三批（只有 PLAN.md + REVIEW.md，**未生成 index.html**） |

`batches/*/index.html` 由 `tools/package-batch.py` 生成，**不覆盖前批**：读各集 `evidence/media-validation.json`
与 `evidence/final-status.json`，断言 `state === 'complete'` 且 `decode === 'passed'` 后才写页面。
页面样式是内联最小 CSS（`#f5f4ec` 底 / `#243b30` 字），无框架、无脚本。
