# Fish Audio S2-Pro / 182

> 2026-10-10：服务已迁移到172.16.12.71。当前配置与验收见 [71部署说明](../migration-71/README.md)。以下为182历史部署记录。

## 目标与官方入口

在172.16.12.182部署 `fishaudio/s2-pro`，提供鉴权API和中文试听。安装和推理入口：

- https://speech.fish.audio/zh/install/
- https://speech.fish.audio/zh/inference/
- https://speech.fish.audio/zh/server/
- https://github.com/fishaudio/fish-speech

目录 `/home/project/fish-speech-s2`；代码commit及模型revision见 `versions.json`。模型13个文件已匹配官方大小；5个LFS文件SHA-256通过，其他文件Git blob SHA-1通过。`model-manifest.json`为下载清单。权重使用官方Fish Audio Research License，详见下载的LICENSE.md。

## 当前部署方式

官方建议GPU显存至少24GB。182为8×2080Ti 11GB，均有Ollama占用，GPU3另有CosyVoice。用户明确要求尝试GPU，因此使用独立环境和额外的多卡适配，不停止现有服务。

- Python3.12.12，按官方 `uv sync --python 3.12 --extra cu126` 安装。
- 官方PyTorch2.8.0/CUDA12.6依赖装在本项目venv，不升级系统驱动。
- `CUDA_VISIBLE_DEVICES=5,1,2,4,6`。
- 物理GPU5：embedding、输出和fast decoder；GPU1/2/4各12层slow transformer；GPU6：音频codec。
- 语言模型FP16；codec FP32权重配合FP16 autocast；不量化、不启用compile。
- codec的因果mask缩至8192，避免默认32768平方mask占满共享显存。
- 上下文4096 token，正文最多600字符，生成最多1024新token。适合短段落测试，不等同官方24GB单卡性能。
- `multi_gpu.py`通过加载适配与forward hooks搬运激活、缓存；官方源码文件保持原样。自定义适配必须以真实合成验证，不可只看健康接口。

## 启动与运维

systemd单位 `fish-speech-s2.service`，专用账户 `fishspeech`，单进程。

```sh
ssh 172.16.12.182 'systemctl status fish-speech-s2 --no-pager'
ssh 172.16.12.182 'journalctl -u fish-speech-s2 -n 60 --no-pager'
ssh 172.16.12.182 'systemctl restart fish-speech-s2'
```

API目标 `http://172.16.12.182:8098`；`GET /v1/health`、`POST /v1/tts`均使用Bearer鉴权。服务密钥位于远程 `api-token`，0600，仅用于服务器和授权客户端；不在本交接目录、不输出到日志或进程命令行。

测试脚本在服务器读取凭证：

```sh
ssh 172.16.12.182 '/home/project/fish-speech-s2/src/.venv/bin/python /home/project/fish-speech-s2/test_service.py'
```

接口请求格式示例（鉴权头由客户端安全加载）：

```json
{"text":"你好，这是中文语音测试。","format":"wav","max_new_tokens":512,"seed":42,"streaming":false,"top_p":0.7,"temperature":0.7,"repetition_penalty":1.2}
```

没有参考音频时，模型按官方无参考模式生成；seed仅用于可复现，不代表预置音色ID。若要稳定复用某个音色，另行提供获授权的参考音频及准确参考文本。此部署尚未接入Hypit的语音Provider，也没有替换已交付视频旁白。

## 安装网络与复现

源码使用官方GitHub；模型官方清单来自HuggingFace，经hf-mirror传输并校验。Python直连GitHub下载很慢，使用uv的 `UV_PYTHON_INSTALL_MIRROR` 切换传输；Python版本未变。PyPI解析使用清华镜像；大型依赖的锁定wheel传输URL最终改为阿里云镜像，版本与哈希不变，使用 `uv sync --frozen` 安装。原锁文件备份为服务器的 `uv.tuna.lock`。Torch使用官方CUDA126索引。不要禁用TLS或文件哈希检查。

系统新增 `portaudio-devel`、`sox-devel` 及其依赖，原ffmpeg复用。源码 `.venv` 与CosyVoice、Ollama隔离；升级前记录锁文件和冻结依赖，先确认GPU剩余显存。不要因单卡OOM停止其他服务。

## 验收记录

实时安装进度见 `PROGRESS.md`。只有生成 `verification.json` 和试听WAV后才能认定真实合成通过；其中记录HTTP状态、生成耗时、时长、采样率和数值检查。音色听感由用户试听判断，技术检测不等于人工听审。

### 2026-10-10 GPU实测通过

- 服务已启动并设置开机自启，端口8098；鉴权健康接口正常，未鉴权返回401。
- 中文WAV 44.1kHz、8.963秒；合成22.74秒，约2.54倍实时耗时。
- `sample-chinese.wav`已完整解码通过，峰值0.8833，采样值均有限。
- Whisper small自动转写基本吻合，术语“自注意力”识别成同音的“自助意力”；此检查不代表人工听审。
- GPU进程快照见 `gpu-processes.csv`，依赖冻结见 `requirements-frozen.txt`。CosyVoice服务仍active，Ollama接口返回200，原模型进程保留。
- 修复记录：codec因果mask缩至8192；VQ token解码前转到codec所在GPU。
