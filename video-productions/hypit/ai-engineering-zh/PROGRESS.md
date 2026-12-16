# 当前

2026-10-13：07-03 配音成片已导出。

旁白用火山方舟豆包语音（zh_female_cancan_mars_bigtts，语速 1.15，36 句）合成。arkcli 不能做语音合成，所以走项目里的豆包语音接口；密钥来自钥匙串，没有写入仓库。音轨 269.958 秒。

成片：`episodes/07-03/output/07-03-dubbed.mp4`。1280×720 / 24 fps / H.264+AAC / 6479 帧，时长与旁白一致。Build `bld_20261013T101749917Z_FE7792A168`。

画面是 Spotify 式平移白板。开场可见「多头注意力 / 手写拆分，和底下的那一行」，笔描绿线。相邻场景约 2 秒平移，旧图留在边缘。静音版没有另渲。


# 制作进度

2026-10-10：三集无配音 v2 已完成并验证；最前 5 秒统一展示章节与标题，v1 文件保留。三路并行编写内容与图形，本地并行渲染。

| 集号 | 场景 / 事件 | MP4 | 字幕 / 源码 / 证据 |
|---|---|---|---|
| 03-01 | 12 / 36 | 5:30，已导出 | 完成 |
| 07-01 | 12 / 36 | 5:30，已导出 | 完成 |
| 14-01 | 9 / 27 | 3:45，已导出 | 完成 |

交付入口：delivery.html。详细验收：REVIEW.md。构建编号与文件哈希：delivery-manifest.json。

后续阶段：连接 172.16.12.71 本地模型，确认音色和接口，生成旁白，按真实时长重新对齐事件与字幕。本轮音频已按用户要求跳过，未产生配音费用。

## 第二批 · 2026-10-11

03-02、07-02、14-02 已完成 Hypit 并行制作与成片导出，均含 5 秒章节标题片头，继续无配音。

| 集号 | 场景 / 事件 | MP4 | 字幕 / 源码 / 证据 |
|---|---|---|---|
| 03-02 | 12 / 36 | 5:30，已导出 | 完成 |
| 07-02 | 12 / 36 | 5:30，已导出 | 完成 |
| 14-02 | 9 / 27 | 3:45，已导出 | 完成 |

交付入口：batches/02/index.html。方案：batches/02/PLAN.md。验收：batches/02/REVIEW.md。构建与哈希：batches/02/manifest.json。三集规格及全片解码通过，39 张真实成片关键帧抽查完成；本轮没有音频生成费用。

## 配音 · 2026-10-11 晚

六集全部接入火山豆包语音配音（zh_female_cancan_mars_bigtts，speed 1.15，逐句合成、按句缓存于
tools/tts-cache/，密钥仅经 VOLC_TTS_TOKEN 环境变量传入）。tools/dub.py <slug> 生成
timing-dubbed.json / narration-dubbed.wav / dubbed.svml / subtitles-dubbed.srt，再用本仓
node_modules 内的 hypit 0.2.17 构建。事件与字幕与旁白同一时间轴；时长由真实语音驱动。

| 集号 | 配音版 MP4 | 时长 |
|---|---|---|
| 03-01 | episodes/03-01/output/03-01-dubbed.mp4 | 6:04 |
| 07-01 | episodes/07-01/output/07-01-dubbed.mp4 | 6:06 |
| 14-01 | episodes/14-01/output/14-01-dubbed.mp4 | 4:17 |
| 03-02 | episodes/03-02/output/03-02-dubbed.mp4 | 6:10 |
| 07-02 | episodes/07-02/output/07-02-dubbed.mp4 | 5:59 |
| 14-02 | episodes/14-02/output/14-02-dubbed.mp4 | 4:21 |

验收：evidence/dubbed-validation.json —— 六集均 1280x720 / 24 fps / H.264+AAC，时长与
timing-dubbed.json 完全一致，全片解码零错误。静音版文件保留不覆盖。

## 第三批 · 2026-10-12

03-03、07-03、14-03 完成 Hypit 制作与豆包配音导出。本批按用户要求强化两点：开头吸引力（每集第一场为钩子场，
片头副标题改为钩子句）与内容深度（公式推导、形状账、失效边界与工程权衡）。

