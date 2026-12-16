# video-productions · 手绘笔记讲解视频

用 [dashi-animationstyle](../skills/dashi-animationstyle) skill 的「手绘笔记」风格，把 hypit 的课程讲稿做成手绘讲解视频。
本目录保存**可复现的代码**：通用工具、每集的画面代码、分镜数据。成片、配音、帧序列等构建产物不入库。

## 目录总览（统一视频目录）

`video-productions/` 是本仓库唯一的视频制作目录，所有技能产出的视频工程都在这里，不再按技能拆成顶层目录：

| 路径 | 技能 / 流水线 | 说明 |
|---|---|---|
| `hypit/` | Hypit 白板讲解 | 原 `hypit-productions` 子模块已并入此处；含 `ai-engineering-zh/` 系列工程与参考工程 `self-attention-whiteboard/` |
| `tools/`、`handdraw-jobs/`、`dashi-works/` | dashi-animationstyle / handdrawn-explainer-video | 手绘笔记与逐笔手绘任务 |
| `07-04_位置编码/` | huashu-motion | 机制动画 |
| `11-*`、`12-*`、`handoff/` | OpenMotion / HyperFrames | 四幕 HyperFrames 项目、交接记录与验证 |
| `output/`、`previews/` | — | 成片与预览产物（不入库） |

`hypit/` 内部保留自己的 `.gitignore`，成片、母带音频、`node_modules/`、`.hypit/` 等仍不入库。

## 已制作

| 集 | 主题 | 成片 | 场/句 | 字幕条 | 卡点 |
|---|---|---|---|---|---|
| 07-03 | 多头注意力 | 260.4 秒 / 21.8 MiB | 13 / 39 | 81 | 87 |
| 14-01 | ReAct 与 Agent 循环 | 241.0 秒 / 20.3 MiB | 9 / 27 | 81 | 60 |
| 14-03 | Reflexion | 173.0 秒 / 14.6 MiB | 9 / 27 | 55 | 37 |
| 14-02 | ReWOO 与规划执行 | 267.5 秒 / 22.5 MiB | 10 / 30 | 87 | 40 |
| 14-04 | Tree of Thoughts 与 LATS | 171.6 秒 / 14.4 MiB | 9 / 27 | 53 | 36 |
| 07-07 | GPT 因果语言建模 | 175.3 秒 / 14.7 MiB | 10 / 30 | 54 | 38 |
| 07-08 | T5 与 BART（编码器-解码器） | 173.4 秒 / 14.5 MiB | 10 / 30 | 58 | 39 |
| 07-07 | GPT 因果语言建模（逐笔手绘·女声） | 174.2 秒 / 27.3 MiB | 10 / 30 | 30 | — |
| 07-08 | T5 与 BART（逐笔手绘·女声） | 175.3 秒 / 27.6 MiB | 10 / 30 | 30 | — |
| 07-09 | Vision Transformer（逐笔手绘·女声） | 146.9 秒 / 22.6 MiB | 10 / 30 | 30 | — |
| 07-10 | 音频 Transformer 与 Whisper（逐笔手绘·女声） | 131.1 秒 / 21.3 MiB | 10 / 30 | 30 | — |
| 07-11 | Mixture of Experts（PIL 扁平信息图·女声） | 175.1 秒 / 24.5 MiB | 12 / 36 | 36 | — |
| 07-12 | KV Cache 与 Flash Attention（PIL 扁平信息图·女声） | 181.8 秒 / 25.7 MiB | 12 / 36 | 36 | — |
| 07-13 | Scaling Laws（PIL 扁平信息图·女声） | 177.4 秒 / 25.4 MiB | 12 / 36 | 36 | — |

14-02 沿用 hypit 已审阅的 9 场文案（27 句），**前面加一场封面**（3 句），共 10 场 30 句；
14-04 的**第 1 场是封面**（集号 + 主标题 + 三件套色块），随后 8 场讲 ToT 的 BFS 自评与 LATS 的 MCTS 四步。
07-07、07-08 按小红书数据（5 秒完播率低于同类）改成**钩子前置**：第 1 场直接抛问题、画面领先旁白（0.2–1.5 秒就开始写字），标题卡挪到第 2 场，末场固定提问 + 评论区引导。

