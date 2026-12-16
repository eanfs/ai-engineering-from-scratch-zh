"""Single GPU Qwen3-TTS CustomVoice HTTP service; no Ollama dependency."""
import asyncio
from contextlib import asynccontextmanager
import io
import logging
import os
from pathlib import Path
import secrets
import time

from fastapi import Depends, FastAPI, HTTPException
from fastapi.responses import Response
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field

MODEL_ID = "Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice"
MODEL_PATH = os.environ.get("TTS_MODEL_PATH", "/home/project/qwen3-tts/models/Qwen3-TTS-12Hz-1.7B-CustomVoice")
TOKEN_PATH = os.environ.get("TTS_TOKEN_PATH", "/home/project/qwen3-tts/api-token")
log = logging.getLogger("uvicorn.error")
bearer = HTTPBearer(auto_error=False)
lock = asyncio.Lock()
model = None
api_token = ""


@asynccontextmanager
async def lifespan(app):
    global model, api_token
    import torch
    from qwen_tts import Qwen3TTSModel
    api_token = Path(TOKEN_PATH).read_text().strip()
    if len(api_token) < 32:
        raise RuntimeError("TTS token must contain at least 32 characters")
    torch.set_num_threads(4)
    # Tesla T4 does not support native BF16 or FlashAttention 2.
    model = Qwen3TTSModel.from_pretrained(
        MODEL_PATH, device_map="cuda:0", dtype=torch.float16,
        attn_implementation="sdpa",
    )
    log.info("Loaded %s on %s", MODEL_ID, torch.cuda.get_device_name(0))
    yield
    model = None


app = FastAPI(title="Qwen3-TTS CustomVoice", lifespan=lifespan, docs_url=None, redoc_url=None)


def authorize(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)):
    if not api_token or credentials is None or not secrets.compare_digest(credentials.credentials, api_token):
        raise HTTPException(401, "Invalid bearer token")


class SpeechRequest(BaseModel):
    model: str = MODEL_ID
    input: str = Field(min_length=1, max_length=800)
    voice: str = "Serena"
    language: str = "Chinese"
    instructions: str = Field(default="自然普通话，清晰、温暖地讲解技术知识，语速适中，英文术语读音清晰。", max_length=500)
    response_format: str = "wav"


@app.get("/health")
def health():
    return {"status": "ready" if model is not None else "loading", "model": MODEL_ID, "busy": lock.locked()}


@app.get("/v1/models", dependencies=[Depends(authorize)])
def models():
    return {"object": "list", "data": [{"id": MODEL_ID, "object": "model"}]}


@app.get("/v1/voices", dependencies=[Depends(authorize)])
def voices():
    return {"voices": model.get_supported_speakers(), "languages": model.get_supported_languages()}


def generate(request):
    import numpy as np
    import soundfile as sf
    import torch
    started = time.monotonic()
    with torch.inference_mode():
        wavs, sr = model.generate_custom_voice(
            text=request.input, language=request.language,
            speaker=request.voice, instruct=request.instructions,
            max_new_tokens=4096,
        )
    audio = np.asarray(wavs[0])
    if audio.size == 0 or not np.isfinite(audio).all():
        raise RuntimeError("Model returned invalid audio")
    output = io.BytesIO()
    sf.write(output, audio, sr, format="WAV", subtype="PCM_16")
    elapsed = time.monotonic() - started
    log.info("Generated chars=%d duration=%.2fs elapsed=%.2fs voice=%s", len(request.input), len(audio)/sr, elapsed, request.voice)
    return output.getvalue(), elapsed


@app.post("/v1/audio/speech", dependencies=[Depends(authorize)])
async def speech(request: SpeechRequest):
    if request.model != MODEL_ID or request.response_format != "wav":
        raise HTTPException(400, "Only Qwen3-TTS 1.7B CustomVoice and WAV output are supported")
    if not request.input.strip():
        raise HTTPException(400, "Input must contain speech text")
    if request.voice.lower() not in [x.lower() for x in model.get_supported_speakers()]:
        raise HTTPException(400, "Unsupported voice; see /v1/voices")
    if request.language.lower() not in [x.lower() for x in model.get_supported_languages()]:
        raise HTTPException(400, "Unsupported language; see /v1/voices")
    if lock.locked():
        raise HTTPException(429, "GPU is busy; retry after the current request finishes")
    async with lock:
        task = asyncio.create_task(asyncio.to_thread(generate, request))
        try:
            data, elapsed = await asyncio.shield(task)
        except asyncio.CancelledError:
            # Hold the GPU slot until its thread ends even if the client disconnects.
            try:
                await task
            except Exception:
                log.exception("Disconnected request generation failed")
            raise
        except Exception:
            log.exception("Speech generation failed")
            raise HTTPException(500, "Speech generation failed; inspect service logs") from None
    return Response(data, media_type="audio/wav", headers={"X-Generation-Seconds": f"{elapsed:.3f}"})
