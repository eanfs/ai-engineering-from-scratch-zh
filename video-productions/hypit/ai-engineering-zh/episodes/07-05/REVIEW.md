# 07-05 验收

**完整的 Transformer（Encoder 与 Decoder 如何拼装）** · 13 场 / 39 句 / 1832 字 · 课程源 `phases/07-transformers-deep-dive/05-full-transformer`（`323dd34`）

## 成片与 build id

| 版本 | 构建 | 成片 |
|---|---|---|
| 静音版 | `bld_20261213T042326843Z_21C68F491F` | `episodes/07-05/output/07-05-silent-v1.mp4` |
| 配音版 | `bld_20261213T043506224Z_6AC0CD9D38` | `episodes/07-05/output/07-05-dubbed.mp4` |

## 规格表（两版）

| 项 | 静音版 | 配音版 |
|---|---|---|
| 时长 | 387.000 秒 | 379.416667 秒 |
| 帧数 | 9288 | 9106 |
| 画幅 / 帧率 | 1280×720 / 24 fps | 1280×720 / 24 fps |
| 视频编码 | h264 | h264 |
| 音频 | 1 条音轨（无旁白，验收记 `narration: false`） | 1 条 AAC 48 kHz 立体声（旁白） |
| 字幕轨 | 无内嵌、无同目录外挂 | 无内嵌、无同目录外挂 |
| 文件大小 | 7,621,663 字节 | 13,024,226 字节 |
| 时间轴 | `timing-silent.json`（按 5 字/秒推算，`provisional`） | `timing-dubbed.json`（MiniMax 实测时长，`dubbed-minimax-v1`） |
| 旁白母带 | — | `assets/narration-dubbed.wav`，24 kHz 单声道，379.416667 秒 |

两版共用 `deck.ts` 与 `authors/*.svml`；时间轴各自一套（`timing-silent.json` / `timing-dubbed.json`），字幕分别落在 `assets/subtitles-silent.srt` 与 `assets/subtitles-dubbed.srt`。配音版时间轴由旁白实测驱动，与静音版的推算时间轴无关联。

## 验收结论

`tools/validate-delivery.py` 两版各跑一次验收，均 **exit 0**；此外还多跑了一次静音版（把 `media-validation.json` 留在静音版记录上，见下方说明），这一次是留记录用的，不是第二遍验收。

**静音版**（`evidence/media-validation.json`）：`decode: passed`，`frames 9288`，`durationSeconds 387.0`，`1280×720`，`fps 24/1`，`audioStreams 1`，`subtitleStreams 0`，`siblingSubtitles []`，`narration false`，`timing "provisional reading schedule"`，`bytes 7621663`，15 个抽样时刻全部解码成功。

**配音版**（`evidence/dubbed-validation.json`，为工具 stdout 原文）：`decode: passed`，`frames 9106`，`durationSeconds 379.416667`，`1280×720`，`fps 24/1`，`audioStreams 1`，`subtitleStreams 0`，`siblingSubtitles []`，`narration true`，`timing "real narration timeline"`，`bytes 13024226`。

> 工具只写一份 `evidence/media-validation.json`，后跑的一次会覆盖前一次。因此保留顺序是：silent → dubbed（stdout 另存为 `dubbed-validation.json`）→ 再跑一次 silent，让 `media-validation.json` 停在静音版记录上。两份文件都在 `evidence/` 里，可随时各跑一次复核。

镜头计划断言连续：`evidence/camera-silent.json` 16 次移动、0 处不连续，末段自 `z 1.00` 收到 `0.72`。

## 十三场画面自审

逐场看 `evidence/canvas-preview/scene-*.svg`（1280×620 面板）与 `evidence/final-frames/`。`final-frames/00–14` 是 `tools/validate-delivery.py` 按 `[2.5] + 13 × (events[2].start + 2) + [duration − 2]` 抽的截图，不是均匀分布在整场的抽样：`00` 是 2.5 秒处的标题卡；`01–13` 依次对应 s01–s13，每张落在那场**第 3 句**起点后 2 秒，即该场收尾时的画面；`14` 是 385 秒的末帧。因为是固定时刻而不是描画中段，`01–13` 里没有「半张图还没落笔」的情况，前两句的过程帧也不在其中；结论仍以 settle 后的整场为准。

