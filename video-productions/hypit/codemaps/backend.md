# 构建与渲染引擎层

> 最后更新：2026-10-14 · 扫描：`packages/board-kit/src` 603 行 + `tools/` 1067 行 + 语音 provider + 部署脚本
> **层映射说明**：本仓没有 HTTP 后端。"backend" 指**离线构建/渲染引擎与工具链**——把源文件编译成 MP4 的那一半。

## 组成

| 部分 | 位置 | 行数 | 职责 |
|---|---|---|---|
| 渲染引擎 | `ai-engineering-zh/packages/board-kit/src` | 603 | 场景 → SVG/DOM → 视频轨 |
| 工具链 | `ai-engineering-zh/tools` | 1067 | 脚手架、配音、验收、打包、预览 |
| 语音 provider | `ai-engineering-zh/packages/doubao-speech` | 93 | 豆包 TTS 端点适配 |
| 语音 provider（参考工程） | `self-attention-whiteboard/packages/{doubao,cosy,qwen}-speech` | 230 | 三种 TTS 后端 |
| TTS 服务部署 | `self-attention-whiteboard/deployment/*` | ~500 | 内网自建推理服务（Python） |

## `board-kit` 模块图

```mermaid
graph TD
  IDX["index.ts<br/>公开面"] --> DE["deck-entry.ts"]
  DE --> DK["deck.ts<br/>类型 + 契约"]
  DE --> LY["layout.ts<br/>布局与相机预设"]
  DE --> CP["components.ts<br/>可复用绘图组件"]
  DK --> TH["theme.ts<br/>调色板与字号"]
  LY --> DK
  DK --> CG["camera.ts<br/>机位规划与插值"]
  TH --> PR["primitives.ts<br/>DrawContext → SVG"]
  DK --> PR
  CG --> RD["render.ts<br/>组装 Hyperframes 程序"]
  PR --> RD
  RD --> PK["package.ts<br/>Hypit 模块清单"]
  DK --> PK
```

依赖方向单向：`theme/camera/primitives → render → package`。无环。

### 各模块职责

| 文件 | 导出 | 说明 |
|---|---|---|
| `deck.ts` | `Deck` `Scene` `DrawContext` `CameraConfig` `Beat` `Pos` `Cell` · `assertDeck` `collectBeats` `describeDeck` | 核心类型与**唯一契约校验入口**。`assertDeck` 是构建前的事实闸门 |
| `theme.ts` | `Theme` `defaultTheme` `sizes` | 6 色板 + 5 档字号，无逻辑 |
| `layout.ts` | `PANEL` `layout` `defaultCamera` `spotifyCamera` | 蛇形世界布局（每行 3 个，下一行反向）+ 两套相机预设 |
| `camera.ts` | `Pose` `Move` `CameraPlan` · `fitRegion` `localPose` `planCamera` `cameraAt` | 相机是**纯函数**：先规划全部运动区间，再按帧查询机位。倍率对数插值 + `wide` 中途拉远 |
| `primitives.ts` | `createBoardGraphics` `TextRecord` `PanelGraphics` `BoardGraphics` | `DrawContext` 11 个图元 → SVG path 字符串 + 文本记录；场景 id 自动加前缀 |
| `components.ts` | `titleCard` `mechanismPanel` `codeBlock` `resultCallout` `summaryStrip` | 5 个跨集复用绘图组件，全部是 `DrawContext` → `void` |
| `render.ts` | `renderBoard` `Event` `BoardOptions` | 组装 `browserProgram`：面板 `<section>` + `<svg>` + 标签 `<div>` + 字幕文本 |
| `package.ts` | `createBoardPackage` | 生成 Hypit `ModuleManifest`（3 个 producer：`empty`/`append`/`render`）+ `decodeSurface` 解析 `<board:Scene>` |
| `index.ts` / `deck-entry.ts` | — | 重导出面。`index.ts` 是给 activation 的，`deck-entry.ts` 是给 `deck.ts` 的（较轻，不含 Hypit 依赖） |

### 两个 producer 契约

`package.ts` 向 Hypit 声明三个 producer，事件流经它们推进：

| Producer | 输入 | 输出 | 校验 |
|---|---|---|---|
| `empty` | — | `events: []` | — |
| `append` | `events` + `event` + `at: instant` + `timeline` | `events` 追加一项 | id 唯一；到达时间**必须按帧递增** |
| `render` | `events` + `options` + `timeline` + `canvas` + `window` + `font` | `visualTrack` | 转调 `renderBoard`，内部先 `assertDeck` |

