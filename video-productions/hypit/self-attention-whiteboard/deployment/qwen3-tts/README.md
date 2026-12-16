# Qwen3-TTS on 172.16.12.71

- Model: `Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice`
- Directory: `/home/project/qwen3-tts`
- Service: `qwen3-tts.service`
- Address: `http://172.16.12.71:8096`
- GPU: physical GPU 1, Tesla T4, selected by UUID; FP16 with SDPA
- API token: `/home/project/qwen3-tts/api-token` on the server, mode 0600. Never commit its contents.
- Model source: official Qwen ModelScope repository. `model-manifest.json` records file revisions, sizes and SHA-256 hashes. `download.py` verifies every file.
- Python: dedicated virtual environment using existing ComfyUI environment's Torch 2.7.1+cu126 as a read-only base. Dependencies installed into the new virtual environment; this does not modify ComfyUI. The service depends on the base environment remaining present.

## API

`GET /health`: readiness and whether synthesis is busy.

`GET /v1/models` and `GET /v1/voices`: require bearer authentication.

`POST /v1/audio/speech`: requires bearer authentication; returns 24 kHz model audio as PCM16 WAV. Input is limited to 800 characters; concurrent synthesis returns HTTP 429. No external model API is used.

```json
{
  "model": "Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice",
  "input": "问题叫 Query，标签叫 Key，内容叫 Value。",
  "voice": "Serena",
  "language": "Chinese",
  "instructions": "自然、清晰地讲解，英文术语准确，语速适中。",
  "response_format": "wav"
}
```

## Operations

```sh
systemctl status qwen3-tts
journalctl -u qwen3-tts -n 60 --no-pager
systemctl restart qwen3-tts
systemctl disable --now qwen3-tts
```

Use the internal network or an SSH tunnel for access. The service is not configured as a public HTTPS endpoint. It does not log bearer tokens or submitted text. Model execution is single-worker, one synthesis at a time. The other GPU is occupied by OCR; existing services are preserved.

GPU 1 also has an existing ComfyUI process. Current free memory permits this deployment, but simultaneous heavy workflows can exhaust shared GPU memory. No exclusive reservation or modification of ComfyUI is made.

## Verified 2026-10-09

Service is active and enabled. External /health returns ready; unauthenticated synthesis returns 401; concurrent authorized request during synthesis returns 429. Five service tests passed. Serena generated the 64-character sample in 25.05 seconds, producing 11.44 seconds of 24 kHz mono PCM16 audio. FFmpeg fully decoded the saved sample without errors. Listening quality has not been reviewed by the assistant. GPU1 total allocation during sample was approximately 5257 MiB, including the existing ComfyUI allocation. OCR and ComfyUI remain running; ComfyUI transformers remains 5.15.1. Full video audio replacement remains a separate pending production step.
