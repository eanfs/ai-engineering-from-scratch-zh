# CosyVoice 3 on 172.16.12.182

> 2026-10-10：服务已迁移到172.16.12.71。当前配置与验收见 [71部署说明](../migration-71/README.md)。以下为182历史部署记录。

API: http://172.16.12.182:8097
Model: FunAudioLLM/Fun-CosyVoice3-0.5B-2512 (base weights)
Service: cosyvoice3.service; dedicated account cosyvoice; GPU index 3 (RTX 2080 Ti 11GB).
Root: /home/project/cosyvoice3; independent Python 3.11 environment.

Source: https://github.com/FunAudioLLM/CosyVoice
Main HEAD at download: 074ca6dc9e80a2f424f1f74b48bdd7d3fea531cc
Matcha submodule: dd9105b34bf2be2230f4aa1e4769fb586a3c824e
Model: https://modelscope.cn/models/FunAudioLLM/Fun-CosyVoice3-0.5B-2512
All downloaded model and four WeText normalization files verified against SHA-256 manifests.

## API

GET /health is public; GET /v1/models, GET /v1/voices and POST /v1/audio/speech require Authorization: Bearer <token>.
Credential exists only at /home/project/cosyvoice3/api-token, owned by cosyvoice, mode 0600. It is not included here.

POST /v1/audio/speech accepts:
```json
{"input":"我们先把注意力想象成一次查资料。","voice":"default","response_format":"wav","speed":1.0}
```
Optional model field must equal FunAudioLLM/Fun-CosyVoice3-0.5B-2512.
Maximum 600 characters; one synthesis at a time (429 when busy); speed 0.8–1.2; WAV PCM16, 24kHz mono.
Only fixed official Chinese reference voice is currently exposed. No arbitrary uploaded files/URLs, no instruction field.
The official reference is src/asset/zero_shot_prompt.wav; its transcript is from upstream example.py.

## Shared-GPU adaptation

patch_for_shared_gpu.py preserves upstream .py.upstream files and changes:
- Load checkpoint state on CPU; move LLM/flow weights to GPU in FP16. Vocoder stays FP32.
- Extract fixed reference audio tokens on CPU, cache speaker information, then release the tokenizer session.
- Use explicit local WeText FST files so startup does not depend on SDK downloads.
This deployment uses regular PyTorch inference, without vLLM/DeepSpeed/TensorRT. Training-only acceleration dependencies are omitted.

PyTorch 2.3.1 / CUDA 12.1; torchaudio 2.3.1; transformer version and all other dependencies are recorded in requirements-frozen.txt.
Only the missing system python3-devel package was installed for pyworld compilation. Existing Ollama processes were retained.

## Operations

```sh
ssh 172.16.12.182 'systemctl status cosyvoice3 --no-pager'
ssh 172.16.12.182 'journalctl -u cosyvoice3 -n 50 --no-pager'
curl http://172.16.12.182:8097/health
```

verify_service.py tests real authentication, input rejection, concurrent 429, and successful paragraph synthesis. verification.json records measurements. sample-self-attention.wav is the generated audition.
The voice has not been perceptually reviewed by the assistant; user listening determines whether its naturalness is acceptable. The existing film was not revoiced by this deployment.
