#!/usr/bin/env python3
"""Microsoft Edge TTS narration engine for dub.py.

与 tools/volc_tts.py 的 VolcTTS 同接口：synthesize(text, path) 写出一段单声道 mp3。
edge-tts 自带断句与音色，无需凭证；网络不可用时由 dub.py 的重试与缓存兜底。
"""
import subprocess
from pathlib import Path

RATE = 24000


class EdgeTTS:
    """调用 `edge-tts` CLI 合成中文旁白，输出 24 kHz 单声道 mp3。"""

    DEFAULT_VOICE = 'zh-CN-XiaoxiaoNeural'
    DEFAULT_SPEED = 1.15

    def __init__(self, voice=DEFAULT_VOICE, speed=DEFAULT_SPEED, binary='edge-tts'):
        self.voice = voice
        self.rate = f'{(speed - 1) * 100:+.0f}%'
        self.binary = binary

    def synthesize(self, text, path):
        path = Path(path)
        path.parent.mkdir(parents=True, exist_ok=True)
        result = subprocess.run(
            [self.binary, '--voice', self.voice, '--rate', self.rate,
             '--text', text, '--write-media', str(path)],
            capture_output=True, text=True)
        if result.returncode != 0:
            raise RuntimeError(f'edge-tts 失败：{result.stderr.strip()[:200]}')
        if not path.exists() or path.stat().st_size < 500:
            raise RuntimeError(f'edge-tts 没有产出有效音频：{path}')
