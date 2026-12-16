# AGENTS.md · hypit-productions

本文档是贡献者和 AI agent 在本制作工程里工作的操作手册。修改剧本、图形或工具前必须阅读。

这是**视频制作工程**,不是应用。产物是成片与可复核的证据,不是 API。

## 定位

用 [Hypit](https://github.com/hypit-ai/hypit) 把课程讲稿编译成白板讲解片。两个子工程、无共享代码:

| 目录 | 角色 | 状态 |
|---|---|---|
| `ai-engineering-zh/` | 主工程,阶段 03/07/14 共 83 集 | 9 集已交付(3 批),74 集待制作 |
| `self-attention-whiteboard/` | 参考工程(阶段 07 第 02 课) | 已交付,模板与操作范本 |

## 仓库结构

```text
ai-engineering-zh/
  episodes/<slug>/         lesson.json(讲稿) deck.ts(图形) episode.json(元数据)
    src/activation.ts      Hypit 组件包入口
    authors/               *.svml(作者层) look.svs(外观)
    runs/                  *.svrun(构建目标)
    assets/                字幕、旁白
    evidence/              构建与验收证据(入库)
    output/                成片与 SRT(gitignore,可重建)
  packages/board-kit/      跨集共享渲染引擎(有测试)
  packages/doubao-speech/  豆包 TTS 端点适配
  tools/                   脚手架、配音、验收、打包脚本
  batches/NN/              分批交付页与验收记录
```

## 视频时长由内容决定

**时长是内容量的结果,不是固定配额。**

- 分档(**T-S 6 场 / T-M 9 场 / T-L 12 场**)给出的是**起始估算**,不是上限。
- **重要章节可以按字数增加时长**,保证核心内容进片。不得为了塞进固定时长而删掉核心内容。
- 已知默认值:6→165 / 9→225 / 12→330 秒,即每场约 27.5 秒。**这些是历史观测值,不是约束。**
- 新集或扩充章节按 `tools/prepare-silent.mjs` 的公式推算,而不是裁剪内容去匹配已有档位。
- 场景数或时长偏离分档表时,必须在 `episode.json` 的 `reason` 与该集 `SCRIPT.md` 写明理由。

### 时长公式(静音版)

```text
净时长 = 讲稿字数 ÷ 5 字/秒
总时长 = 开场 5s + 收尾 8s + 场间隔 0.65s ×(场景数−1) + 净时长
```

- 速率常数 **5 字/秒**取自 9 集已交付配音成片的实测语速(4.89–5.67,中位 5.05,语速 1.15)。所以静音版时间轴是配音版的忠实预览。
- 配音版的时长由**真实旁白**驱动,与上表无关;`dub.py` 逐句合成后按实测时长写时间轴。
- 时间轴里记录 `characters` 与 `charsPerSecond`,时长可以反推核对。

### 适用范围

本条规则**只适用于第 3 批(03-03 / 07-03 / 14-03)及之后规划制作的视频**。
第 1、2 批已交付,其 `timing-silent.json` / `silent.svml` / `camera-silent.json` 保持原状,
**不要用新公式重跑**——那样会让已成片的静音版与随附证据不一致。

## 制作契约

### 一场三句

`lesson.json` 每个场景**恰好 3 句**,`lines[i]` 对应 `beat i`。这是硬约束:

- `assertDeck` 校验同集内所有场景句数一致、每个 beat 至少有一个图元、`camera.local.z` 长度等于场景数。
- 不能出现"只讲话不画图"的 beat。
- `deck.ts` 的 `scenes[i]` 与 `lesson.json` 的 `[i]` 按**位置**绑定;`scenes[]` 长度由 `lesson.map` 自动跟随,但 beat 分支要手写。
  **多写或少写一个分场分支不会报错**——只会让某场缺图或某分支永不执行。

### 改剧本必须同步三处

改 `lesson.json` 时同时改:

1. `SCRIPT.md` — 本集强化点、真实证据、技术审校、逐场讲稿
2. `deck.ts` — 画面按场次下标绑定讲稿,必须同步重画
3. `episode.json` — `sceneCount`、`narrationEvents`(= 场景数 × 3)、`targetDurationSeconds`、`reason`、`hook`

然后重跑 `node tools/prepare-silent.mjs <slug>` 重建脚手架与时间轴。

### 证据与诚实边界

- 每个数字都要能回溯到 `evidence/course-run.txt` 或课文正文。**区分本机实跑值与引用的公开配置**,并在 `SCRIPT.md` 的技术审校里逐条标注。
- 未训练的随机权重**不能**用来宣称模型学到了语义。画面展示的矩阵若是随机初始化的前向结果,必须写明。
- 不提交考题泄露内容、机密题目或包过承诺。不伪造 provider API 集成。
- 图表只用 Mermaid、SVG 或站点注册的 `figure` 机制,不用 ASCII 冒充。

### 手绘观感

画面全部是程序化 SVG path,没有位图素材。手绘感靠两层,都在 `packages/board-kit/src/primitives.ts`:

| 层 | 取值 | 作用 |
|---|---|---|
| `hand` | `deck.style.hand`，缺省回落到 `camera.motion === 'spotify'` | 方框走 `wobbleBox` 抖动 |
| `rough` | `deck.style.rough`，缺省 `hand ? roughScale : 0`（`roughScale = 3.4`，定义在 `theme.ts`） | 每场景一个 `feTurbulence` + `feDisplacementMap` 滤镜，把整场描边推歪 |

**解析规则只写在 `deck.ts` 的 `resolveStyle(deck)` 一处。** `render.ts` 与 `tools/preview-canvas.mjs` 都必须调它——
两处各写一份的话，预览与成片会悄悄分叉。

**新集请显式写 `style: { hand: true }`**，不要靠相机预设反推。`hand` 缺省跟随 `camera.motion` 只是为兼容早期集；
依赖它意味着"换相机会无声改掉画面风格"。07-03 已是显式写法，`deck.test.ts` 的 `resolveStyle` 用例固定了四种组合。

两条硬约束:

- **滤镜只作用于 SVG 图形。文字是 HTML 标签，不能进滤镜**——否则字被推糊，可读性直接崩。
- **`rough = 0` 或非 `hand` 时必须与加滤镜之前逐字节一致。** 已交付的集不能被顺带改动；
  `primitives.test.ts` 有断言守这条，改 `primitives.ts` 后先跑 `npm test`。

滤镜种子由场景 id 推导，所以每场抖动不同、每次构建完全相同——**不要引入 `Math.random()`**，画面必须可复现。

调幅度只改 `theme.ts` 的 `roughScale` 一处。注意热力矩阵那类细密图形（07-03 的 6×6 格子，线宽 1.6px、格距 52px）是风险场景，
改大后要回头看格线有没有糊在一起。

### 字幕唯一性（交付硬门槛）

成片**已经把字幕烧进画面**（`render.ts` 的 `.captions`，每帧显示当前句）。同一句旁白在同一时刻只允许出现一份字幕，
否则就是双字幕。三处都不能引入第二层：

- **MP4 内嵌字幕轨**——不能有。
- **成片同目录的外挂字幕文件**——不能有。播放器（VLC / IINA / mpv）会按同名规则自动加载 `<video>.srt`；
  `07-03-silent-v1.srt` 与 `07-03-silent-v1.mp4` 基名完全相同，是最强的自动加载触发条件。
- **网页 `<track>`**——不能有。交付页只用 `<a download>` 链接字幕，不能挂 `<track>`。

因此 **SRT 一律写进 `assets/`，绝不写进 `output/`**：`assets/subtitles-silent.srt`（`prepare-silent.mjs`）、
`assets/subtitles-dubbed.srt`（`dub.py`）。既不同目录、也不同基名，双保险。

`tools/validate-delivery.py` 会断言这两条并在 `media-validation.json` 记录
`subtitleStreams` / `siblingSubtitles`。**改了成片或字幕的输出路径后，务必跑一次验收确认它没有回退。**

### 凭证

**本仓库不保存任何密钥。** 凭证只经 `hypit auth` 存入 macOS Keychain,项目文件里只留引用
(如 `hypit.runtime.json` 中的 `{"store":"platform","key":"cosyvoice.tts.dev182"}`)。
`tools/dub.py` / `tools/volc_tts.py` 走环境变量 `VOLC_TTS_TOKEN` / `VOLC_TTS_APPID`。
提交前确认没有新的明文密钥混入。

## 制作流程

```bash
npm ci
```

**静音版**

```bash
node tools/prepare-silent.mjs 03-01
node_modules/.bin/hypit runtime use hypit.runtime.json
node_modules/.bin/hypit runtime up
node_modules/.bin/hypit check episodes/03-01/runs/silent.svrun
node_modules/.bin/hypit build episodes/03-01/runs/silent.svrun --follow
node_modules/.bin/hypit get <build-id> --output final.video --to episodes/03-01/output/03-01-silent-v1.mp4
python3 tools/validate-delivery.py 03-01 silent-v1
```

**配音版**

```bash
# 在线豆包（默认后端）
VOLC_TTS_TOKEN=... python3 tools/dub.py 07-03 --speed 1.15

# 内网 CosyVoice 3（172.16.12.71:8097，需先起 systemd 单元 cosyvoice3）
COSY_TTS_TOKEN=... python3 tools/dub.py 07-03 --backend cosy

node_modules/.bin/hypit build episodes/07-03/runs/dubbed.svrun --follow
```

两个后端只差一个类（`tools/volc_tts.py` / `tools/cosy_tts.py`，接口同为 `synthesize(text, out_path)`）；
计时、WAV 组装、svml、SRT 全部共用。缓存按后端隔离在 `tools/tts-cache/<backend>-<voice>-s<speed>/`。

自建服务最常见的失败是**根本没起来**。`--backend cosy` 会先探 `/health`，
服务不在时直接给出诊断命令，不会让 39 句各自重试三轮。`python3 tools/cosy_tts.py --probe` 可单独探活。

**凭证**：71 的 Bearer token 在服务器 `/home/project/cosyvoice3/api-token`（0600）。
钥匙串里 `cosyvoice.tts.dev182` 存的是 **182 的** token——迁移记录写明「71 新生成的凭证，182 旧凭证不适用」，别混用。

**打包交付**

```bash
python3 tools/package-batch.py 04 03-03 07-03 14-03
```

### 流程红线

- **生成器依次运行,勿并发。** `prepare-silent.mjs` 会写根 `package.json`,并发会互相覆盖。
- 图形组件有改动时重启 Studio,避免旧模块缓存。
- **配音版验收**：`python3 tools/validate-delivery.py <slug> dubbed` 读 `timing-dubbed.json`，
  并额外断言旁白母带（`assets/narration-dubbed.wav`）时长与时间轴一致——两者不同源就会声画整体错位。
- `output/`(成片、SRT)、`.hypit/`、全部音视频文件与 `tools/tts-cache/` 按 `.gitignore` 排除,可重建;分享或迁移时需另行携带。
- `evidence/` **不被忽略**——构建与验收证据是交付物的一部分,必须入库。
- 不直接 push `main`;所有更改走 PR。

## 本地验证

按改动范围执行,至少包含前两项:

```bash
cd ai-engineering-zh && npm test          # board-kit 35 个用例
node tools/prepare-silent.mjs <slug>      # 含 assertDeck 与相机连续性检查,会抛错即失败
python3 tools/validate-delivery.py <slug> silent-v1
node tools/package-batch.py <NN> <slugs...>
```

**画面改动必须逐场目视校验。** `assertDeck` 只保证"每个 beat 有图元",不保证不重叠、不越界、不换行成孤字。
可用 `createBoardGraphics({theme,font,hand}).drawScene(scene)` 单独导出每场的 SVG + 标签再核对。
常见缺陷:文字 `width` 给窄导致换行孤字;同一 y 上两组文字横向撞车;图元超出 1280×620 面板。

## 已知边界

- `*.mp4` 可由讲稿 + 画面 + 配音重建,不入库;跨机器复用时需单独交接 `.hypit/` Result 存储。
- 语音服务(`172.16.12.71:8097` CosyVoice 3、`172.16.12.182` Whisper small)仅授权内网可用。
- `references/` 存有第三方版权参考片,只通过链接引用,不随仓库分发。
