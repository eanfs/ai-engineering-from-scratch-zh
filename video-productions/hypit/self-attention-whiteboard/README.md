# 从零实现 Self-Attention — 手绘白板讲解

制作与交接请先阅读：[视频制作操作手册](docs/视频制作操作手册.md)。包含复用现片、新主题制作、环境迁移、配音、字幕、片头、渲染与验收。

根据用户提供课程改编，以 Spotify Engineering Culture Part 1 为视觉组织参考。连续大画布、保留已绘图形、拉远/平移/局部靠近；中文旁白、12 个章节、1280×720、24 fps，5 分 45.5 秒。

## 文件

- `output/self-attention-whiteboard-cosy-title.mp4`：已导出的成片。
- `authors/main-cosy-title.svml`：Hypit 时间线、36 个独立句首画面事件及音轨。
- `authors/look.svs`、`runs/edit-cosy-title.svrun`：画面底色与交付运行方案。
- `packages/whiteboard/src/`：手绘路径、文字、镜头移动与片尾全景组件。
- `lesson.json`、`SCRIPT.md`：中文讲稿。
- `timing-cosy-title.json`、`TIMELINE-COSY.md`：段落实测时长及 ASR 辅助定位的句首时间。
- `assets/narration-cosy-master.wav`：172.16.12.182 上 CosyVoice 3 生成，实测响度 −16.66 LUFS / −2.22 dBTP。
- `assets/subtitles-cosy-title.srt`：36 段配音对应字幕。
- `self_attention.py`：可运行的 NumPy 单头、多头、因果遮罩前向实现及数值检查。
- `references/`：课程网页存档、原片、自动字幕与视觉参考证据。

## 编辑与运行

本项目使用现有本地 Hypit 0.2.17：

```sh
cd /Users/lirichen/Work/GithubRepo/hypit-productions/self-attention-whiteboard
node /Users/lirichen/Work/GithubRepo/hypit/bin/hypit.mjs studio --run runs/edit-cosy-title.svrun
python3 self_attention.py
```

当前旁白已保存，编辑 Run 显式复用 CosyVoice 音轨。修改讲稿时更新 `lesson.json` 与 `authors/cosy-voice.svml`，通过 `runs/cosy-voice.svrun` 生成12段远程旁白；`export_cosy.py` 导出后，使用 `deployment/cosyvoice3/transcribe_paragraphs.py` 生成词时间数据，再运行 `assemble_cosy.py <voice-build-id>` 和 `master_cosy.py`。对齐脚本需要 opencc-python-reimplemented；本机临时依赖目录 `/tmp/hypit-cosy-alignment-deps`，运行时通过 PYTHONPATH 引入。新音轨使用 `runs/final-cosy.svrun` 构建，不能复用旧音轨 Candidate。`self_attention.py` 需要 NumPy。

```sh
node /Users/lirichen/Work/GithubRepo/hypit/bin/hypit.mjs check runs/edit-cosy-title.svrun
node /Users/lirichen/Work/GithubRepo/hypit/bin/hypit.mjs build runs/edit-cosy-title.svrun --follow
```

项目包含本机绝对路径的 Hypit 依赖链接。迁移到其他机器时须安装相应 Hypit 版本并更新链接，保留隐藏的 `.hypit/results/`。配置显式使用本机已缓存 Chrome Headless Shell 152.0.7977.30，另一个机器需准备该浏览器或配置可用版本。

## 内容边界

这是课程的动画化讲解，不是 Spotify 原片内容的翻译。参考原片的手绘白板、分批描画、局部镜头和全局回顾，图形重新编写。数学运算为前向演示，不含反向传播或模型训练；随机注意力不意味着学到了语言关系。

配音是用户自有 GPU 服务生成的 CosyVoice 官方中文参考音色，不是原作者声音。动画按 ASR 辅助匹配的句首时间触发；ASR 对专业词存在识别错误，字幕保留教学讲稿，未宣称精确强制对齐或全片人工听审。Reference 的自动字幕与网格用来分析，不构成对原片全程听看的声明。

## 来源

- 内容：https://aieng-zh.cn/lessons/07-transformers-deep-dive/02-self-attention-from-scratch/
- 视觉参考：https://engineering.atspotify.com/2014/3/spotify-engineering-culture-part-1
- 参考视频：https://www.youtube.com/watch?v=Yvfz4HGtoPc

成片已完成文件全解码与视觉抽检；受当前会话音频输入能力限制，未完成听感审校，详见 REVIEW.md。
