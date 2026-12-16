# 最新交付：连续大画布版

## 连续大画布修订完成（2026-10-09）

- 成片：`output/self-attention-whiteboard-canvas.mp4`；Build `bld_20261009T055532665Z_24AB8B44F7` 完成。
- 371.291667秒、1280×720、24fps、8911帧、H.264 + AAC、16,731,081字节。全文件解码退出0，无错误。
- 实际成品已检查30/32/34/36/38秒连续镜头状态，以及60、94、148、204、230、295、324、326、329、350、370秒。可见旧图保留、连接路径、跨区域平移/缩放，代码保持较近取景；最终画布完整入镜。
- 60个镜头关键帧的时序严格递增，坐标和缩放均为有限值；已人工复查坐标转换、笔尖定位、图形持续显示及片尾连接线路。
- 复用既有Qwen Serena音轨，字幕时序不变；未重新合成声音。当前会话不支持音频听审，已有边界继续适用。
- `runs/canvas-qwen.svrun` 为当前编辑与构建入口。先前渲染组件备份于 `evidence/canvas-revision-source/render-before.ts`；旧MP4保留。
- 验证证据：`evidence/canvas-final-grid`、`canvas-final-probe.json`、`canvas-final-decode.txt`、`canvas-camera-check.json`。

以下保留历史过程：

# 大画布修订进行中

用户明确指出旧版缺少原片连续大画布效果。已重新查看用户Downloads原片与232–242秒逐秒镜头证据。12个图形改为非等距世界坐标，加入持久箭头；每次交接先拉远到相邻区域再靠近，尾段回看已有区域，最后总览。60个镜头关键帧严格单调、有限值检查通过；evidence/canvas-preview-final已视觉抽检。Run runs/canvas-qwen.svrun复用接受的Qwen voice.media，plan只有3个本地渲染/合成请求。正式新版正在构建；完成前旧MP4仍为历史交付。

# 最新交付：Qwen Serena

新版成片 output/self-attention-whiteboard-qwen.mp4，371.291667秒，1280×720，24fps，8911帧，H.264+AAC，10,509,228字节。Build bld_20261009T052614173Z_D28AC8D1DE 已完成；全解码与视觉抽检通过，详情 REVIEW.md。编辑 Run runs/edit-qwen.svrun，字幕 assets/subtitles-qwen.srt。不要重复生成已接受的36段配音。旧版仅为历史记录。

# 当前交付

成片：output/self-attention-whiteboard.mp4，335.333 秒，1280×720，24 fps，H.264 + AAC，9,805,500 字节。
完成 Build：bld_20261009T020558111Z_413306265D。
编辑 Run：runs/edit.svrun，显式复用 voice.media；原始构建 Run：runs/final.svrun。
当前 Studio：http://localhost:5179/#comments（本地进程在运行）。
教学代码：self_attention.py；字幕：assets/subtitles.srt；脚本与时间：lesson.json / timing.json。
审核详情：REVIEW.md。全文件解码、12 段关键帧、成品全程采样、连续描画帧、最终全景已核验。
当前会话不支持音频输入，无法亲自听审音色和混合语言发音；仅完成音轨技术检查，请勿声称听感已审校。
无付费模型 API 请求。Hypit 主仓库 git status 干净，仅安装了锁定依赖；本片在独立目录。
继续修改时保留 assets、.hypit/results 和 accepted-voice Candidate。不要重建已接受配音，除非讲稿或音色改变。

## 在线配音替换（2026-10-09）
用户明确禁止新版继续使用本机语音合成。已准备 authors/online-voice.svml、runs/online-voice.svrun、runs/online-voice-sample.svrun 和 hypit.online.runtime.json。拟使用 HypiHub 的 MiMo V2.5 VoiceDesign + VoiceClone，一份新设计音色参考、36 段旁白，正文 1628 字符。plan 已解析全部 37 项请求，唯一报告的阻塞是 HypiHub 凭证缺失。未提交任何付费生成；账户和预算待用户明确。后续先产生音色参考并通过 Run Candidate 复用，再生成正文；按真实音轨时长更新 timing.json、字幕和白板事件，然后重新渲染。不得运行旧 make_voice.py，也不得使用旧 voice.media Candidate 作为新版音轨。旧视频仅保留为历史版本。

