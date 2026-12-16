#!/usr/bin/env python3
"""Self-hosted CosyVoice 3 backend for the attention explainer.

调用约定取自 self-attention-whiteboard/packages/cosy-speech/src/provider.js——
那是本仓唯一跑通过 CosyVoice 的客户端，不是照文档猜的：

    POST {endpoint}/v1/audio/speech
    Authorization: Bearer <token>
    {"model":"FunAudioLLM/Fun-CosyVoice3-0.5B-2512","input":"<句>",
     "voice":"default","speed":1.0,"response_format":"wav"}
    → WAV 字节（RIFF/WAVE）

与豆包后端（tools/volc_tts.py）的差别，dub.py 需要知道的两点：

  1. 返回的是 **WAV**，不是 mp3 —— 缓存文件扩展名不同。
  2. 文本上限 **600 字**（豆包是 1000），voice 只接受 `default`。

凭证：`COSY_TTS_TOKEN`（71 上的 Bearer token）。注意迁移记录写明
「71 新生成的凭证，182 旧凭证不适用」——钥匙串里 `cosyvoice.tts.dev182`
存的是 **182 的** token，对 71 无效，别直接拿来用。

用法：
    COSY_TTS_TOKEN=... python3 tools/cosy_tts.py --probe
    COSY_TTS_TOKEN=... python3 tools/cosy_tts.py --text 你好 --out /tmp/a.wav
"""
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_ENDPOINT = "http://172.16.12.71:8097"
DEFAULT_MODEL = "FunAudioLLM/Fun-CosyVoice3-0.5B-2512"
MAX_TEXT = 600
MIN_WAV, MAX_WAV = 44, 32 * 1024 * 1024


class CosyTTS:
    def __init__(self, endpoint="", token="", voice="default", model="",
                 speed=1.0, sample_rate=24000, timeout=600):
        self.endpoint = (endpoint or os.environ.get("COSY_TTS_ENDPOINT", "") or DEFAULT_ENDPOINT).rstrip("/")
        self.token = token or os.environ.get("COSY_TTS_TOKEN", "")
        self.voice = voice or os.environ.get("COSY_TTS_VOICE", "default")
        self.model = model or os.environ.get("COSY_TTS_MODEL", "") or DEFAULT_MODEL
        self.speed = speed
        self.sample_rate = sample_rate
        self.timeout = timeout

    @property
    def url(self):
        return self.endpoint + "/v1/audio/speech"

    def build(self, text):
        """Return (url, headers, body_bytes). 纯函数，供 --dry-run 复用。"""
        if not isinstance(text, str) or not text.strip():
            raise ValueError("text must be a non-empty string")
        if len(text) > MAX_TEXT:
            raise ValueError(f"CosyVoice accepts at most {MAX_TEXT} characters, got {len(text)}")
        if self.voice != "default":
            raise ValueError(f"this deployment only serves voice 'default', got {self.voice!r}")
        body = json.dumps({
            "model": self.model, "input": text, "voice": self.voice,
            "speed": self.speed, "response_format": "wav",
        }, ensure_ascii=False).encode("utf8")
        headers = {"Content-Type": "application/json", "Authorization": f"Bearer {self.token}"}
        return self.url, headers, body

    def preflight(self):
        """本地自检，不联网。"""
        if not self.token:
            raise RuntimeError("missing token: set COSY_TTS_TOKEN (71 上的 Bearer token)")
        if not self.endpoint.startswith(("http://", "https://")):
            raise RuntimeError(f"endpoint must be an http(s) URL, got {self.endpoint!r}")

    def synthesize(self, text, out_path):
        url, headers, body = self.build(text)
        self.preflight()
        req = urllib.request.Request(url, data=body, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as r:
                raw = r.read()
        except urllib.error.HTTPError as e:
            detail = e.read()[:400].decode("utf8", "replace")
            raise RuntimeError(f"CosyVoice HTTP {e.code}: {detail}") from None
        except urllib.error.URLError as e:
            # 传输失败时远端结果未知，不自动重试（与 cosy-speech provider 的约定一致）
            raise RuntimeError(f"CosyVoice transport failed ({e.reason}); remote outcome unknown") from None
        if not (MIN_WAV <= len(raw) <= MAX_WAV):
            raise RuntimeError(f"CosyVoice returned {len(raw)} bytes, outside 44..32MiB")
        if raw[:4] != b"RIFF" or raw[8:12] != b"WAVE":
            raise RuntimeError("CosyVoice did not return WAV (expected RIFF/WAVE magic)")
        Path(out_path).write_bytes(raw)
        return Path(out_path)

    def health(self):
        """探 /health。服务没起来时给出可执行的结论，而不是一句 'failed'。"""
        try:
            with urllib.request.urlopen(self.endpoint + "/health", timeout=10) as r:
                return {"ok": r.status == 200, "status": r.status, "body": r.read()[:200].decode("utf8", "replace")}
        except urllib.error.HTTPError as e:
            return {"ok": False, "status": e.code, "body": e.read()[:200].decode("utf8", "replace")}
        except urllib.error.URLError as e:
            return {"ok": False, "status": None, "body": f"{e.reason}",
                    "hint": f"{self.endpoint} 上没有服务在监听。迁移记录：systemd 单元 cosyvoice3，"
                            f"诊断 `systemctl status cosyvoice3`，日志 `journalctl -u cosyvoice3 -n 50`。"}


def main(argv=None):
    argv = argv if argv is not None else sys.argv[1:]
    tts = CosyTTS()
    if "--probe" in argv:
        print(json.dumps({"endpoint": tts.endpoint, "url": tts.url, "health": tts.health()},
                         ensure_ascii=False, indent=2))
        return
    if "--dry-run" in argv:
        url, headers, body = tts.build("你好，测试。")
        print(json.dumps({"url": url, "headers": {k: ("Bearer ***" if k == "Authorization" else v)
                                                  for k, v in headers.items()},
                          "body": json.loads(body)}, ensure_ascii=False, indent=2))
        return
    if "--text" in argv:
        text = argv[argv.index("--text") + 1]
        out = Path(argv[argv.index("--out") + 1]) if "--out" in argv else Path("/tmp/cosy-probe.wav")
        p = tts.synthesize(text, out)
        print(json.dumps({"out": str(p), "bytes": p.stat().st_size}, ensure_ascii=False))
        return
    sys.exit(__doc__)


if __name__ == "__main__":
    main()