## 相机系统（引擎里最复杂的一块）

```mermaid
graph LR
  P["场景世界坐标<br/>layout(count)"] --> FP["planCamera<br/>一次性规划 Move[]"]
  CFG["CameraConfig<br/>local/move/opening/overview/recap"] --> FP
  FP --> PLAN["CameraPlan<br/>opening + moves[]"]
  PLAN --> CA["cameraAt(plan, frame)<br/>逐帧查询 Pose"]
  CA --> OUT["cx, cy, z"]
```

- 缓动用五次 `smoother`（起止速度与加速度同时归零）。
- 倍率在**对数空间**插值，避免缩放速度跳变。
- `wideFactor` 制造中途拉远（Spotify 预设设到 0.94，几乎不拉远）。
- 回顾段：`recap.firstReview` / `secondReview` 下标按实际场景数裁剪，单场景探针也不会越界。

两套预设的行为差异：

| | `defaultCamera` | `spotifyCamera` |
|---|---|---|
| `motion` | `undefined` | `"spotify"` |
| 转场时长 | 3.3–4.6 s | 1.5–2.2 s |
| 标题退出 | 2.5 s | 1.3 s |
| 局部倍率 | 首场 0.82，其余 0.76 | 恒 0.78 |
| 手绘模式（`hand`） | `deck.style.hand` ?? `camera.motion === 'spotify'` | 是（07-03 显式声明） |
| 手绘抖动幅度（`rough`） | `deck.style.rough` ?? `hand ? roughScale : 0` | 3.4 |

解析规则只在 `deck.ts` 的 `resolveStyle(deck)` 一处；`render.ts` 与 `tools/preview-canvas.mjs` 都调它。
`hand` 缺省跟随相机预设只是为兼容早期集——**新集应显式写 `style:{hand:true}`**，否则换相机会无声改掉画面风格。
`roughScale`（3.4）定义在 `theme.ts`，是唯一的调幅入口。

手绘模式做两件事：

1. `box` 走 `wobbleBox`（正弦哈希抖动的控制点），其余图元是精确矢量。
2. `rough > 0` 时给**每个场景**挂一个 `feTurbulence` + `feDisplacementMap` 滤镜
   （`<defs>` 作为 strokes 的第一项，`stroke`/`highlight`/`stamp`/`cart` 四条路径都带 `filter="url(#<sceneId>-rough)"`），
   把整场景的描边一起推歪。种子由场景 id 推导，所以每场抖动不同但每次构建完全一致。

**只作用于 SVG 图形；文字是 HTML 标签，不进滤镜**（否则字会被推糊）。`rough: 0` 或非 `hand` 时输出与加滤镜之前逐字节一致——
`primitives.test.ts` 有专门断言守着这条，因为其余 8 集已交付、不能被顺带改动；`deck.test.ts` 固定了 `resolveStyle` 的四种组合。

## 工具链

| 脚本 | 行数 | 输入 → 输出 |
|---|---|---|
| `tools/prepare-silent.mjs` | 79 | `lesson.json` + `deck.ts` → `package.json` `src/activation.ts` `authors/silent.svml` `authors/look.svs` `runs/{silent,probe}.svrun` `timing-silent.json` `assets/subtitles-silent.srt` `evidence/camera-silent.json` |
| `tools/dub.py` | 199 | 同上 → `timing-dubbed.json` `assets/narration-dubbed.wav` `authors/dubbed.svml` `runs/dubbed.svrun` `assets/subtitles-dubbed.srt`。`--backend volc\|cosy`，两后端只差一个 TTS 类 |
| `tools/volc_tts.py` | 348 | 豆包语音四传输（`apikey`/`v1`/`raw`/`openai`）+ `probe` 自检 |
| `tools/cosy_tts.py` | 132 | 内网 CosyVoice 3（`POST /v1/audio/speech`，Bearer，返回 WAV）+ `--probe`/`--dry-run` 自检 |
| `tools/validate-delivery.py` | 52 | `output/*.mp4` → ffprobe 规格断言 + 逐场抽帧 + `evidence/media-validation.json`；`silent-v1\|silent-v2\|dubbed` 三版，dubbed 额外核对旁白母带时长 |
| `tools/package-batch.py` | 36 | 各集 `evidence/*.json` → `batches/NN/{index.html,manifest.json}` |
| `tools/preview-canvas.mjs` | 221 | `deck.ts` + `timing-silent.json` → `evidence/canvas-preview/{preview.html,scene-NN.svg,world.svg}`，与 `render.ts` 同版式 |

