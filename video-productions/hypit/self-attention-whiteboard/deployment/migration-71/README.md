# 172.16.12.71 语音服务迁移

原182当前不可连接。按原版本及SHA256清单重新部署，不依赖182开机。

| 服务 | 地址 | 推理方式 |
|---|---|---|
| CosyVoice 3 | http://172.16.12.71:8097 | 物理GPU0，FP16语言/flow，FP32声码器 |
| Fish S2-Pro | http://172.16.12.71:8098 | 物理GPU1，语言模型FP16，codec FP32权重配合FP16 autocast |
| 原有Qwen3-TTS | 原8096，已停止 | 用户确认停用常驻服务，模型文件保留 |

## 安装位置

- CosyVoice：`/home/project/cosyvoice3`；运行环境`/opt/tts-runtime/cosyvoice3`，原目录venv为符号链接。
- Fish：`/home/project/fish-speech-s2`；运行环境`/opt/tts-runtime/fish-s2`，源码`.venv`为符号链接。
- Fish独立Python3.12.12、Torch2.8.0+cu126；CosyVoice独立依赖层、Python3.11.15，只读复用ComfyUI的Torch2.7.1+cu126，不修改其环境。
- 两个服务使用不同专用用户，凭证分别位于各自根目录`api-token`（0600）。这是71新生成的凭证，182旧凭证不适用。
- CosyVoice专用用户获`/root`的仅遍历ACL，以访问ComfyUI基础Python；没有授予/root目录读取权限。

## 模型及源码

CosyVoice主源码commit `074ca6dc9e80a2f424f1f74b48bdd7d3fea531cc`，Matcha commit `dd9105b34bf2be2230f4aa1e4769fb586a3c824e`。Fish源码commit `214da3cd841bda85da2496b96cd3c4d7edb1337e`，模型revision `1de9996b6be38b745688de084d87a5633f714e4e`。源文件与模型清单沿用原部署。

Fish经ModelScope传输，模型LFS文件SHA256与原HuggingFace清单一致。CosyVoice选定约5.05GiB、Fish约10.26GiB；未下载CosyVoice未使用的训练/加速权重。

## Fish在71的调整

`fish/shared_gpu.py`是额外部署适配，官方源码保持原样。使用meta初始化避开随机FP32权重副本，4096上下文、最多1024新token、600字符上限，不量化、不compile。上游为生成预留2048上下文，参考音频与正文编码后的提示总长度必须不超过2048 token，长内容请分段。

语言模型和codec均运行在GPU1；codec因果mask缩到8192，解码采用FP16 autocast。并非182原来的五GPU配置。

依赖检查中descript-audiotools的protobuf上限与protobuf5存在冲突；这是上游pyproject明确覆盖的限制，沿用官方`protobuf>=3.20,<6`配置，以真实接口合成验证兼容性。

## 操作

```sh
ssh 172.16.12.71 'systemctl status cosyvoice3 fish-speech-s2 --no-pager'
ssh 172.16.12.71 'journalctl -u cosyvoice3 -n 50 --no-pager'
ssh 172.16.12.71 'journalctl -u fish-speech-s2 -n 50 --no-pager'
curl --fail http://172.16.12.71:8097/health
ssh 172.16.12.71 '/home/project/cosyvoice3/venv/bin/python /home/project/cosyvoice3/verify_service.py'
ssh 172.16.12.71 '/home/project/fish-speech-s2/src/.venv/bin/python /home/project/fish-speech-s2/test_service.py'
```

CosyVoice `/v1/audio/speech`与Fish `/v1/tts`均需Bearer鉴权；Fish健康接口也需鉴权。不要把凭证写进命令行或提交到仓库。

原三种音色参考素材已复制到Fish的`voice-comparison/references/`，不是预置音色ID；调用时依旧使用references上传参考WAV与准确文本。

迁移不包含182的Whisper模型、旧批处理作业目录或自动替换整片配音。既有视频资产保持原样。

## 验收结果（2026-10-10）

- 两个systemd服务均active/enabled；Qwen3-TTS inactive/disabled，4.3GiB模型文件保留。
- CosyVoice：未鉴权401，非法输入422，并发繁忙429；真实合成200，28.32秒音频耗时26.08秒。
- Fish：未鉴权401、鉴权健康正常；真实合成200，8.499秒音频耗时19.13秒。
- WAV文件及verification.json分别保存在cosy/、fish/；完整解码通过，未进行人工听审。
- 原OCR的8000/health与ComfyUI的8188/system_stats返回200，进程保持运行。
- 部署后根分区约5.3GiB可用，/home约2.7GiB可用。磁盘仍偏紧，继续增加模型或批量保存音频前应扩容或另行清理。
- 若Hypit客户端仍配置182地址，需要将CosyVoice endpoint改为71:8097，并使用71的新凭证重新登录；本次没有修改全局客户端凭证。

更详细的执行记录见STATUS.md。

## Qwen3-TTS 状态

用户明确选择停用Qwen3-TTS常驻服务，以释放约5.2GB显存给Fish。已经执行 `systemctl disable --now qwen3-tts`，模型与环境完整保留。若以后要重新启用，应先检查GPU1剩余显存，必要时停止Fish再切换，不要直接同时加载三个模型。

参考音色调用也已通过：温柔女声参考生成7.291秒WAV，耗时20.51秒，HTTP200且完整解码通过；文件 `fish/sample-gentle-71.wav`。