| 集号 | 场景 / 事件 | 配音版 MP4 | 时长 | 验收 |
|---|---|---|---|---|
| 03-03 从零实现反向传播 | 12 / 36 | episodes/03-03/output/03-03-dubbed.mp4 | 4:36 | 通过 |
| 07-03 多头注意力 | 12 / 36 | episodes/07-03/output/07-03-dubbed.mp4 | 4:30 | 通过 |
| 14-03 Reflexion：言语强化学习 | 9 / 27 | episodes/14-03/output/14-03-dubbed.mp4 | 3:10 | 通过 |

方案：batches/03/PLAN.md；验收：batches/03/REVIEW.md；机器可读结果：evidence/dubbed-validation-b3.json。

## 07-03 剧本重排 · 2026-10-14

用户反馈上一版多头注意力"内容偏空、没有短视频特点"。改动两轮：

**第一轮：叙事重排为「问题 → 为什么 → 原理」。** 开头不再进实现细节：
s02–s04 立问题（一句话四种关系；一个头只输出一张矩阵、每行过 softmax 后和为 1 所以是零和；实跑摆出两张矩阵），
s05–s08 讲为什么拆开能解决（参数不变、探针研究证明头会自发分工），s09–s11 给出三步解法，s12–s13 收代价与钩子。
reshape/transpose 从原来的第 2 场挪到第 9 场。`camera.recap` 改为 `[1,2,3] / [8,9,10]`，末段回顾镜头对准问题与解法两端（不覆盖 s01）。

**第二轮：最前面加一场开场回顾（s01）。** 复述第 01 课的串行深度（1024 个位置就要连续等 1024 次）与第 02 课的
Q/K/V 流水线（投影 → 打分 → softmax → 汇合），再提问"上一课试了两个头，却没回答为什么需要多头"。
用提问收尾而不是纯复述，是因为第 02 课 s11 已经出现过"两个头"，不接住的话观众会以为本集在重复。

**结构影响**：场景数 12 → 13（T-L 12 场正文 + 1 场回顾），句数 36 → 39，字数 1301 → 1412。

**时长规则改为按字数推算**（用户 2026-10-14 要求，已写入 `../AGENTS.md` 的「视频时长由内容决定」）：
`tools/prepare-silent.mjs` 原来用硬编码的场景数→时长映射表（6→165 / 9→225 / 12→330），
字数多的集被压、字数少的集有富余。现在改为
`总时长 = 开场 5 + 收尾 8 + 0.65×(场景数−1) + 字数 ÷ 5 字/秒`，
速率常数 5 字/秒取自已交付配音成片实测语速（4.89–5.67，中位 5.05）。
`timing-silent.json` 新增 `characters` 与 `charsPerSecond` 字段，时长可反推核对。

**适用范围只到第 3 批及以后**。03-03 / 14-03 / 07-03 已按新公式重跑；
第 1、2 批（03-01 / 03-02 / 07-01 / 07-02 / 14-01 / 14-02）保持原状，未用新公式重跑。

第 3 批静音版时长变化（旧值来自固定档位，新值按字数推算）：

| 集号 | 场景 | 字数 | 旧时长 | 新时长 | 备注 |
|---|---|---|---|---|---|
| 03-03 | 12 | 1293 | 330 | 279 | 原档位有 51 秒富余 |
| 07-03 | 13 | 1412 | 330 | 303 | 含新增回顾场 |
| 14-03 | 9 | 913 | 225 | 201 | 原档位有 24 秒富余 |

作为对照，第 1、2 批若套用新公式会变成：03-01 357、03-02 375、07-01 365、07-02 359、14-01 255、14-02 263
（旧值一律是 330 / 225）——**这些集被压缩了 24–46 秒**，正是本次改规则要解决的问题。但已交付，不动。

s04（原 s03）的两个注意力矩阵改为**逐元素取自实跑输出的真实 6×6 矩阵**（原来是 4×4 示意）。
`assertDeck` 通过，`prepare-silent` 报 camera continuous，13 场画面已逐场目视校验。

**未入片**（为腾出场次而裁掉）：MQA/MLA 变体谱系独立场景（压缩为 s12 一句 GQA 归属）、d_head 经验法则表。理由记在 SCRIPT.md 的技术审校。

**待重跑**：`timing-dubbed.json` / `authors/dubbed.svml` / `assets/subtitles-dubbed.srt` / `assets/narration-dubbed.wav`
仍是旧讲稿；`output/07-03-dubbed.mp4` 亦然。重跑顺序：

```bash
python3 tools/dub.py 07-03            # 需内网豆包语音，逐句合成后按实测时长写时间轴
node_modules/.bin/hypit build episodes/07-03/runs/dubbed.svrun --follow
```

