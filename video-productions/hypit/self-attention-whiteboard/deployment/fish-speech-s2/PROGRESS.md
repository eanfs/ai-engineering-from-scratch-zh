# Fish Audio S2 部署记录

用户授权：在172.16.12.182按官方文档安装配置S2并生成测试语音。
官方文档：https://speech.fish.audio/zh/install/ 、 https://speech.fish.audio/zh/inference/ 、 https://speech.fish.audio/zh/server/ 。

2026-10-10检查：8×RTX2080Ti（每张11GB），每张都有Ollama任务，GPU3另有CosyVoice。官方推荐单GPU至少24GB。先使用官方CPU安装路径，保留其他服务。可用内存约96GiB，/home剩余150GiB。

目标目录 /home/project/fish-speech-s2。独立Python3.12，官方uv sync --extra cpu，服务计划单进程、Bearer鉴权。当前安装/下载进行中，尚未宣称部署完成。模型来源fishaudio/s2-pro，元数据已从官方HuggingFace取得，大文件经hf-mirror传输后须匹配官方LFS SHA256。

系统已新增官方音频依赖对应的openEuler软件包：portaudio-devel、sox-devel及依赖；原ffmpeg可用。未修改CUDA驱动、Ollama、CosyVoice或其venv。

## 最终状态：GPU部署与试听通过
用户改为GPU后，已完成CUDA12.6环境、多GPU FP16语言推理、GPU codec和鉴权API。服务fish-speech-s2已active/enabled，中文合成HTTP200，8.963秒WAV耗时22.74秒。此前CPU计划已被替代。正式结果见README.md、verification.json及sample-chinese.wav。
