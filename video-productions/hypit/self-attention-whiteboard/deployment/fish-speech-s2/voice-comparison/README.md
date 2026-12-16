# Fish S2-Pro 三种音色试听

2026-10-10，使用182的Fish S2-Pro GPU服务生成同一段自注意力讲解。

| 文件 | 目标风格 | 合成参考音色 |
|---|---|---|
| gentle-female.wav | 温柔女声 | Qwen3-TTS Serena |
| intellectual-female.wav | 知性女声 | Qwen3-TTS Vivian |
| natural-male.wav | 自然讲解男声 | Qwen3-TTS Aiden |

参考音频由71的Qwen3-TTS CustomVoice按风格提示合成，保存在references/，不是Fish原生预置音色。最终三条均由Fish S2-Pro生成。风格名称代表生成目标，具体听感需试听判断。

请求使用references传入参考WAV的Base64及准确文本，seed=42、temperature=0.7、top_p=0.7、repetition_penalty=1.2、max_new_tokens=700。

实际时长、耗时、文案见verification.json。三条完整解码通过；Whisper small转写覆盖全文，但“自注意力”出现同音误识别。尚未人工听审。原视频未修改。