逐笔手绘版用 `handdrawn-explainer-video` 流水线（画风 12 工业设计马克笔 + teacher-pen 手部 + 16:9 1080p），配音用 edge-tts 女声 `zh-CN-XiaoxiaoNeural`，配乐为动感电子；插画由 Grok imagine 生成，合成与字幕在本地完成；任务目录在 `handdraw-jobs/07-07-gpt-causal-v2/` 与 `handdraw-jobs/07-08-t5-bart-v2/`，`outputs/film.mp4` 与 `work/` 不入库。

成片（1920×1080、30 fps、H.264 + AAC）在本地 `output/dashi-*-handdrawn.mp4`，
已加入 `.gitignore` 不入库；按下面的步骤可以整片重建。

## 07-04 位置编码（huashu-motion · 机制动画）

07-04 用 [huashu-motion](../../.claude/skills/huashu-motion) 的 `mechanism` 语言单独做了一版：
暗底、亮线、同一个对象连续变形——正弦波 → 旋转 Q/K → 距离偏置，中文旁白按词打点。
它和 dashi 的手绘笔记并行，不共用 `tools/` 流水线。

| 集 | 主题 | 成片 | 时长 | 场景 | 旁白 | 产出 |
|---|---|---|---|---|---|---|
| 07-04 | 位置编码（Sinusoidal / RoPE / ALiBi） | `07-04_位置编码/out/07-04_位置编码-v8.mp4` | 68.2 秒 / 10.5 MiB | 17 | 21 句 / 153 词 | 1920×1080 · 30 fps |

```bash
cd video-productions/07-04_位置编码
OM="$HOME/.claude/skills/huashu-motion/bin/om"
$OM voice . --text script.txt --voice say:Tingting   # 旁白 + 词级 om-cues
$OM sound .                                          # 音乐 + 音效，混入旁白
$OM check .                                          # 0 errors 后再渲染
$OM render . --blur                                  # 成片写进 out/
```

`assets/voice.wav`、`assets/sound.wav`、`assets/voice.words.json`、`out/`、`index-*.png`
都是本地产物，已在 `.gitignore` 中排除；`om render` 会先重建声音。

## 逐笔手绘版（handdrawn-explainer-video · 任务目录）

`handdraw-jobs/<集>-<slug>/` 是 [handdrawn-explainer-video](../../../.hub/skills/handdrawn-explainer-video)
的任务目录：`job.json` 声明画布、手部、旁白与分页，`design.json` 是模型写的叙事与分镜，
`design/illustration-gen.py` 用 Pillow 本地画出全部插图（不调生图接口），
`style/`、`design/drawing-plan.json`、`design/drawing-review.json`、`design/art-direction.json`
是画风与可绘制性合同。

| 集 | 主题 | 成片 | 页 / 句 | 手部 | 产出 |
|---|---|---|---|---|---|
| 07-04 | 位置编码 | `handdraw-jobs/07-04-positional-encoding/outputs/film.mp4` | 11 / 83 | teacher-pen | 1280×720 · 24 fps |
| 14-04 | Tree of Thoughts 与 LATS | `handdraw-jobs/14-04-tot-lats/outputs/film.mp4` | 9 / 27 | teacher-pen | 1920×1080 · 30 fps |
| 07-05 | 完整的 Transformer | `handdraw-jobs/07-05-full-transformer/outputs/film.mp4` | 9 / 27 | teacher-pen | 1920×1080 · 30 fps |
| 07-06 | BERT 掩码语言建模 | `handdraw-jobs/07-06-bert-mlm/outputs/film.mp4` | 9 / 27 | teacher-pen | 1920×1080 · 30 fps |
| 07-07 | GPT 因果语言建模 | 交接中，见 `handoff/RUNBOOK.md` | 9 / 27 | teacher-pen | 1920×1080 · 30 fps |
| 07-08 | T5 与 BART | 交接中，见 `handoff/RUNBOOK.md` | 9 / 27 | teacher-pen | 1920×1080 · 30 fps |