## 豆包语音接入
用户指定火山引擎豆包语音并提供账户密钥。新增 packages/doubao-speech，使用公开 SDK 与官方 HTTP 单向流式合成接口；生产目录默认 hypit.runtime.json 已选择 doubao.default，旧配置备份为 hypit.local-only.runtime.json。凭证引用 platform/volcengine.doubao.default（密钥不在工程中）。auth status 为 1/1；对随机 task_id 的只读 /api/v3/tts/query 返回 HTTP 200、code 40000001、任务不存在或已过期，无鉴权错误。这不证明合成权限或余额。离线测试通过：响应完成标记、错误码、请求长度、固定 HTTPS 路由、401 不重试。Source authors/doubao-voice.svml 与 Run runs/doubao-voice.svrun 共 36 段；试听 runs/doubao-sample.svrun 使用正文第一段，可复用以免重复收费。预算问题仍待回复，未生成音频、未重新渲染。后续在额度确认后先生成试听；全片 Run 必须显式复用试听 Build 的 voice-question-0.audio。

## Qwen3-TTS 自部署（进行中）
用户明确要求在 172.16.12.71 部署 Qwen3-TTS 1.7B CustomVoice。SSH root 密钥登录可用。两张 Tesla T4，GPU0 上 OCR 使用约 11.7GB，GPU1 初始约 103MB（ComfyUI）；选择 GPU1。系统盘剩余 2.5GB，部署放 /home/project/qwen3-tts。模型从官方 Qwen ModelScope 下载共 4,520,219,726 bytes，全部文件已通过 SHA-256 检查。独立 venv 只读复用 ComfyUI 的 Torch 2.7.1+cu126；新依赖写入新环境。带鉴权服务源文件和 systemd 单元位于 deployment/qwen3-tts；监听目标 172.16.12.71:8096。当前依赖尚在安装，服务未启动，不能声称部署已完成。豆包没有提交付费生成。

### Qwen3-TTS 部署完成
2026-10-09，172.16.12.71:8096 服务已 active + enabled，外部健康检查 ready。全部模型文件哈希通过、5 项接口测试通过；真实 401/429 拦截通过。Serena 64 字技术讲稿生成 11.44 秒音频耗时 25.05 秒，24kHz mono PCM16，完整解码通过。试听 deployment/qwen3-tts/sample-serena.wav，详情 verification.json 和 README.md。密钥仅位于服务器 /home/project/qwen3-tts/api-token，0600；不写入工程。OCR/ComfyUI 保持运行，旧环境 transformers 5.15.1 保持不变。系统盘仍余2.5GB，/home余约19GB。尚未将 Qwen 服务接入 Hypit 运行图，尚未重做36段完整旁白或视频；当前最新成片仍是旧本机配音版本。后续用远程 Qwen 服务替换音轨并按实测重新定时，避免调用未获预算的豆包。

## 全片 Qwen 配音替换进行中
已新增 @production/qwen-speech 模型与远程 Provider，凭证经 Hypit auth 存入 platform/qwen.tts.dev71。运行图 runs/qwen-voice.svrun，36段；Build bld_20261009T050722361Z_04174224CD 正在执行。assemble_qwen.py 将导出、拼接音频并测量新时长，写 timing-qwen.json、authors/main-qwen.svml、runs/final-qwen.svrun 和 subtitles-qwen.srt，保留旧版。完成后渲染，禁止选旧 voice.media。

Qwen 36段全部生成成功：bld_20261009T050722361Z_04174224CD，9分49秒。音频检查36段均非空、无削波；单段5.76–16.08秒，峰值最高-4.16dBFS。拼接总长371.291667秒、8911帧（24fps）。新 Source authors/main-qwen.svml / Run runs/final-qwen.svrun，时间轴与字幕已更新，渲染正在执行；旧版成片保留。