注意：`tools/validate-delivery.py` 的 version 白名单只有 `silent-v1` / `silent-v2`，**不能**用来验收配音版——
配音版至今没有对应脚本，此前是手工 ffprobe 核对。补一个 `dubbed` 分支是待办。

`batches/03/` 与 `evidence/dubbed-validation-b3.json` 记录的是旧版本，重跑后再更新。

### 手绘抖动移植 + 静音版重渲 · 2026-10-14

手绘观感从"靠相机预设反推"改为**在 07-03 的 deck 里显式声明**。原来 `render.ts` 用 `hand: spotify` 从 `camera.motion`
反推，意味着 07-03 有手绘感只是因为选了 Spotify 相机——换成 `defaultCamera` 就会无声消失。

现在解析规则只在 `packages/board-kit/src/deck.ts` 的 `resolveStyle(deck)` 一处：
`hand` 取 `deck.style.hand`，缺省才回落到 `camera.motion === 'spotify'`；`rough` 同理，缺省 `hand ? roughScale : 0`。
`render.ts` 与 `tools/preview-canvas.mjs` 都调它，避免预览与成片分叉。07-03 写的是 `style:{hand:true}`。
幅度常量 `roughScale = 3.4` 提到 `theme.ts`，是唯一调幅入口。

**静音版已重渲**（配音版没渲——内网 TTS `172.16.12.71:8097` 当时不可达，没有旁白源）：

| 项 | 值 |
|---|---|
| 文件 | `episodes/07-03/output/07-03-silent-v1.mp4` |
| Build | `bld_20261014T082614103Z_CBED1768D6`（渲染 5 分 31 秒） |
| 规格 | 1280×720 / 24 fps / h264 / 7272 帧 / 303.0 秒 / 5,831,794 bytes |
| 验收 | `tools/validate-delivery.py 07-03 silent-v1` 通过，全片解码零错误 |

测试 37 个用例全过（新增 `resolveStyle` 用例固定四种组合，`primitives.test.ts` 的守卫断言非手绘模式输出不含滤镜）。
成片抽样帧已逐张目视：手绘抖动进入成片，6×6 热力矩阵（线宽 1.6px、格距 52px）未糊线，文字保持清晰。

**旧产物已清理**（2026-10-14，用户确认删除）：`evidence/spotify-preview/`（27 个，旧 12 场预览）与
`evidence/final-frames/` 里 10-13 留下的 6 张旧帧（`open/title/s01/pan/train/wide.png`）。
两者都是旧 12 场版本的产物，已被本次的 `evidence/canvas-preview/` 与 `00.png`–`14.png` 取代，
且从未入库（本地未跟踪），删除不影响任何已提交内容。

### 修复双字幕 · 2026-10-14

用户反馈成片出现双字幕。定位：MP4 **没有**字幕轨（只有 h264 + aac），第二层来自**播放器自动加载同目录的 SRT**——
`prepare-silent.mjs` 把 SRT 写在了 `output/` 下，而 `07-03-silent-v1.srt` 与 `07-03-silent-v1.mp4` **基名完全相同**，
这是 VLC / IINA / mpv 自动挂载外挂字幕的最强触发条件。成片本身已把字幕烧进画面（`render.ts` 的 `.captions`），于是叠成两层。

`dub.py` 写的是 `assets/subtitles-dubbed.srt`（不同目录、不同基名），所以配音版没有这个问题；错的是 `prepare-silent.mjs`。

**修法**：SRT 一律归 `assets/`，绝不写进 `output/`。

| 文件 | 改动 |
|---|---|
| `tools/prepare-silent.mjs` | SRT 改写到 `assets/subtitles-silent.srt`，与 `dub.py` 对齐 |
| `tools/package-batch.py` | 交付页的「字幕 SRT」链接同步改到 `assets/` |
| `tools/validate-delivery.py` | 新增硬门槛：断言 MP4 无内嵌字幕轨、成片同目录无 `.srt/.ass/.ssa/.vtt`；结果记入 `media-validation.json` 的 `subtitleStreams` / `siblingSubtitles` |
| 03-03 / 07-03 / 14-03 | 已把 SRT 挪到 `assets/`，`output/` 只剩 MP4 |

守卫已实测会触发：把 `07-03-silent-v1.srt` 放回 `output/` 后验收报
`AssertionError: 成片同目录存在外挂字幕，播放器会自动加载造成双字幕: ['07-03-silent-v1.srt']`，移除后通过。
**本次只需移动文件，不必重渲。**