`prepare-silent.mjs` 是**唯一脚手架生成器**：`dub.py` 的 docstring 明确声明其时间常量对齐前者。
两者都写 `episodes/<slug>/package.json` 与根 `package.json` 的 `file:` 依赖 ——
**README 明确警告：生成器依次运行，勿并发改写根 `package.json`。**

## 语音 provider 契约

`packages/doubao-speech/src/activation.js` 用 `endpoint-kit` + `generation` + `model-kit` 声明：

- 能力：`seed-tts-2.0`，结果类型 `audio`，端口 `text`(1) + `speaker`(1)。
- 发音人白名单：`/^zh_(female|male)_[a-z0-9]+_uranus_bigtts$/` —— 只接受文档化的中文 2.0 preset。
- 单请求长度 1–1000 字符（`provider.js` 的 `support()` 强制）。
- 密钥**不是明文**：经 `runtimeConfigCredentialRef` 从 Keychain 取，`activation.js` 在缺 credential 或 pool 时抛错。
- `provider.js` 的 `parseResponse` 是**流式 JSON 拼接器**：逐行解析，校验 base64 字符集，20 MB 上限，必须见到 `code === 20000000` 才算完成。

## TTS 服务部署（参考工程）

`self-attention-whiteboard/deployment/` 存的是内网自建推理服务的部署记录，不是本仓运行的代码：

| 目录 | 模型 | 关键脚本 |
|---|---|---|
| `cosyvoice3/` | Fun-CosyVoice3-0.5B-2512 | `server.py` `patch_for_shared_gpu.py` `transcribe_paragraphs.py` |
| `fish-speech-s2/` | Fish Speech S2 | `serve.py` `multi_gpu.py` |
| `qwen3-tts/` | Qwen3-TTS | `server.py` |
| `migration-71/` | 迁移到 172.16.12.71 的版本 | `fish/shared_gpu.py` |

每目录带 `verification.json` / `model-manifest.json` / `README.md` 作为部署证据。
服务地址（`172.16.12.71:8097` / `172.16.12.182`）仅内网可用。

## 构建命令序列

```bash
node tools/prepare-silent.mjs 03-01
node_modules/.bin/hypit runtime use hypit.runtime.json
node_modules/.bin/hypit runtime up
node_modules/.bin/hypit check episodes/03-01/runs/silent.svrun
node_modules/.bin/hypit build episodes/03-01/runs/silent.svrun --follow
node_modules/.bin/hypit get <build-id> --output final.video --to episodes/03-01/output/03-01-silent-v2.mp4
python3 tools/validate-delivery.py 03-01 silent-v2
```

渲染后端在 `hypit.runtime.json` 声明：`provider-hyperframes-local`（2 workers / 容量 6 / 并发 3 / Chrome Headless Shell 152.0.7977.30）+ `provider-media-local`。
参考工程另有 `hypit.doubao.runtime.json` / `hypit.online.runtime.json` / `hypit.local-only.runtime.json` 三套端点组合。

## 测试

`packages/board-kit/test/` 5 个文件 / 415 行 / 37 个 `node:test` 用例，覆盖：

| 文件 | 用例数 | 覆盖 |
|---|---|---|
| `camera.test.ts` | 6 | 区间递增、端点连续、倍率为正 |
| `components.test.ts` | 6 | 每个组件产出的图元与 beat 传递 |
| `deck.test.ts` | 9 | `assertDeck` 各类拒绝分支、`resolveStyle` 四种组合 |
| `layout.test.ts` | 8 | 蛇形布局、6/9/12 场景自适应、下标夹取 |
| `primitives.test.ts` | 8 | 图元 → path、id 前缀隔离、`order` 全局递增、非手绘模式不含滤镜 |

运行：`npm test`（`node --test packages/board-kit/test/*.test.ts`）。
另有 `deployment/qwen3-tts/test_server.py` 5 个 Python 用例；`deployment/fish-speech-s2/test_service.py` 与 `migration-71/fish/test_service.py` 是脚本式服务自检，无 `test_*` 函数。
**注意：测试只覆盖共享引擎，不覆盖 9 个 `deck.ts` 图形代码**——那些由 `assertDeck` 在构建时兜底。
