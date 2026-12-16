#!/usr/bin/env python3
"""MiniMax T2A backend for dub.py.

synthesize(text, out_path) -> Path — the shape dub.py consumes for CosyTTS and
EdgeTTS. VolcTTS is the outlier in this repo (it returns (path, size)), so it is
not the reference for this file's contract.

Verified 2026-12-13 against the live API:
    POST https://api.minimax.chat/v1/t2a_v2
    Authorization: Bearer <key>
    {"model":"speech-02-hd","text":"...","stream":false,
     "voice_setting":{"voice_id":"Chinese (Mandarin)_News_Anchor","speed":1.0},
     "audio_setting":{"sample_rate":32000,"bitrate":128000,"format":"mp3","channel":1},
     "output_format":"hex"}
    -> {"base_resp":{"status_code":0},"data":{"audio":"<hex>"},"extra_info":{...}}

api.minimaxi.com serves the same backend; api.minimax.io rejected the same key
with 2049, so the default stays api.minimax.chat.

The explicit `token` argument wins; only when it is omitted is the token read from
MINIMAX_TTS_TOKEN, then MINIMAX_API_KEY. If you did not pass a MiniMax console key
yourself, note that the ambient MINIMAX_API_KEY on this machine belongs to another
service and is rejected with 2049 — that is why 2049 gets an actionable message
instead of a bare "failed".
"""
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_ENDPOINT = "https://api.minimax.chat"
DEFAULT_MODEL = "speech-02-hd"
DEFAULT_VOICE = "Chinese (Mandarin)_News_Anchor"
MAX_TEXT = 3000
MIN_AUDIO, MAX_AUDIO = 256, 32 * 1024 * 1024


def _bytes_label(n):
    """Size label derived from the byte count, so messages cannot drift from the check."""
    for unit, scale in (("MiB", 1024 * 1024), ("KiB", 1024)):
        if n >= scale and n % scale == 0:
            return f"{n // scale}{unit}"
    return f"{n}B"


class MinimaxError(RuntimeError):
    pass