顺带发现（**改动前就存在**，未处理）：`delivery.html` 与 `batches/02/index.html` 的 6 个「字幕 SRT」链接全部指向
`episodes/*/output/*.srt`，而 `output/` 是 gitignore 的——这些链接指向一个永远不可能入库的路径，本地文件也不存在。
改到 `assets/` 后，后续生成的交付页链接才会真正可用；第 1、2 批的页面按用户指示不动。

### 接入 71 自建 CosyVoice 配音 · 2026-10-14

用户要求改用内网 71 的 CosyVoice 服务配音。过程中排掉两个非代码障碍：

1. **VPN 路由表漏了 `172.16.12.0/24`。** VPN（`utun1024` / `198.18.0.1`）装了 `172.16/21`、`172.16.8/22`、
   `172.16.13/24`、`172.16.14/23`、`172.16.16/20`，**唯独 .12 这一格是空的**，包被丢给家用路由器。
   逐点验证：`.11.1` / `.13.1` / `.20.1` 走隧道，`.12.71` 走 `192.168.15.254`。用户补路由后连通。
2. **`cosyvoice3` 单元当时还在加载模型。** 端口先是不监听，随后 uvicorn 报 `Waiting for application startup`；
   模型载完 `/health` 返回 `{"status":"ready","model":"FunAudioLLM/Fun-CosyVoice3-0.5B-2512","busy":false}`。

**代码改动**：

| 文件 | 改动 |
|---|---|
| `tools/cosy_tts.py` | 新增。契约取自本仓唯一跑通过的客户端（`self-attention-whiteboard/packages/cosy-speech/src/provider.js`），不是照文档猜的：`POST /v1/audio/speech`，Bearer，`{model,input,voice:"default",speed,response_format:"wav"}` → WAV 字节。带 `--probe` / `--dry-run` / `--text`，校验 RIFF/WAVE 与 44B–32MiB，文本上限 600 字 |
| `tools/dub.py` | 加 `--backend volc\|cosy`。两后端只差一个类（接口同为 `synthesize(text, out_path)`），计时、WAV 组装、svml、SRT 全部共用；缓存按后端隔离为 `tts-cache/<backend>-<voice>-s<speed>/`；`mode` 分为 `dubbed-volc-v1` / `dubbed-cosy-v1`。cosy 会先探 `/health`，服务不在时直接给诊断命令而不是让 39 句各重试三轮 |

豆包路径**零改动**（默认后端仍是 `volc`，音色、style、计时常量未变）。

**配音结果**：39 句，`voice=default`，`speed=1.0`（1.15 是当年为豆包音色调的，不套用；1.0 是 API 正常值也是参考工程用的值）。
旁白 307.08 秒 / 7370 帧，与静音版推算的 303 秒只差 4 秒——顺带验证了 5 字/秒那个公式。
实测语速：纯中文 4.11 字/秒（含拉丁的句子更快，不能直接比）。

产物：`timing-dubbed.json`（mode `dubbed-cosy-v1`）、`assets/narration-dubbed.wav`（pcm_s16le / 24000 Hz / 单声道 / 307.083 秒，
与 timing 完全一致）、`authors/dubbed.svml`、`runs/dubbed.svrun`、`assets/subtitles-dubbed.srt`（时间轴独立于静音版）。

**凭证**：71 的 Bearer token 在服务器 `/home/project/cosyvoice3/api-token`（0600）。钥匙串里的 `cosyvoice.tts.dev182`
是 **182 的** token，迁移记录写明「71 新生成的凭证，182 旧凭证不适用」。本地未落盘，只在单条命令内经管道进进程环境变量。



## 第三批迭代 · 2026-10-14（小红书适配）

三集重制为 dubbed-v2：s01 改为结论先行（句序与画面 beat 同步重排）、全片增加「AI 生成配音与画面」角标（14-03 另有教学演示标注）、结尾增加合集卡、字幕按 ≤18 字重切（tools/dub.py 新增 wrap_cues）。

| 集号 | 成片 | 3:4 发布版 | 时长 |
|---|---|---|---|
| 03-03 | episodes/03-03/output/03-03-dubbed-v2.mp4 | 03-03-xhs-3x4.mp4 | 277.167 s |
| 07-03 | episodes/07-03/output/07-03-dubbed-v2.mp4 | 07-03-xhs-3x4.mp4 | 271.792 s |
| 14-03 | episodes/14-03/output/14-03-dubbed-v2.mp4 | 14-03-xhs-3x4.mp4 | 191.042 s |