| 场次 | 画的什么 | 结论 |
|---|---|---|
| s01 三个部件已经就位 | 07-02 / 07-03 / 07-04 三张 3D 卡（Q/K/V 三投影、多头并行关系组、位置编码补顺序）→「拼起来 = 一个完整的注意力层」→ 绿强调带 + 红字问句「往上叠几十层、还不崩？」 | 通过。三卡箭头串联，绿色强调带（404 px）刚好兜住红字问句，带宽与文字匹配 |
| s02 六个部件 | 六张卡按「入口 / 能力 ×3 / 深度 ×2」排列，三段括号分别圈住 1 / 2–4 / 5–6，下接「一个入口、三个能力、两个深度守卫」 | 通过。能力括号覆盖三张卡，`cross` 在此为卡内简称 |
| s03 残差流 | 四步横幅 + 主干粗线 + 自注意力 / 前馈两个盒与回流箭头 + `x + f(x)` + 虚线反事实「约六层之后接不住」+「示意，非测量」 | 通过。反事实画在独立虚线上，主干那条线没有被任何记号切断 |
| s04 Encoder | `LN → 自注意力 → + → LN → 前馈 → +` 链路 + 两条残差弯线 + 6×6 全亮格（双向、无掩码）+ BERT / T5 编码器 / ModernBERT | 通过。矩阵 36 格全亮，与「每个位置都看得到所有位置」一致 |
| s05 Decoder | 三条子层面板（掩码自注意力 / cross-attention / 前馈）+ 5×5 三角掩码 + `j ≤ i` + 「cross 是唯一通道」 | 通过。三角格只在 `j ≤ i` 一侧着色，无越界 |
| s06 Cross-attention | 左 5×5（解码器自注意力，对角亮）、右 5×6（cross，q 来自解码器、k/v 来自编码器）+ 两个形状注记 + 结论带 | 通过。5×6 多出的一列数得清，注释与探针输出一致 |
| s07 Pre-norm vs post-norm | 左 post-norm 卡（残差相加 → LayerNorm，三条红字成本）+ 右 pre-norm 卡（LayerNorm → 子层 → + 残差，Llama / Qwen / Mistral / GPT-3 之后） | 通过。成本句拆成两行、各给 400 px 文本宽，未在 470 px 卡内换行压字 |
| s08 2026 的 block | 五行 `2017 → 2026` 替换（LayerNorm→RMSNorm、ReLU 前馈→SwiGLU、位置→RoPE、多头→GQA、带偏置→无偏置）+「骨架不变」 | 通过。五行左 2017 右 2026，箭头逐行对齐 |
| s09 SwiGLU 的账 | 公式条 `swish(x·W1) ⊙ (x·W3) · W2` + 512 / 640 两张卡 + 两段堆叠条（256\|256、256\|384）+ `r: 4 → 2.6` | 通过。两张堆叠条宽度比例与 256 / 384 数值相符 |
| s10 参数量账 | 五行账（67M / 131M / 198M/层 / 6.3B / ≈80 亿）+ 红框「估算 · 非本机测量」+「配 GQA 与 r=3.5 才到 80.3 亿」 | 通过。估算角标与口播「不是本机测量」同屏可读 |
| s11 三种架构 | 三张纵卡：纯编码器（BERT/DeBERTa/ModernBERT）、纯解码器（GPT/Llama/Claude/Qwen，省掉 cross）、编码器-解码器（T5/BART/Whisper），各带一行形状注记 | 通过。并列不排名，三卡的适用面互不重叠 |
| s12 回顾 | 六个 chips 按 1 / 3 / 2 括号分组 + 5×6 + encoder（2 条·双向）/ decoder（3 条·掩码+cross）两块小面板 | 通过。分组与 s02 完全一致，不是 3+3 |
| s13 小结 + 互动 | 「残差 + 归一化」红环 + 三块 block 串联 +「× 数十层」+ 2026 零件行 + 底部互动 CTA | 通过。收尾拉到 `z 0.72` 单面板，`f385` 上 CTA 与字幕同时可读 |

## 字幕抽检