四集共用 12 号「工业设计马克笔手绘」、#FFFDF7 暖白纸与 07-04 的科普轻电子配乐。
旁白用 edge-tts 整篇一次合成（`zh-CN-XiaoxiaoNeural`），句级时间戳取自 TTS 返回的
`SentenceBoundary`，逐句比对原稿后写入 `inputs/narration/alignment.json`。

07-07、07-08 尚未出片：插图与旁白母带已就绪，`design/art-direction.json` 与
`design/drawing-review.json` 两份审核记录未写，本地产线因此还不能 `build`。
这两集的画面改由 `handoff/` 里的交接单在 MiniMax Design 里重画，装配仍走本地脚本
（`handoff/handoff_assemble.py`），操作步骤见 `handoff/RUNBOOK.md`。

```bash
J="$PWD/video-productions/handdraw-jobs/07-05-full-transformer"
SKILL="$HOME/.hub/skills/handdrawn-explainer-video"
PY="$HOME/.cache/sweety-handdraw-video/venv/bin/python"   # design_env.sh 建出来的 venv

$PY "$SKILL/scripts/handdraw_video.py" doctor "$J"
$PY "$SKILL/scripts/handdraw_video.py" build "$J"
$PY "$SKILL/scripts/handdraw_video.py" render "$J" --preview --duration 14   # 先看代表段
$PY "$SKILL/scripts/handdraw_video.py" render "$J"                            # 约 12 分钟
$PY "$SKILL/scripts/handdraw_video.py" verify "$J"
# 实际看片、填写 review.json 后
$PY "$SKILL/scripts/handdraw_video.py" finalize "$J"
```

改插图只需改 `design/illustration-gen.py` 后重跑它，再按
`clean_image.py` → `drawing_contract.py`（重建 preflight）→ `art_direction.py bind-evidence`
→ `build` 的顺序刷新哈希；`review.json` 里的 `video_sha256` 必须与新成片一致。

## 目录

```
tools/                       通用工具（与具体集无关）
  prepare.sh                 讲稿 → TTS → 口播.wav（第一步）
  build.sh                   字幕 → 分镜 → 时间线 → index.html（第二步）
  parse_lesson.py            从 hypit episodes/<集>/lesson.json 生成 讲稿.md / scenes.json / 稿子.txt
  tts_par.py                 edge-tts 逐句合成（并发、断点续跑）
  assemble.py                拼接 口播.wav，并写下每句的精确起止 line_times.json
  mksub.py                   由精确句界生成 字幕.json / .srt（token 级均衡切条，不吞 ASCII 标点）
  mkstory.py                 分镜数据 → 分镜.json / .md，并校验每个卡点短语能在单条字幕里按 token 边界找到
  make_page.py               模板底座 + common.js + 场景代码 → index.html
  common.js                  手绘笔记场景公共底座（段落、页眉、网格、箭头、卡片等）
  render_all.sh              分段渲染（断点续跑）+ 拼接混音 → 成片_full.mp4
  compress.sh                两遍编码压到 25 MiB 以下
  verify.sh / verify_thumbs.py   验收：编码/分辨率/时长 + 抽三帧
data/story_<集>.json         每集的分镜数据：标题、高亮、字幕强调、卡点、每场的关键字/要讲清/运动设想/变化
<集>/lesson.json             讲稿源（9 场 × 3 句）；hypit 里没有这一集时自己写，parse_lesson.py 用 DASHI_EPISODES 指到本目录
<集>/story_<集>.json         同上的分镜数据，跟着剧集代码一起入库（用 DASHI_STORY 指过去，见下）
<集>/scenes_*.js             每集的画面代码；最后一段含场景入口 drawScenes 与镜头 CAM
```

`data/` 被根 `.gitignore` 忽略，所以放在里面的分镜数据不入库。**14-04 起把讲稿和分镜放进剧集目录**，
让一集可以只靠仓库重建；`build.sh` 用 `DASHI_STORY` 读这个位置：

```bash
export DASHI_EPISODES="$PWD/video-productions"          # parse_lesson.py 找 <集>/lesson.json 的根
export DASHI_STORY="$PWD/video-productions/14-04_ToT与LATS/story_14-04.json"
```

