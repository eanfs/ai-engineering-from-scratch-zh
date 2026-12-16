# 数据模型与契约

> 最后更新：2026-10-14 · 扫描：482 个文件（77 源文件 / 405 数据与资源文件）
> **层映射说明**：本仓没有数据库。"data" 指**沿流水线流动的文件契约**——每一环的输出是下一环的输入，且各有隐式不变量。

## 数据流全景

```mermaid
graph LR
  L["lesson.json<br/>讲稿"] --> D["deck.ts<br/>图形"]
  D --> PJ["package.json<br/>+ activation.ts"]
  D --> T["timing-*.json<br/>时间轴"]
  T --> SVML["authors/*.svml<br/>+ runs/*.svrun"]
  PJ --> SVML
  SVML --> OUT["output/*.mp4<br/>+ assets/*.srt"]
  OUT --> MV["evidence/media-validation.json"]
  MV --> DM["delivery-manifest.json<br/>batches/NN/manifest.json"]
```

## 1. 源头契约（手写，进版本库）

### `episodes/<slug>/lesson.json`

讲稿。**图形与时间的唯一源头**：场景数决定 `layout(N)`，每场句数决定 beat 数。

```json
[ { "id": "s01", "title": "一个头不够用",
    "lines": ["单个注意力头只产出一个注意力矩阵，它只能突出一种关系。", "...", "..."] } ]
```

| 字段 | 约束 | 谁依赖它 |
|---|---|---|
| `id` | 集内唯一，形如 `sNN` | 事件 id 前缀 `sNN-B`、场景 DOM data 属性 |
| `title` | 非空 | `deck.ts` 画在场景左上角 |
| `lines` | **恰好 3 句**，全场景一致，非空 | beat 数、`assertDeck`、事件生成 |

无 `description` / `duration` 字段——讲稿只管文字。

### `episodes/<slug>/deck.ts`

图形代码。既是**源文件**也是**模块**——`prepare-silent.mjs` 用动态 `import()` 加载它取 `deck.title`，
`src/activation.ts` 静态导入它。约束见 [frontend.md](frontend.md)。

### `episodes/<slug>/episode.json`

制作元数据（**不参与构建**，给人看与给打包脚本用）：

| 字段 | 例 | 说明 |
|---|---|---|
| `slug` `phase` `lesson` `title` `chapter` | `07-03` / `07-transformers-deep-dive` / … | 与课程仓库的对应关系 |
| `tier` | `T-L` | 场景规模档：T-L 12 场 / T-M 9 场 / T-S 6 场 |
| `reason` | — | 为什么需要这么多场景 |
| `sceneCount` `narrationEvents` | `12` / `36` | 冗余记录，`narrationEvents = sceneCount × 3` |
| `source` `code` | `phases/…/docs/zh.md` | **上游课程仓库路径** |
| `sourceCommit` | `8f29083d…` | 讲稿所依据的课程提交，可追溯性关键 |
| `targetDurationSeconds` | `330` | 静音版目标时长；配音版被真实语音覆盖 |
| `audio` `previewMode` | `true` / `"dubbed"` | 本集走哪条流水线 |
| `hook` | — | 第三批的开场钩子说明 |

`sourceCommit` 是**唯一的上游锚点**——课程正文改了，靠它判断讲稿是否过期。

### `authors/look.svs`

共享外观表，9 集内容完全相同，由 `prepare-silent.mjs` 从 `ai-engineering-zh/authors/look.svs` 复制。
唯一内容：`film.main { background: #fffefa; }`。

## 2. 时间轴契约（生成，进版本库）

两份同 schema 的文件，`mode` 字段区分来源：

| 文件 | `mode` | `provisional` | `duration` | 来源 |
|---|---|---|---|---|
| `timing-silent.json` | `silent-v1` | `true` | `5 + 8 + 0.65×(场景数−1) + 字数÷5` 取整 | 讲稿**字数**推算 |
| `timing-dubbed.json` | `dubbed-volc-v1`（豆包）/ `dubbed-cosy-v1`（自建 CosyVoice 3） | （无） | 真实语音决定（如 307.083 s） | 逐句 TTS **实测**时长 |

```json
{ "slug":"07-03", "mode":"silent-v1", "fps":24, "duration":303,
  "openingSeconds":5, "tailSeconds":8,
  "characters":1412, "charsPerSecond":5,
  "timingBasis":"按讲稿 1412 字在 5 字/秒下推定时长；尚未生成音频，非ASR对齐。",
  "scenes":[ { "id":"s01", "title":"…", "lines":[…], "start":5.0, "end":…,
               "events":[ {"id":"s01-0","scene":0,"beat":0,"text":"…","start":5.0,"end":…} ] } ],
  "events":[ … ] }
```

配音版多 `voice`（`zh_female_cancan_mars_bigtts`）与 `speed`（`1.15`），无 `characters` / `charsPerSecond`。

