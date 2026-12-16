# hypit-productions

用 [Hypit](https://github.com/hypit-ai/hypit) 制作中文教学视频的制作工程集合。

本目录是 [`eanfs/ai-engineering-from-scratch-zh`](https://github.com/eanfs/ai-engineering-from-scratch-zh)（AI 工程中文课程）中 `video-productions/hypit/` 的统一视频制作工程之一（原 `hypit-productions` 子模块已并入 `video-productions/`，不再单独作为子模块）。制作产物、素材与构建结果在本目录内生成，成片与缓存不入库。

## 子项目

| 目录 | 用途 | 状态 |
|---|---|---|
| `self-attention-whiteboard/` | 参考工程：阶段 07 第 02 课《从零实现 Self-Attention》讲解片，1280×720 / 24 fps / 5 分 45.5 秒 | 已交付，作为后续制作的模板与操作范本 |
| `ai-engineering-zh/` | 课程三阶段视频系列（阶段 03 深度学习核心 13 集、07 Transformer 深入剖析 16 集、14 Agent 工程 54 集，共 83 集） | 规划完成，待制作 |

制作计划与课程契约在课程仓库：

- 系列计划：`docs/plans/ai-engineering-video-series.md`
- 实施计划：`docs/plans/2026-10-10-video-series-production-plan.md`

## 制作手册

新接手先读 **[视频制作操作手册](self-attention-whiteboard/docs/视频制作操作手册.md)**。它按实际使用的 Source、Run、脚本和导出证据整理，覆盖四条路径：复用现片、只改画面、改讲稿或音色、做新主题；以及环境迁移、配音、字幕、片头、渲染与验收。

## 环境

制作依赖（版本为参考工程实际使用值）：

- Hypit `0.2.17`，本机克隆于 `/Users/lirichen/Work/GithubRepo/hypit`，锁定依赖需 `pnpm install --frozen-lockfile`
- Node.js 20+、Python 3、FFmpeg / ffprobe
- 对齐脚本需要 `opencc-python-reimplemented`
- 渲染需要 Chrome Headless Shell `152.0.7977.30` 与 Patrick Hand / ZCOOL KuaiLe / Noto Sans SC 字体

语音与字幕使用内网自建服务，**仅在授权内网内可用**：

| 服务 | 地址 | 用途 |
|---|---|---|
| CosyVoice 3（`FunAudioLLM/Fun-CosyVoice3-0.5B-2512`） | `http://172.16.12.71:8097` | 中文旁白 |
| Whisper small | `172.16.12.182` | 字幕辅助定位（ASR），不是配音模型 |

## 凭证

**本仓库不保存任何密钥。** 凭证只经 `hypit auth` 存入 macOS Keychain，项目文件里只留引用（例如 `hypit.runtime.json` 中的 `{"store":"platform","key":"cosyvoice.tts.dev182"}`）。提交前请确认没有新的明文密钥混入。

## 未入库的内容

以下内容按 `.gitignore` 排除，需要时按操作手册重建或另行索取：

- `.hypit/`：Hypit 本地运行状态与 Build 结果（参考工程实测 1.4G）。跨机器复用 Build 时要单独交接 Result 存储。
- `node_modules/`、`output/`（成片 MP4）、各类音频文件（`*.wav` / `*.aiff` 等）：可由讲稿 + 配音构建重建。
- `references/`：参考视频与网页存档。参考片为 Spotify Engineering Culture Part 1（<https://www.youtube.com/watch?v=Yvfz4HGtoPc>），属第三方版权内容，只通过链接引用，不随仓库分发。

## 许可与边界

本仓库是独立的社区制作工程，不隶属于 Anthropic、Spotify 或其他被引用内容的权利方。教学中引用的课程正文以课程仓库为唯一权威来源。
