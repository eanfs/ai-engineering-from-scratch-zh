# tools/test_minimax_tts.py
import contextlib, json, os, sys, threading, unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from unittest import mock
import tempfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from minimax_tts import MinimaxTTS, MinimaxError

HEX = "49443304000000000000" * 60  # 600 bytes, above the minimum accepted payload

# Environment keys the backend reads; everything else is left alone by clean_env().
ENV_KEYS = ("MINIMAX_TTS_TOKEN", "MINIMAX_API_KEY", "MINIMAX_TTS_ENDPOINT",
            "MINIMAX_TTS_VOICE", "MINIMAX_TTS_MODEL")


@contextlib.contextmanager
def clean_env(**values):
    """Run with only `values` in the environment, so ambient credentials cannot leak in."""
    env = {k: v for k, v in os.environ.items() if k not in ENV_KEYS}
    env.update(values)
    with mock.patch.dict(os.environ, env, clear=True):
        yield


# The stub server reads its response from here; each test sets it before calling.
STUB = {"status": 200, "body": b"{}"}


def stub_json(status, payload):
    STUB["status"] = status
    STUB["body"] = json.dumps(payload).encode("utf8")


def stub_raw(status, body):
    STUB["status"] = status
    STUB["body"] = body if isinstance(body, bytes) else body.encode("utf8")


class StubHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        self.rfile.read(int(self.headers.get("Content-Length") or 0))
        body = STUB["body"]
        self.send_response(STUB["status"])
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass  # keep unittest output clean


class BuildTest(unittest.TestCase):
    def test_build_shape(self):
        t = MinimaxTTS(token="k-123", voice="Chinese (Mandarin)_News_Anchor", speed=1.1)
        url, headers, body = t.build("你好。")
        self.assertEqual(url, "https://api.minimax.chat/v1/t2a_v2")
        self.assertEqual(headers["Authorization"], "Bearer k-123")
        payload = json.loads(body)
        self.assertEqual(payload["model"], "speech-02-hd")
        self.assertEqual(payload["output_format"], "hex")
        self.assertAlmostEqual(payload["voice_setting"]["speed"], 1.1)
        self.assertEqual(payload["voice_setting"]["voice_id"], "Chinese (Mandarin)_News_Anchor")

    def test_preflight_rejects_missing_token(self):
        t = MinimaxTTS(token="")
        with self.assertRaises(MinimaxError) as ctx:
            t.preflight()
        self.assertIn("MINIMAX_TTS_TOKEN", str(ctx.exception))

    def test_decode_writes_mp3(self):
        t = MinimaxTTS(token="k")
        with tempfile.TemporaryDirectory() as d:
            target = Path(d) / "a.mp3"
            out = t._write_hex(HEX, target)
            self.assertEqual(out, target)
            self.assertEqual(out.read_bytes(), bytes.fromhex(HEX))
            self.assertEqual(out.stat().st_size, 600)

    def test_truncated_payload_is_rejected(self):
        t = MinimaxTTS(token="k")
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(MinimaxError) as ctx:
                t._write_hex("49443304", Path(d) / "a.mp3")
            self.assertIn("outside", str(ctx.exception))

    def test_non_hex_payload_is_rejected(self):
        t = MinimaxTTS(token="k")
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(MinimaxError) as ctx:
                t._write_hex("not-hex-at-all", Path(d) / "a.mp3")
            self.assertIn("non-hex", str(ctx.exception))

    def test_bad_status_is_diagnosed(self):
        t = MinimaxTTS(token="k")
        with self.assertRaises(MinimaxError) as ctx:
            t._check({"base_resp": {"status_code": 2049, "status_msg": "invalid api key"}})
        msg = str(ctx.exception)
        self.assertIn("2049", msg)
        self.assertIn("MINIMAX_API_KEY", msg)

    def test_missing_base_resp_reports_payload_shape(self):
        t = MinimaxTTS(token="k")
        with self.assertRaises(MinimaxError) as ctx:
            t._check({"data": {"audio": HEX}, "trace_id": "x"})
        msg = str(ctx.exception)
        self.assertIn("base_resp", msg)
        self.assertIn("data", msg)
        self.assertIn("trace_id", msg)
        self.assertNotIn("status None", msg)