| 项 | 静音版 | 配音版 |
|---|---|---|
| 条数 | 39（一句一条） | 121（`dub.py` 按 ≤18 字重切，标点最多 20） |
| 单条最长 | 73 字 | 19 字 |
| 单条最短 | 28 字 | 2 字（换行切开后的短尾） |
| 行首标点 | 0 | 0 |
| 时间轴重叠 | 0 | 0 |
| 首条起点 / 末条终点 | 5.000 / 379.200 | 5.000 / 371.409（其后 8 秒收尾留白） |

- 两版 SRT 的文本与 `timing-*.json` 的 39 条旁白逐条同源：去掉空白后完全相等；配音版比旁白少 20 个空格，全部落在换行边界（`cross-attention`、`Llama, Qwen` 一类拉丁词处），属 `wrap_cues` 的切条行为，不是漏字。
- 字幕烧录单层，`output/` 里没有同名 `.srt`，验收记录的 `subtitleStreams` / `siblingSubtitles` 均为空。
- 抽看了 s01、s05、s06、s10 四条与画面同屏：字幕框不压标题、不压图元，中文与拉丁词混排不破词。

## 配音与听审

| 项 | 值 |
|---|---|
| 后端 | MiniMax `speech-02-hd` |
| 音色 | `Chinese (Mandarin)_News_Anchor` |
| 语速参数 | 1.0 |
| 事件数 | 39（13 场 × 3 句），与 `timing-dubbed.json` 一致 |
| 母带 | `assets/narration-dubbed.wav`，24 kHz 单声道，379.416667 秒 |
| 时长口径 | `real narration timeline`（`dubbed-minimax-v1`） |

**语速分布**：全片中位 ≈5.1 字/秒；最慢 4.25，最快 7.08。

**听审**：用户按六条风险句抽听并确认——`s04-2`、`s05-0`、`s05-1`、`s07-0`、`s08-1`、`s12-2`；音色与术语读法（`post-norm`、`cross-attention`、`RMSNorm`、`SwiGLU`、`RoPE`、`GQA`）均获认可。

其中三条明显偏快（拉丁词密集）：`s04-2` 6.89、`s05-0` 7.08、`s12-2` 6.53 字/秒。按用户听审结论保留原合成，没有为语速差重录整幕。

## 共享包改动

本集连带修了三处 `packages/board-kit`（`deck.ts` 只加类型字段）：

- `render.ts`：`nibX` / `nibY` 改为只在 `deck.penBox` 存在时才展开。Hypit 的 canonical 模型拒绝显式 `undefined`，原写法让**所有不带 `penBox` 的 board-kit 集**在 `$input.data.nibX is undefined [NON_CANONICAL_UNDEFINED]` 处失败。受影响集数按两个时间点分别计，不取中间值：回归起点 `ec0c0ce`（2026-11-18）当时有 **12 份** deck、只有 `11-01` 写了 `penBox`，即 **11 集**失败；今天的工作区有 **14 份** deck（新增 07-05 与 11-02）、`11-01` 与 `11-02` 写了 `penBox`，即 **12 集**失败。
- `camera.ts`：新增可选 `recap.wideFloor`，缺省 0.3，未写该字段的集镜头计划逐字节不变（已用 07-03 / 07-04 重生成比对）；07-05 写 `0.72`，避免收尾 20 秒被拉成看不清的整板地图。注意它是 `Math.min(wideFloor, fit)` 里的**上限**：只能把回顾中的 z 压低（拉远），抬不高已经拟合好的 z。所以实际计划里回顾段的 z 是 `Math.min(0.72, fit) = 0.71341`，`0.72` 只出现在最后一段 `overview`（收尾轻拉背 0.96 → 0.72）。
- `deck.ts`：`CameraConfig` 的 `recap` 加可选 `wideFloor?`。只是类型声明（`camera.ts` 要读这个字段，缺它 `tsc` 不过），不改任何既有集的取值。

### 工作区里的既有未提交改动

`git diff` 在 `packages/board-kit/src/` 下显示四个被修改的文件：`render.ts` / `camera.ts` / `deck.ts` 三份带本集必需的改动，`primitives.ts` 是既有的；其中 `render.ts` 同一文件里还叠着一段既有改动。

