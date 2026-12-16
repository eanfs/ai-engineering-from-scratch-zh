# 审核记录

## 连续大画布修订完成（2026-10-09）

- 成片：`output/self-attention-whiteboard-canvas.mp4`；Build `bld_20261009T055532665Z_24AB8B44F7` 完成。
- 371.291667秒、1280×720、24fps、8911帧、H.264 + AAC、16,731,081字节。全文件解码退出0，无错误。
- 实际成品已检查30/32/34/36/38秒连续镜头状态，以及60、94、148、204、230、295、324、326、329、350、370秒。可见旧图保留、连接路径、跨区域平移/缩放，代码保持较近取景；最终画布完整入镜。
- 60个镜头关键帧的时序严格递增，坐标和缩放均为有限值；已人工复查坐标转换、笔尖定位、图形持续显示及片尾连接线路。
- 复用既有Qwen Serena音轨，字幕时序不变；未重新合成声音。当前会话不支持音频听审，已有边界继续适用。
- `runs/canvas-qwen.svrun` 为当前编辑与构建入口。先前渲染组件备份于 `evidence/canvas-revision-source/render-before.ts`；旧MP4保留。
- 验证证据：`evidence/canvas-final-grid`、`canvas-final-probe.json`、`canvas-final-decode.txt`、`canvas-camera-check.json`。


## Qwen Serena 新版（2026-10-09）

- 36段远程 Qwen3-TTS 1.7B CustomVoice / Serena 旁白全部成功，Voice Build `bld_20261009T050722361Z_04174224CD`。
- 正式 Build `bld_20261009T052614173Z_D28AC8D1DE` 完成；导出 `output/self-attention-whiteboard-qwen.mp4`。
- 371.291667秒，1280×720，24fps，8911帧，H.264 + AAC，10,509,228字节；全文件解码退出0，无错误。
- 拼接音轨经过响度处理，实测 −16.14 LUFS / −1.36 dBTP；总采样数未变，逐句事件与字幕使用Qwen实际时长。
- 已查看成品每15秒全程采样，以及229、257、290、319、370秒细节：公式、代码、遮罩、多头结构、片尾全景没有明显遮挡或裁切。片尾12章全景完整入镜。
- `runs/edit-qwen.svrun` 明确复用新版 `voice.media`，check通过；旧版文件保留。
- 用户已接受Serena试听音色；当前会话不支持音频输入，未声称完整听审中英混读发音。
- 证据：`evidence/qwen-final-probe.json`、`qwen-final-decode.txt`、`qwen-final-grid/`、`qwen-final-detail/`、`qwen-master-loudness.txt`。

## 以下为旧版审核记录

## 已核验

- 参考原片 792.501 s、1152×720、有音频；全片 15 秒网格与 190–196 秒半秒网格已查看。
- 英文自动字幕已通读，用于识别全片论证结构，不作逐字原文引用。
- 已获取并阅读用户指定课程网页，重写为 12 段中文讲稿。
- 课程原示例 softmax 权重总和不为 1；新片使用实际计算的 [0.6652409558, 0.2447284711, 0.0900305732]。
- 本项目 NumPy 实现：形状、稳定 softmax、行归一化、屏蔽未来、扰动未来不影响过去、多头输出、全遮罩拒绝检查通过。
- Hypit `check runs/final.svrun` 通过。
- 12 段代表帧 `evidence/preview/grid-001.jpg` 已逐格查看。公式、代码、字幕无明显遮挡。检查后修正片尾全景缩放，并将第 9 段热力图更新为代码实际数值。
- 配音为 macOS Tingting，本机生成，24 kHz 单声道 WAV；335.333 s；峰值 -2.5 dB，均值 -18.7 dB，无削波。

## 成品文件检查

- Build `bld_20261009T020558111Z_413306265D` 完成；成片已导出 `output/self-attention-whiteboard.mp4`。
- 实测 335.333333 秒、1280×720、H.264 24 fps / 8048 帧、AAC 音频 335.333 秒、9,805,500 字节。
- FFmpeg 全文件解码退出码 0，无错误。
- 已查看成品全片 15 秒采样两页网格、63.958–64.708 秒的连续 18 帧、234 秒实际数值热力图、334 秒片尾全景。
- 片尾全景完整入镜，新增热力图数值可读，连续帧显示描画和笔尖变化。句内对象部分并行绘制，属于风格化再创作，与参考自然手绘仍有差别。
- `runs/edit.svrun` 明确复用本次 Build 的 `voice.media`，检查通过，Studio 重开在 http://localhost:5179/#comments。

## 能力边界

当前会话工具明确返回不支持音频输入，无法声称已亲自听审合成音的音色和中英混读发音。音轨技术检查不替代听感审校。参考片也未完成全程连续视听，只完成全文字幕和分层抽帧观察。


## CosyVoice + 平滑镜头交付（2026-10-09）
最新成片：output/self-attention-whiteboard-cosy.mp4。Build bld_20261009T091727702Z_4E0C02BCD0，完整成功；340.5秒、8172帧、1280×720、24fps、H264+AAC，12,758,821字节。
12段CosyVoice旁白由用户已接受的182服务生成；段内保留模型停顿、章间0.65秒。音轨实测−16.66 LUFS、−2.22 dBTP。
字幕和36事件按ASR字符匹配辅助对齐；繁简归一化后覆盖率68.64%–99.04%，softmax数字与术语误识别较多，字幕保留正确讲稿。未完成全片人工听审，不把ASR错误认定为配音错误。
14条镜头曲线均有限、端点连续且无重叠；首个交接的成片连续采样和12处章节/结尾抽帧已实际查看，保持同一画布空间关系、连续平移变焦以及最终全景。完整ffmpeg解码退出0且错误日志为空；音视频时长一致。
证据：evidence/cosy-camera-check.json、cosy-alignment.json、cosy-final-probe.json、cosy-final-decode.txt、cosy-final-overview、cosy-final-transition。
编辑：runs/edit-cosy.svrun，明确复用本次Build的voice.media。Studio本地地址http://localhost:5179/。旧版本保留。


标题版已完成：output/self-attention-whiteboard-cosy-title.mp4，Build bld_20261009T095113427Z_AFDEBB34EC，345.5秒、8292帧、1280×720、24fps、12,881,646字节。片头5秒居中标题并连续移入正文；原有旁白PCM未改变，全部字幕及事件顺延5秒。成片片头连续采样、正文及末帧已查看；完整解码通过，音视频时长相同。证据evidence/title-final-review、title-final-probe.json、title-final-decode.txt、title-timing-check.json、title-camera-check.json。编辑runs/edit-cosy-title.svrun显式复用本次voice.media。