class MinimaxTTS:
    def __init__(self, endpoint="", token=None, voice=DEFAULT_VOICE, model="",
                 speed=1.0, sample_rate=32000, timeout=120):
        self.endpoint = (endpoint or os.environ.get("MINIMAX_TTS_ENDPOINT", "")
                         or DEFAULT_ENDPOINT).rstrip("/")
        # token=None means "not supplied" and falls back to the environment. token=""
        # is an explicit empty value and must stay empty: otherwise the ambient
        # MINIMAX_API_KEY on this machine silently satisfies the missing-credential
        # path instead of being reported as a missing token.
        self.token = (token if token is not None
                      else (os.environ.get("MINIMAX_TTS_TOKEN", "")
                            or os.environ.get("MINIMAX_API_KEY", "")))
        self.voice = voice or os.environ.get("MINIMAX_TTS_VOICE", DEFAULT_VOICE)
        self.model = model or os.environ.get("MINIMAX_TTS_MODEL", "") or DEFAULT_MODEL
        self.speed = speed
        self.sample_rate = sample_rate
        self.timeout = timeout

    @property
    def url(self):
        return self.endpoint + "/v1/t2a_v2"

    def preflight(self):
        if not self.token:
            raise MinimaxError(
                "missing token: set MINIMAX_TTS_TOKEN (falls back to MINIMAX_API_KEY)")

    def build(self, text):
        if not isinstance(text, str) or not text.strip():
            raise MinimaxError("text must be a non-empty string")
        if len(text) > MAX_TEXT:
            raise MinimaxError(f"MiniMax accepts at most {MAX_TEXT} characters, got {len(text)}")
        body = json.dumps({
            "model": self.model,
            "text": text,
            "stream": False,
            "voice_setting": {"voice_id": self.voice, "speed": self.speed,
                              "vol": 1.0, "pitch": 0},
            "audio_setting": {"sample_rate": self.sample_rate, "bitrate": 128000,
                              "format": "mp3", "channel": 1},
            "output_format": "hex",
        }, ensure_ascii=False).encode("utf8")
        headers = {"Content-Type": "application/json",
                   "Authorization": f"Bearer {self.token}"}
        return self.url, headers, body

    @staticmethod
    def _prefix(raw, limit=200):
        """Body prefix for a message, whatever the body turned out to be."""
        if isinstance(raw, bytes):
            raw = raw[:limit].decode("utf8", "replace")
        return str(raw)[:limit]

    def _check(self, payload):
        base = payload.get("base_resp")
        if not isinstance(base, dict) or "status_code" not in base:
            keys = ", ".join(sorted(payload)) or "none"
            raise MinimaxError(
                f"MiniMax response has no base_resp.status_code "
                f"(top-level keys: {keys}); cannot tell success from failure")
        code = base.get("status_code")
        if code == 0:
            return payload
        msg = base.get("status_msg", "")
        hint = ""
        if code == 2049:
            hint = (" — the key was rejected. If you did not pass a MiniMax console "
                    "key yourself, note that the ambient MINIMAX_API_KEY on this "
                    "machine belongs to another service; set MINIMAX_TTS_TOKEN to a "
                    "MiniMax console key instead.")
        raise MinimaxError(f"MiniMax status {code}: {msg}{hint}")

    def _error_payload(self, raw):
        """Decode an error body into a payload carrying base_resp, else None."""
        try:
            payload = json.loads(raw)
        except (ValueError, TypeError):
            return None
        if not isinstance(payload, dict):
            return None
        base = payload.get("base_resp")
        if not isinstance(base, dict) or base.get("status_code") is None:
            return None
        return payload

    def _write_hex(self, audio_hex, out_path):
        if not audio_hex:
            raise MinimaxError("MiniMax returned no audio")
        try:
            raw = bytes.fromhex(audio_hex)
        except (ValueError, TypeError):
            raise MinimaxError(
                f"MiniMax returned non-hex audio: {self._prefix(audio_hex)!r}") from None
        if not (MIN_AUDIO <= len(raw) <= MAX_AUDIO):
            raise MinimaxError(f"MiniMax returned {len(raw)} bytes, outside "
                               f"{_bytes_label(MIN_AUDIO)}..{_bytes_label(MAX_AUDIO)}")
        out_path = Path(out_path)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_bytes(raw)
        return out_path

    def synthesize(self, text, out_path):
        url, headers, body = self.build(text)
        self.preflight()
        req = urllib.request.Request(url, data=body, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as r:
                status, raw = r.status, r.read()
        except urllib.error.HTTPError as e:
            # Like tools/volc_tts.py:236-242 — let the error body go through the same
            # diagnostic path, so a 2049 that arrives as 4xx still names the env var.
            try:
                raw = e.read()
            finally:
                e.close()  # HTTPError is an open response; leaving it open leaks a socket
            payload = self._error_payload(raw)
            if payload is not None:
                self._check(payload)  # raises MinimaxError with the status hint
            raise MinimaxError(f"MiniMax HTTP {e.code}: {self._prefix(raw, 400)}") from None
        except urllib.error.URLError as e:
            raise MinimaxError(f"MiniMax transport failed ({e.reason})") from None
        try:
            payload = json.loads(raw)
        except (ValueError, TypeError):
            raise MinimaxError(
                f"MiniMax returned a non-JSON response (HTTP {status}): "
                f"{self._prefix(raw)}") from None
        if not isinstance(payload, dict):
            raise MinimaxError(
                f"MiniMax returned JSON {type(payload).__name__}, expected an object "
                f"(HTTP {status}): {self._prefix(raw)}")
        self._check(payload)
        return self._write_hex((payload.get("data") or {}).get("audio"), out_path)


def main(argv=None):
    argv = argv if argv is not None else sys.argv[1:]
    tts = MinimaxTTS()
    if "--dry-run" in argv:
        url, headers, body = tts.build("你好，测试。")
        print(json.dumps({"url": url,
                          "headers": {k: ("Bearer ***" if k == "Authorization" else v)
                                      for k, v in headers.items()},
                          "body": json.loads(body)}, ensure_ascii=False, indent=2))
        return
    if "--text" in argv:
        text = argv[argv.index("--text") + 1]
        out = Path(argv[argv.index("--out") + 1]) if "--out" in argv else Path("/tmp/minimax-probe.mp3")
        p = tts.synthesize(text, out)
        print(json.dumps({"out": str(p), "bytes": p.stat().st_size}, ensure_ascii=False))
        return
    sys.exit(__doc__)


if __name__ == "__main__":
    main()