- `render.ts`（本集）：`nibX` / `nibY` 只在 `deck.penBox` 存在时展开，见上。
- `camera.ts`（本集）：新增可选 `recap.wideFloor`。
- `deck.ts`（本集）：`CameraConfig` 的 `recap` 加上可选字段 `wideFloor?`。`camera.ts` 读 `cfg.recap.wideFloor`，类型上不先加这个字段就过不了 `tsc`，所以它与 `camera.ts` 必须同批进。
- `primitives.ts`（既有，07-05 开工前就脏）：给 `.reveal` / `.draw` / `.highlight` 元素加 `data-seq`（绘制调用顺序）。
- `render.ts` 里另有一段既有改动（07-05 开工前就脏）：`measure()` 文本宽度函数，以及文本显现路径上从百分比改成像素的 `clip-path`。

同属既有工作区状态、但不属于本集的还有三类：

- `episodes/11-01/deck.ts` 被修改；该集的配音产物（`timing-dubbed.json`、`authors/dubbed.svml`、`runs/dubbed.svrun`、`assets/subtitles-dubbed.srt`）已入库且未被改动。
- 未跟踪的配音产物不在 11-01，而在 `episodes/07-04/`：`timing-dubbed.json`、`authors/dubbed.svml`、`runs/dubbed.svrun`、`assets/subtitles-dubbed.srt`（另有 `PROMPTS-AND-SCRIPT.md`）；此外还有一整个未跟踪的 `episodes/11-02/` 目录。
- 工具侧：`tools/dub.py` 被**修改**（`BACKENDS` 表新增 `minimax` 一项），`tools/minimax_tts.py` 与 `tools/test_minimax_tts.py` 是**未跟踪**的新文件。

`package.json` / `package-lock.json` 里的 `@production/ep-07-05`（与 `@production/ep-11-02`）条目是新集脚手架自动登记的依赖，属预期。

**可复现性后果**：从 `HEAD` 重建不出这条片。静音版会走旧的百分比 `clip-path`、没有 `data-seq` 排序，帧与本次交付不一致；**配音版根本产不出来**——`HEAD` 上的 `tools/dub.py` 没有 `minimax` 这个后端，`tools/minimax_tts.py` 也不存在，`--backend minimax` 会直接报错退出，不是「跑出来但帧不同」。要复现本次交付，必须带上上述工作区改动、被修改的 `tools/dub.py`，以及未跟踪的 `tools/minimax_tts.py` 与 `tools/test_minimax_tts.py`。

## 已知边界

- 全片不训练，只做前向与参数计数；`code/main.py` 是随机初始化。
- 6700 万 / 1.31 亿 / 1.98 亿 / 63 亿 / 80 亿 是按 `d=4096, r=2.6, layers=32` 的算术估算，画面带「估算 · 非本机测量」角标。
- 「没有残差梯度传不过约六层」来自课文正文，本集没有做梯度测量；画面标「示意，非测量」。
- 512 / 640 / 256 / 384 是本机对 `BlockParams` 的计数（d=8、r=2.0）。
- 5 乘 6 / 5 乘 5 是本机形状探针输出。
- `evidence/norm-probe.txt` 支撑的是 s07 那句「post-norm 的 RMS 恒为 1」的核对：post-norm 连叠 12 层后 `post_norm_rms` 每层都是 `1.0000`，`pre_norm_rms` 只有第 1 层是 `0.4245`、第 2 层起也是 `1.0000`（上一层刚归一化过）。它证明的命题是「这个指标测不出爆炸」，不是「post-norm 稳定」——本集没有做激活幅度或梯度测量，也没有宣称 post-norm 安全。

## 重建路径

本集没有只靠 `lesson.json` 就能重建的入口，四类源文件各管一段，缺一段就重建不出同一条片：

| 载体 | 文件 | 说明 |
|---|---|---|
| 讲稿 | `episodes/07-05/lesson.json` | 13 场 × 3 句，1832 字；场景标题与句子文本的唯一来源（`deck.ts` 不写死标题） |
| 画面 | `episodes/07-05/deck.ts` | 13 个分场分支按**下标**绑定 `lesson.json`，含 `camera.recap` 与 `camera.overview` 的取值 |
| 时间轴 | `timing-silent.json`（5 字/秒推算，`provisional`） / `timing-dubbed.json`（MiniMax 实测，`dubbed-minimax-v1`） | 两版各一条，互不派生 |
| 构建目标 | `runs/silent.svrun` / `runs/dubbed.svrun` | 指向 `authors/silent.svml` / `authors/dubbed.svml` |

