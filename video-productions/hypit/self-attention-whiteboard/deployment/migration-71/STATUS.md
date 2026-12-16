# CosyVoice 3 与 Fish S2-Pro 迁移至 71

2026-10-10 检查：182 SSH连接超时；71 SSH可用，Qwen3-TTS active。

## 当前资源

- /home：19GiB可用；根分区：2.5GiB可用；LVM无未分配空间。
- 两张Tesla T4 16GB；GPU0既有vLLM占用11730MiB，GPU1 Qwen3-TTS占用5198MiB，ComfyUI占用100MiB。
- 内存30GiB，available约15GiB，无swap。
- 已选模型文件：CosyVoice约5.05GiB；Fish约10.26GiB。另需源码、独立运行环境与工作空间，现有磁盘余量不足以安全完成双模型安装。

## 待执行

1. 用户选择扩容或缓存清理后，复查可用空间；不删除已有模型、容器数据或项目。
2. 按原部署清单重新获取固定版本源码和模型，校验SHA256。
3. 为71的两卡资源调整GPU放置；不直接复用182的五卡配置。保持原OCR/Qwen/ComfyUI。
4. 建立独立鉴权服务，目标端口8097与8098。
5. 真实中文合成、完整音频解码、鉴权检查通过后，设置开机自启并交付试听。

当前仅完成资源核查与迁移准备，尚未安装、启用两个目标服务。

## 已执行

- 用户授权缓存清理后，确认无pip/uv安装进程，删除 `/root/.cache/pip` 下HTTP与wheel缓存，根分区可用空间从2.5GiB增至13GiB；未删除模型、容器、卷或项目。
- 运行环境放在 `/opt/tts-runtime`，模型保留 `/home/project`，将空间压力分散到两个分区。
- CosyVoice主源码固定原commit；Matcha使用原commit归档。CosyVoice继续独立依赖层，只读复用现有ComfyUI环境的Torch2.7.1+cu126（与182的Torch2.3.1不同，需要真实合成验收）。专用用户只获/root路径的遍历ACL，以访问该运行时。
- Fish使用原commit归档、Python3.12.12、Torch2.8.0+cu126独立环境。ModelScope模型文件哈希与原HuggingFace清单一致，下载完成后仍逐文件校验。
- Fish配置为GPU1语言模型/CPU音频codec，FP16/FP32，context2048；meta初始化避免随机FP32权重副本占满主机内存；不启用compile或量化。
- CosyVoice使用GPU0，未停止原OCR/Qwen3-TTS/ComfyUI。
- 已复制三种音色合成参考素材到71的Fish目录。新Bearer凭证仅在71生成，不在本地交接文件中。

当前处于安装与启动调试阶段，尚未完成真实合成验收。

## 最终配置与验收

用户明确同意停用Qwen3-TTS常驻服务，已disable --now，保留模型文件。Fish最终改为GPU1语言模型和codec，4096上下文；前述CPU codec、2048上下文是调试过程，已被替代。CosyVoice GPU0，Fish GPU1，两者active/enabled。

CosyVoice合成28.32秒WAV耗时26.08秒；401/422/429通过。Fish全GPU合成8.499秒WAV耗时19.13秒；鉴权通过。OCR和ComfyUI健康接口200。实际音频与验证记录在对应子目录。

pip缓存清理约11GB；另清理uv273.7MiB、Conda索引缓存711MiB及dnf缓存。未删除旧模型、容器/卷或项目数据。磁盘最终根5.3GiB、home2.7GiB可用。