物料：batches/03/PUBLISH-KIT.md（标题/封面/标签/短版切条）、batches/03/covers/<slug>-cover-3x4.png；剧本审查：batches/03/SCRIPT-REVIEW.md；工具：tools/make-xhs-pack.py。配音复用缓存，无 TTS 调用与费用。

旁白修订（2026-10-14 完成）：三集新句经豆包语音合成后重渲染 —— 03-03「230 万」统一为 236 万；07-03 s06 标题改「分工，不是复制」、s09 改为「分组由配置决定（Llama 3 70B 为 64:8）」；三集结尾改为站内钩子；字幕 ≤18 字（标点最多 20 字）且无行首标点。仍未做主观听审。

> 说明：07-03 随后按上方「剧本重排」改为 13 场 / 39 句，配音版切换为 CosyVoice（307.08 秒）；本节的 12 场 dubbed-v2 与小红书适配版作为历史记录保留，03-03 / 14-03 不受影响。

## 第四批 · 2026-10-19（03 暂停，只做 07 与 14）

用户要求：暂停 03 系列，只做 07 与 14。07 采用大画布（Hypit 管线），14 采用 skills/dashi-animationstyle 手绘笔记。

| 集号 | 主题 | 管线 | 场景 / 事件 | 成片 | 验收 |
|---|---|---|---|---|---|
| 07-04 位置编码 | Sinusoidal / RoPE / ALiBi | Hypit 大画布 + 伪 3D | 12 / 36 | 362 秒，1280×720，7.28 MB | validate-delivery 通过 |
| 14-04 ToT 与 LATS | 刻意搜索 | dashi 手绘笔记 | 9 / 27 | 214.2 秒，1920×1080，18.1 MiB | 确定性 3/3、抽帧通过 |

方案与修复记录：batches/04/PLAN.md。07-04 为静音版（audio: false），配音待内网 CosyVoice 可用后补。

### 07-04 配音 · 2026-10-24（Edge TTS）

豆包 token 未配置、内网 CosyVoice 不可达，按用户要求改用微软 Edge TTS（zh-CN-XiaoxiaoNeural，语速 1.15）。
tools/dub.py 新增 edge 后端（BACKENDS 表一处注册，缓存按 backend 隔离，豆包/CosyVoice 路径不变）；
字幕切条改为数字与拉丁词不拆开。成片 episodes/07-04/output/07-04-dubbed.mp4：302.875 秒 / 7269 帧 /
1280×720 / 24 fps / H.264+AAC，构建 bld_20261024T121103296Z_775524E0A1，validate-delivery dubbed 通过。

## 第五批 · 2026-11-08（00 理念集）

用户要求在既有大画布工程里新增「00 理念」一集：沿用 board-kit 大画布 + `defaultCamera` 巡览 + `beat` 揭示 + `tools/dub.py` 配音。

| 集号 | 主题 | 场景 / 事件 | 成片 | 验收 |
|---|---|---|---|---|
| 00-01 造一个 AI 同事 | 注意力预算 · 请求 · 诚实 | 12 / 36 | 153.96 秒，1280×720，24 fps，8.44 MB | validate-delivery dubbed 通过 |

- 内容源：`video-productions/doc-videos/00-philosophy/script.txt` 的 36 句（12 页）。
- 工具改动：`prepare-silent.mjs` 与 `validate-delivery.py` 的集号正则放宽为 `\d{2}-\d{2}`（原 `(03|07|14)`）；`dub.py` 新增可选 `--loudnorm`（默认关闭，不影响既有集），本集用 `-18`，因为男声 TTS 原始电平只有 -23.6 LUFS。
- 配音：Edge TTS `zh-CN-YunxiNeural`（男声），speed 1.1，与 00 理念 doc-video 的男声保持一致。
- 构建：silent `bld_20261108T150416587Z_B9233E4EF0`（138.0 s）；dubbed `bld_20261108T150931371Z_D8BE379202`（153.96 s）。
- 版面迭代两轮：第一版每场只有 3–5 个图元、面板大量留白，缩略图上像"空画布"；第二版把内容铺到 100–1180 × 120–560，每场 8–14 个图元，才达到既有集的密度。
- 方案与边界见 `episodes/00-01/SCRIPT.md`、`episodes/00-01/REVIEW.md`。

## 第六批 · 2026-12-13（07-05 完整的 Transformer）