class TokenResolutionTest(unittest.TestCase):
    """dub.py omits `token`; these lock the environment fallback it relies on."""

    def test_explicit_token_wins(self):
        with clean_env(MINIMAX_TTS_TOKEN="t-env", MINIMAX_API_KEY="k-ambient"):
            self.assertEqual(MinimaxTTS(token="k-explicit").token, "k-explicit")

    def test_minimax_tts_token_is_preferred(self):
        with clean_env(MINIMAX_TTS_TOKEN="t-env", MINIMAX_API_KEY="k-ambient"):
            self.assertEqual(MinimaxTTS().token, "t-env")

    def test_minimax_api_key_is_the_fallback(self):
        with clean_env(MINIMAX_API_KEY="k-ambient"):
            self.assertEqual(MinimaxTTS().token, "k-ambient")

    def test_no_environment_credential_raises(self):
        with clean_env():
            with self.assertRaises(MinimaxError) as ctx:
                MinimaxTTS().preflight()
            self.assertIn("MINIMAX_TTS_TOKEN", str(ctx.exception))

    def test_explicit_empty_token_ignores_environment(self):
        with clean_env(MINIMAX_API_KEY="k-ambient"):
            with self.assertRaises(MinimaxError) as ctx:
                MinimaxTTS(token="").preflight()
            self.assertIn("MINIMAX_TTS_TOKEN", str(ctx.exception))


class SynthesizeStubTest(unittest.TestCase):
    def setUp(self):
        STUB["status"], STUB["body"] = 200, b"{}"
        self.server = ThreadingHTTPServer(("127.0.0.1", 0), StubHandler)
        self.port = self.server.server_address[1]
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=5)

    def client(self):
        return MinimaxTTS(token="k", endpoint=f"http://127.0.0.1:{self.port}")

    def test_synthesize_writes_mp3(self):
        stub_json(200, {"base_resp": {"status_code": 0}, "data": {"audio": HEX}})
        with tempfile.TemporaryDirectory() as d:
            target = Path(d) / "b.mp3"
            out = self.client().synthesize("你好。", target)
            self.assertEqual(out, target)
            self.assertEqual(out.read_bytes(), bytes.fromhex(HEX))

    def test_synthesize_4xx_with_2049_is_diagnosed(self):
        stub_json(400, {"base_resp": {"status_code": 2049,
                                      "status_msg": "invalid api key"}})
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(MinimaxError) as ctx:
                self.client().synthesize("你好。", Path(d) / "c.mp3")
        msg = str(ctx.exception)
        self.assertIn("2049", msg)
        self.assertIn("MINIMAX_API_KEY", msg)

    def test_synthesize_4xx_without_base_resp_falls_back_to_body(self):
        stub_raw(500, "<html>gateway exploded</html>")
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(MinimaxError) as ctx:
                self.client().synthesize("你好。", Path(d) / "d.mp3")
        msg = str(ctx.exception)
        self.assertIn("HTTP 500", msg)
        self.assertIn("gateway exploded", msg)

    def test_synthesize_non_json_2xx_raises_minimax_error(self):
        stub_raw(200, "<html>not json</html>")
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(MinimaxError) as ctx:
                self.client().synthesize("你好。", Path(d) / "e.mp3")
        msg = str(ctx.exception)
        self.assertIn("non-JSON", msg)
        self.assertIn("200", msg)
        self.assertIn("not json", msg)

    def test_synthesize_leaves_no_file_on_failure(self):
        stub_json(400, {"base_resp": {"status_code": 2049, "status_msg": "nope"}})
        with tempfile.TemporaryDirectory() as d:
            target = Path(d) / "f.mp3"
            with self.assertRaises(MinimaxError):
                self.client().synthesize("你好。", target)
            self.assertFalse(target.exists())


if __name__ == "__main__":
    unittest.main()