## 依赖

- **Node ≥ 22**：skill 的 `render.mjs` 用 Node 自带 WebSocket
- **ffmpeg / ffprobe**、**Google Chrome**（无头逐帧截图）
- **edge-tts**：配音（用 `EDGE_TTS` 指定可执行文件路径）
- **skill 本体**：[skills/dashi-animationstyle](../skills/dashi-animationstyle)，可用 `DASHI_SKILL` 指向别处

## 复现一集

```bash
export DASHI_SKILL="$PWD/skills/dashi-animationstyle"
export EDGE_TTS="$HOME/.local/bin/edge-tts"    # uv tool install edge-tts 装在这里；装到别处就改这一行
EP=14-01
WORK="$PWD/video-productions/dashi-works/${EP}_重建"
SCENES="$PWD/video-productions/14-01_ReAct循环"

# 1. 讲稿 + 配音 + 精确句界（需要网络，27 句约 2 分钟）
bash video-productions/tools/prepare.sh "$EP" "$WORK"

# 2. 字幕 + 分镜 + 时间线 + 页面
bash video-productions/tools/build.sh "$EP" "$WORK" "$SCENES" 2

# 3. 静帧自审（挑每场末尾；看有没有重叠、越界、字没写完）
cd "$WORK"
node "$DASHI_SKILL/pipeline/render.mjs" "$WORK/index.html" --stills 26,52,78 --outdir 静帧 --prefix 调试

# 4. 确定性检查 → 整片渲染 → 压缩 → 验收
node "$DASHI_SKILL/pipeline/render.mjs" "$WORK/index.html" --check-determinism auto
bash video-productions/tools/render_all.sh "$WORK"          # 约 120 毫秒/帧，241 秒的片子约 15 分钟
bash video-productions/tools/compress.sh "$WORK" "dashi-react-agent-loop-handdrawn"
bash video-productions/tools/verify.sh "$WORK" "dashi-react-agent-loop-handdrawn"
```

## 改内容

- **改文案**：改分镜数据（`data/story_<集>.json`，或剧集目录里的 `story_<集>.json`）。`marks[].phrase` 必须能在**单条字幕里按 token 边界**整段找到，否则 `mkstory.py` 会报错并指出是哪个卡点、哪一句。
- **改画面**：改 `<集>/scenes_*.js`。每场一个 `scene(i, (sc, t) => { … })`，所有时间从 `MS('卡点名')` 取，**不写死秒数**；画面底部不要超过 `y0 + 857`（字幕带在 y=908，镜头还有 1.06 倍慢推）。
- **写长句**：`writeText` 的第 7 个参数是「每个字的开始时间」，**长度必须等于整串字符数**（含空格）。传短了只有前几个字会写出来，而且居中位置会偏——用 `seq(t0, 同一个字符串, step)` 最稳。
- **换配音**：`DASHI_VOICE=zh-CN-YunxiNeural DASHI_RATE=+20%` 重新跑 `prepare.sh`（删掉作品目录的 `tts/` 会重录），后面所有步骤自动跟随。
- **换风格**：`make_page.py` 目前固定读手绘笔记模板的底座行号与 `drawSections` 入口；换别的风格要换模板并改这两处。
- **做封面**：封面就是第 1 场——`lesson.json` 里给它 3 句旁白，画面代码里**不调 `sceneHead`**，自己画标题卡（见 `14-04_ToT与LATS/scenes_1.js` 的 s01）。

## 约定

- **不引入生成模型**：画面是 HTML/Canvas 代码，由无头 Chrome 逐帧截图。
- **字幕烧进画面**（页面自绘），成片不挂独立字幕轨，避免双字幕。
- 时间轴的唯一来源是字幕的字级时间：页面里只出现 `TL.mark(...)`，没有硬编码秒数。
- 画面数字要用课程实跑值（例：07-03 的 6×6 注意力矩阵取自 `phases/07-transformers-deep-dive/03-multi-head-attention/code/main.py` 的输出），示意值必须在画面上注明「示意」。
- 成片 `.mp4`、`口播.wav`、`tts/`、`aud/`、`seg/`、`静帧/`、`检查/` 都不入库。
