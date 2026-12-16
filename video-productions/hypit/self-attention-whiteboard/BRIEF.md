# 从零实现 Self-Attention

用户明确要求：使用 hypit 复刻 Spotify Engineering Culture Part 1 的形式，主题改成指定课程。
内容来源：https://aieng-zh.cn/lessons/07-transformers-deep-dive/02-self-attention-from-scratch/
形式参考：https://engineering.atspotify.com/2014/3/spotify-engineering-culture-part-1
参考视频：https://www.youtube.com/watch?v=Yvfz4HGtoPc

制作判断：中文旁白，横版 1280×720，白底手绘黑线、绿色重点、不断扩展的白板、跟随讲解的笔迹与局部/全局镜头。
覆盖 QKV、缩放点积、稳定 softmax、加权输出、NumPy 实现、因果掩码和多头扩展。时长由讲解决定，不机械匹配原片 13 分钟。
交付：MP4、可编辑 Hypit 项目、教学代码和制作说明。
用户最新明确要求：不要使用本机合成，改用在线语音模型。停止采用本机语音作为新版成片。已授权在线配音替换及随配音重新对齐画面；尚未明确付费账户和预算上限。先准备在线模型 Source/Run、检查连接和价格；新音轨不再选择旧的 voice.media。
不得把随机权重结果说成学到的语义关系。原文 softmax 示意权重和为 0.90，成片重算。

## 2026-10-09 用户指定在线服务
默认旁白服务确定为火山引擎豆包语音，替代此前拟用 MiMo/HypiHub。API Key 已通过 Hypit auth 存入 macOS Keychain，项目文件仅含凭证引用。拟用 seed-tts-2.0，Vivi 2.0 预置音色。已经询问本次试听、全片旁白及必要重试总预算 5 元，尚未收到额度答复，不能把凭证提供等同于预算授权。未执行生成。

## 自托管语音服务选择
用户明确要求在 172.16.12.71 部署 Qwen3-TTS 1.7B CustomVoice，用自有 GPU 完成语音生成。服务部署及试听已完成，无外部按量模型费用。后续视频配音优先接入此远程服务；豆包保留配置但未调用。

## 已接受的声音
用户确认“好的，就用这个”：使用 172.16.12.71 上 Qwen3-TTS 1.7B CustomVoice、Serena 音色和已试听的语气，执行全片36段旁白替换、字幕/画面重新定时及成片导出。自有 GPU 服务无外部模型按量费用。


用户要求立即修正大画布效果：已明确拒绝章节逐屏铺满的旧版。复用已接受的Qwen Serena音轨，只重排图形和镜头。


用户已接受CosyVoice 3试听并授权用于全片。追加要求：场景之间的镜头运动更顺滑自然，参考原视频。此次保留连续大画布，改12段整段生成，使用新实测音轨重新定位画面与字幕；只调用自有182服务。