```bash
cd hypit-productions/ai-engineering-zh

# 静音版：先重算时间轴与脚手架（会跑 assertDeck 与相机连续性检查）
node tools/prepare-silent.mjs 07-05
node_modules/.bin/hypit runtime use hypit.runtime.json
node_modules/.bin/hypit runtime up
node_modules/.bin/hypit build episodes/07-05/runs/silent.svrun --follow
node_modules/.bin/hypit get <build-id> --output final.video --to episodes/07-05/output/07-05-silent-v1.mp4

# 配音版：先合成旁白与 timing-dubbed.json，再按同一路径构建
MINIMAX_TTS_TOKEN=... python3 tools/dub.py 07-05 --backend minimax --speed 1.0
node_modules/.bin/hypit build episodes/07-05/runs/dubbed.svrun --follow
node_modules/.bin/hypit get <build-id> --output final.video --to episodes/07-05/output/07-05-dubbed.mp4
```

两点必须记住：`hypit build` 的结果（含 `<build-id>`）落在工程根的 `ai-engineering-zh/.hypit/results/`，该目录与 `output/` 一起被 `.gitignore` 排除，换机器要单独交接；`tools/dub.py` 的 `--backend minimax` 依赖 `MINIMAX_TTS_TOKEN` 与工作区里未跟踪的 `tools/minimax_tts.py`（见上一节），`HEAD` 上跑不了。

## 遗留 minor

以下均为可接受的小瑕疵，不构成验收失败：

- s03 / s04 / s06 的转场帧会露出邻场图元的碎片（house style 的「扫过去」代价），settle 后不可见。
- 33° 的马克笔笔尖会压住书写点上方 1–2 个字形的边缘。
- 字号没有统一值，20 px 是刻意的次级注记尺寸：全片 141 处 `k.t` 里 22 px 占 54 处，20 px 有 11 处调用，展开循环后是 15 个标签——s01 三张卡的说明（×3）、s02 的「入口 / 能力 / 深度」括号（×3）、s05 的「1 / 2 / 3」子层序号（×3）、s06 的「解码器 (5,8)」与「编码器 (6,8) → k、v」（×2）、s09 的「用更窄的前馈换更好的激活」（×1）、s13 的「block」（×3）。缩略图上偏小，全屏 1280 宽下可读，不改。
- 抽样只覆盖每场的第 3 句：`validate-delivery` 取 `events[2].start + 2`，这是该场第 3 句内部的时刻（s05 为 126.8–137.2 区间的 128.8 秒，`final-frames/05.png` 上正是 s05-2 的字幕），不是预期之外的落点。真正的边界是抽样器固定只钉第 3 句，13 场的第 1、2 句没有任何抽样帧；要看前两句得另取时刻。
- s08 讲稿说「五个替换」，而课文表格是六行（激活与扩展比合并成一行），画面与讲稿一致、与课文口径差一行。

## 小红书

2026-12-14 22:10（+08:00）发布，用配音版 `output/07-05-dubbed.mp4`。

| 项 | 记录 |
|---|---|
| 标题 | `叠 32 层不崩，靠的不是注意力`（15 字，平台上限 20 字） |
| 正文标签 | 6 个：`#AI #大模型 #Transformer #深度学习 #注意力机制 #EncoderDecoder` |
| 封面 | 平台默认取第一帧，没有另做封面图 |
| 频道页 | 发布页 URL 回到 `published=true`，已退出 `target=video` 编辑态 |
| 复核 | 笔记管理页可见该条，状态「审核中」；截图存 `evidence/xiaohongshu-note-manager.png` |

平台在发布页提示「视频分辨率较低，建议上传1080P及以上」。这是已知的规格后果，不是故障：本流水线出片固定 1280×720，平台建议 1080P，两者不同档但都能播。上传没有被拦，审核也没有因此卡住，所以按原片发布，没有为此重渲——改到 1080P 要动 `deck` 的面板尺寸与全片坐标，属管线级改动，不该在单集上开特例。