| 不变量 | 值 |
|---|---|
| `fps` | 恒 24 |
| `openingSeconds` / `tailSeconds` | 恒 5 / 8 |
| 场间隔 | 0.65 s（`prepare-silent.mjs` 与 `dub.py` 各写一份常量，必须一致） |
| 静音版速率常数 | **5 字/秒**，取自已交付配音成片实测语速（4.89–5.67，中位 5.05） |
| 静音版时长**不再**由场景数配额决定 | 只适用于第 3 批及以后；第 1、2 批保留 165/225/330 的历史值 |
| `scenes[i].events[j].beat` | `= j`，即第 j 句对应 beat j |
| `events` 是 `scenes[].events` 的扁平副本 | 冗余但**两处都会被读**：`prepare-silent.mjs` 写 svml 用扁平版 |
| `start/end` 单位 | 秒（写进 SVML 时乘 fps 取整为帧） |

`provisional: true` 是**给下游的警告**：这份时间轴未经 ASR 对齐，接入配音后必须重算。
时长规则见 `AGENTS.md` 的「视频时长由内容决定」。

## 3. 作者层契约（生成，进版本库）

### `authors/silent.svml` · `authors/dubbed.svml`

Hypit 编译器的输入。固定的 `<import>` 头 + 声明式图形：

```svml
<?svml using="@hypit/markup@1"?>
<svml>
<import as="time"     from="@hypit/timeline-author@1"/>
<import as="spatial"  from="@hypit/spatial@1"/>
<import as="fonts"    from="@hypit/fonts-open@1"/>
<import as="media"    from="@hypit/media@1"/>        <!-- 仅配音版 -->
<import as="pipeline" from="@hypit/media-pipeline@1"/><!-- 仅配音版 -->
<import as="audio"    from="@hypit/audio-track@1"/>  <!-- 仅配音版 -->
<import as="film"     from="@hypit/film@1"/>
<import as="render"   from="@hypit/render-hyperframes@1"/>
<import as="board"    from="@production/ep-07-03@1"/>
<import as="look"     source="./look.svs"/>
<time:Clock id="clock" frame-rate="24"/>
<time:Timeline id="program" clock={clock} end="6479f"/>
<spatial:Canvas id="canvas" width="1280" height="720"/>
<fonts:Stack id="font" family="patrick-hand" weight="400" style="normal"><fonts:Fallback …/></fonts:Stack>
<board:Scene id="whiteboard" timeline={program.timeline} canvas={canvas} font={font} title="多头注意力" during="program">
  <board:Event id="s01-0" scene="s01" beat="0" at="120f" text="…"/>
  <!-- 场景数 × 3 条，共 36 条 -->
</board:Scene>
<film:Film id="main" …><film:Track source={whiteboard.track}/></film:Film>
<render:Video id="final" composition={main.composition} timeline={program.timeline}/>
</svml>
```

| 元素 | 契约 |
|---|---|
| `board:Event.scene` | **字符串**场景 id（`s01`），不是下标 |
| `board:Event.beat` | 字符串数字，必须落在 `assertDeck` 允许的范围内 |
| `board:Event.at` | 帧（`120f`），由秒 × 24 取整 |
| `board:Event.text` | XML 转义 `& < > "`（`prepare-silent.mjs` 与 `dub.py` 各写一份 `xml()`，实现相同） |
| `time:Timeline.end` | 配音版 6479f、静音版 7920f 等——由实际 `duration` 决定 |
| 配音版额外块 | `<media:Audio src="../assets/narration-dubbed.wav"/>` → `<pipeline:Normalize span-authority="audio"/>` → `<audio:Track>` |
| 静音版额外目标 | `<render:Video id="probe" start-frame="0" end-frame-exclusive="360"/>`（15 秒探测片） |

**静音版与配音版是两个独立文件**，不是参数化的同一份。改动 svml 结构需同时改 `prepare-silent.mjs` 与 `dub.py`。

### `runs/*.svrun`

极薄的一行包装，三个变体（`silent` / `dubbed` / `probe`）：

```svml
<?svml using="@hypit/run-markup@1"?>
<svrun version="1"><author source="../authors/dubbed.svml"/><target output="final.video"/></svrun>
```

`hypit build` 读它，产出 build id（`bld_20261013T101749917Z_FE7792A168`），
再用 `hypit get <build-id> --output final.video --to output/<slug>-dubbed.mp4` 取回文件。
**`output/` 不入库**（父级 `.gitignore`），所以 build id 是重建成片的唯一线索。

## 4. 产物与证据

### `evidence/camera-silent.json`

`prepare-silent.mjs` 用 `planCamera` 预演的机位规划，用于验证相机连续性（"prepare-silent 报 camera continuous"）。

### `evidence/media-validation.json`

`validate-delivery.py` 产出，是**成片规格的唯一机器证据**：

```json
{ "video":"episodes/07-02/output/07-02-silent-v1.mp4", "durationSeconds":330.0,
  "width":1280, "height":720, "fps":"24/1", "frames":7920, "codec":"h264",
  "decode":"passed", "sampleTimes":[2.5, …], "audioStreams":…, "narration":…, "timing":…, "bytes":… }
```