正式新版 Build：bld_20261009T052614173Z_D28AC8D1DE。原始 Qwen 拼接轨响度偏轻，已两遍规范化为 assets/narration-qwen-master.wav，复测 −16.14 LUFS / −1.36 dBTP，精确保持8911000采样、371.291667秒。首个低响度 Build 已请求取消，勿作为正式交付。新编辑 Run 为 runs/edit-qwen.svrun。


CosyVoice 3 已部署到用户指定182（172.16.12.182:8097），GPU3，独立环境和专用账户；systemd active+enabled，重启后真实合成与401/422/429验证通过。26.12秒试听耗时14.24秒，文件deployment/cosyvoice3/sample-self-attention.wav。尚未替换视频旁白，等待用户评估自然度。详情deployment/cosyvoice3/README.md。


CosyVoice全片旁白已成功生成，Build bld_20261009T075246821Z_59A20907A4，12个段落输出。export_cosy.py正导出assets/cosy。新增cosy.remote Provider，凭证通过hypit auth存入钥匙串，未写入工程。182上Whisper small已下载，下一步transcribe_paragraphs.py处理12段、assemble_cosy.py对齐、master_cosy.py响度处理，使用runs/final-cosy.svrun渲染。render.ts镜头已改连续quintic/log-zoom，不再多段停顿；预览evidence/smooth-camera-preview通过，原组件保存在evidence/canvas-revision-source/render-before-cosy.ts。


## 当前：CosyVoice 完整版导出中
12段已导出并完成ASR辅助对齐、两遍响度规范化。新时长340.5秒/8172帧。runs/final-cosy.svrun不选择任何旧Qwen voice.media。14条镜头轨迹有限、端点连续且无重叠，预览evidence/cosy-preview/grid-001.jpg已检查。最终文件导出与解码检查尚待完成。ASR专业词误识别较多，字幕保留原稿；未做全片人工听审。


## CosyVoice + 平滑镜头交付（2026-10-09）
最新成片：output/self-attention-whiteboard-cosy.mp4。Build bld_20261009T091727702Z_4E0C02BCD0，完整成功；340.5秒、8172帧、1280×720、24fps、H264+AAC，12,758,821字节。
12段CosyVoice旁白由用户已接受的182服务生成；段内保留模型停顿、章间0.65秒。音轨实测−16.66 LUFS、−2.22 dBTP。
字幕和36事件按ASR字符匹配辅助对齐；繁简归一化后覆盖率68.64%–99.04%，softmax数字与术语误识别较多，字幕保留正确讲稿。未完成全片人工听审，不把ASR错误认定为配音错误。
14条镜头曲线均有限、端点连续且无重叠；首个交接的成片连续采样和12处章节/结尾抽帧已实际查看，保持同一画布空间关系、连续平移变焦以及最终全景。完整ffmpeg解码退出0且错误日志为空；音视频时长一致。
证据：evidence/cosy-camera-check.json、cosy-alignment.json、cosy-final-probe.json、cosy-final-decode.txt、cosy-final-overview、cosy-final-transition。
编辑：runs/edit-cosy.svrun，明确复用本次Build的voice.media。Studio本地地址http://localhost:5179/。旧版本保留。


标题版正在导出：authors/main-cosy-title.svml / runs/final-cosy-title.svrun，345.5秒、8292帧。旁白PCM完整保留，仅前置5秒静音；36事件及SRT顺延5秒。预览evidence/title-preview-final已检查，15镜头曲线连续且无重叠。


标题版已完成：output/self-attention-whiteboard-cosy-title.mp4，Build bld_20261009T095113427Z_AFDEBB34EC，345.5秒、8292帧、1280×720、24fps、12,881,646字节。片头5秒居中标题并连续移入正文；原有旁白PCM未改变，全部字幕及事件顺延5秒。成片片头连续采样、正文及末帧已查看；完整解码通过，音视频时长相同。证据evidence/title-final-review、title-final-probe.json、title-final-decode.txt、title-timing-check.json、title-camera-check.json。编辑runs/edit-cosy-title.svrun显式复用本次voice.media。