07 章总装课：把 07-02 的 Q/K/V、07-03 的多头、07-04 的位置编码收到一块砖里，讲清编码器两条子层、解码器三条子层与 cross-attention 这唯一一条桥。沿用 Hypit 大画布 + 伪 3D，T-L 档 13 场（12 场正文 + 1 场开场回顾，理由写在 `episode.json` 的 `reason`）。

| 集号 | 主题 | 管线 | 场景 / 事件 | 成片与时长 | 验收 |
|---|---|---|---|---|---|
| 07-05 完整的 Transformer | Encoder 与 Decoder 如何拼装 | Hypit 大画布 + 伪 3D | 13 / 39（1832 字） | 静音 387.000 秒 / 9288 帧 / 7,621,663 字节；配音 379.416667 秒 / 9106 帧 / 13,024,226 字节；均 1280×720、24 fps、H.264 | validate-delivery `silent-v1` 与 `dubbed` 均 exit 0 |

- 构建：静音 `bld_20261213T042326843Z_21C68F491F`（`output/07-05-silent-v1.mp4`）；配音 `bld_20261213T043506224Z_6AC0CD9D38`（`output/07-05-dubbed.mp4`）。两份验收记录分别落在 `evidence/media-validation.json` 与 `evidence/dubbed-validation.json`。
- 配音：MiniMax `speech-02-hd`，`Chinese (Mandarin)_News_Anchor`，speed 1.0，39 事件；母带 `assets/narration-dubbed.wav` 24 kHz 单声道 379.416667 秒。全片中位语速 ≈5.1 字/秒，最慢 4.25、最快 7.08；三条拉丁词密集句偏快（s04-2 6.89 / s05-0 7.08 / s12-2 6.53），经用户听审保留原合成。
- 本次新增后端：新增 `tools/minimax_tts.py` 并在 `dub.py` 的 `BACKENDS` 表里登记 `minimax` 一项（mode `dubbed-minimax-v1`，缓存按 backend 隔离，17 个用例）；`dub.py` 的 `--speed` 早已存在，不是本批新增。**2049 陷阱**：2026-12-13 实测 `api.minimax.chat`（模块默认）与 `api.minimaxi.com` 都返回 327 音色列表，而 `api.minimax.io` 对同一把 key 返回 `2049 invalid api key`——这是主机不匹配，不一定是 key 失效。
- board-kit 修复（两处，`npm test` 37/37）：`render.ts` 的 `nibX` / `nibY` 改为只在 `deck.penBox` 存在时展开——Hypit canonical 模型拒绝显式 `undefined`，原写法让**所有不带 `penBox` 的 board-kit 集**在构建时失败；受影响集数按两个时间点算：回归起点 `ec0c0ce`（2026-11-18）有 12 份 deck、只有 11-01 带 `penBox`，即 **11 集**；今天工作区有 14 份 deck（新增 07-05 与 11-02）、11-01 与 11-02 带 `penBox`，即 **12 集**。`camera.ts` 新增可选 `recap.wideFloor`（缺省 0.3，未写该字段的集镜头计划逐字节不变），07-05 写 0.72 作为 `Math.min(wideFloor, fit)` 的上限，实际回顾段落在 0.71341，收尾不再拉成看不清的整板地图（07-03 / 07-04 重生成比对一致）。同批还需 `packages/board-kit/src/deck.ts` 的 `recap.wideFloor?` 类型字段，否则 `tsc` 不过。
- 剧本按「一个入口 + 三个能力 + 两个深度守卫」重排过一次六部件分组；s10 的 6700 万 / 1.31 亿 / 1.98 亿 / 63 亿 / 80 亿 是 `d=4096, r=2.6, layers=32` 的算术估算，画面带「估算 · 非本机测量」角标。
- 验收与边界见 `episodes/07-05/REVIEW.md`（13 场自审、字幕抽检、听审、重建路径、6 条已知边界与 5 项遗留 minor）。
- 发布：2026-12-14 22:10（+08:00）在小红书发出配音版，标题「叠 32 层不崩，靠的不是注意力」（15 字），标签 6 个（#AI #大模型 #Transformer #深度学习 #注意力机制 #EncoderDecoder），封面用平台默认首帧；发布页 URL 回到 `published=true`，笔记管理页状态「审核中」，截图 `episodes/07-05/evidence/xiaohongshu-note-manager.png`。平台提示「视频分辨率较低，建议上传1080P及以上」——本流水线固定 1280×720，提示属实但不阻塞，未为此重渲。