断言项：`(width, height, r_frame_rate) === (1280, 720, '24/1')`；`|duration − timing.duration| < 0.1`。

### `evidence/final-status.json`

Hypit CLI 状态转储，`format: "hypit.cli-status@1"`：

| 路径 | 含义 |
|---|---|
| `build.id` | build id |
| `build.result.state` | 必须 `"complete"` |
| `build.result.outputCount` | 产物个数 |

`package-batch.py` 会**断言** `state === 'complete'`；不通过就不写交付页。

### `evidence/build-plan.json`

`format` + `ok` + 请求统计（`targetCount` / `requestCount` / `unresolvedRequestCount` / `unsupportedRequestCount` / `providers` / `preflight`）。
`unsupportedRequestCount` 与 `unresolvedRequestCount` 非零意味着构建有悬空依赖。

### 其他同类证据

`full-build.json` · `chapter-build.json` · `probe-build*.json` · `check-output.json` · `content-check.json` ·
`source-check.json` · `title-probe.json` · `storyboard-v1.json` · `camera-silent.json` · `final-frames/*.png` ·
`final-contact-sheet.jpg` · `real-code-output.txt` · `course-run.txt`。

注意：**9 集的证据完整度不一致**。`03-01`/`07-02` 有完整套件，`07-03` 有 `camera-silent.json` + `course-run.txt` +
`canvas-preview/` + `final-frames/` + `media-validation.json`，`14-03` 只有 `camera-silent.json` + `course-run.txt`。
缺 `final-status.json` 的集**不能**被 `package-batch.py` 打包。

## 5. 交付层

### `delivery-manifest.json`（第一批）/ `batches/NN/manifest.json`

`media-validation.json` 的副本 + 三个附加字段：

| 附加字段 | 来源 |
|---|---|
| `slug` `buildId` | `episode.json` / `final-status.json` |
| `sha256` | 成片文件哈希 |
| `openingTitleSeconds` | 片头标题时长（第一批为 5） |

顶层还有 `audioGenerationCostCny`（第一、二批为 `0`）与 `date`。

### `evidence/dubbed-validation.json` · `dubbed-validation-b3.json`

跨集配音验收数组：`[{slug, duration, expected, audio, decode, pass, mb}]`。
`duration` 与 `expected` 必须精确一致（第三批误差 < 0.05 s）。

### `batches/NN/index.html`

内联 CSS 的静态播放入口，由 `package-batch.py` 生成，硬编码 `<video poster>` 与 MP4/SRT 下载链接。
**生成即冻结**——不会随源文件变化而更新。第三批没有此文件。

## 6. 配置与凭证

### `hypit.runtime.json`（主工程）

```json
{ "format":"hypit.runtime-local@1", "dataRoot":".hypit/runtimes/local",
  "credentials":{ "platform":{ "use":"@hypit/credential-store-platform" } },
  "endpoints":{ "media.local":{…}, "hyperframes.local":{… "browserVersion":"152.0.7977.30" } } }
```

参考工程另有四份变体，用**文件名**区分端点组合：`hypit.runtime.json`（豆包）·
`hypit.doubao.runtime.json` · `hypit.local-only.runtime.json`（无凭证）· `hypit.online.runtime.json`（Hypit Hub）。

### 凭证契约

**仓库内不存在任何明文密钥。** 配置里只留引用：

| 引用形式 | 例 |
|---|---|
| `{"store":"platform","key":"cosyvoice.tts.dev182"}` | 键名 |
| `{"store":"platform","key":"volcengine.doubao.default"}` | 键名 |
| `runtimeConfigCredentialRef(config.apiKey, 'Doubao apiKey')` | 代码侧解析 |

实际值在 macOS Keychain。`tools/dub.py` / `tools/volc_tts.py` 走另一条路：环境变量 `VOLC_TTS_TOKEN` /
`VOLC_TTS_APPID`，以及 `--style` 选择传输（`apikey` 默认 / `v1` / `raw` / `openai`）。
TTS 片段缓存在 `tools/tts-cache/<voice>-s<speed>/`，**已 gitignore**（体积大且可重建）。

## 7. 不入库的产物

`.gitignore` 排除，需要时按操作手册重建：`.hypit/`（Build 结果，参考工程实测 1.4 G）·
`node_modules/` · `output/`（成片 MP4）· 全部音频视频（`*.wav` `*.mp4` `*.aiff` …）·
`references/`（第三方版权参考片）· `tools/tts-cache/`。

**证据目录的反差**：`evidence/` **不被忽略**，所以 JSON 与抽帧 PNG 全部入库——证据是交付物的一部分。
而 `07-03/output/07-03-dubbed.mp4` 与 `07-03/assets/narration-dubbed.wav` 虽存在于工作区，
仍被 `.gitignore` 第 6 行 `**/output/` 与第 13 行 `**/*.wav` 命中，不会入库（可由讲稿 + 配音重建）。
入库的是 `assets/*.srt` 与 `authors/dubbed.svml`。
