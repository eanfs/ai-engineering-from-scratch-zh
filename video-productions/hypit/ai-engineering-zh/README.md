# AI 工程中文白板视频

本轮为三支无配音样片 silent-v2。方案见 [TREATMENT.md](TREATMENT.md)，播放入口为 [delivery.html](delivery.html)。

| 集号 | 内容 | 场景 / 事件 | 临时时长 |
|---|---|---|---|
| 03-01 | 感知机 | 12 / 36 | 5:30 |
| 07-01 | 为什么需要 Transformer | 12 / 36 | 5:30 |
| 14-01 | Agent 循环 | 9 / 27 | 3:45 |

## 编辑与复现

Node 24；Hypit 锁定 0.2.17。各集 lesson.json 是讲稿，deck.ts 是图形，SCRIPT.md 记录课程来源与证据。共享组件在 packages/board-kit。

```bash
npm ci
npm test
node tools/prepare-silent.mjs 03-01
node_modules/.bin/hypit runtime use hypit.runtime.json
node_modules/.bin/hypit runtime up
node_modules/.bin/hypit check episodes/03-01/runs/silent.svrun
node_modules/.bin/hypit build episodes/03-01/runs/silent.svrun --follow
node_modules/.bin/hypit get <build-id> --output final.video --to episodes/03-01/output/03-01-silent-v2.mp4
python3 tools/validate-delivery.py 03-01 silent-v2
```

替换集号即可复现另外两集。运行时需准备 Hyperframes 与 Source 声明的字体包，首次安装可能联网下载。图形组件有改动时重启 Studio，避免旧模块缓存。生成器依次运行，勿并发改写根 package.json。

## 交付边界

- MP4 / SRT 位于各集 output/；源文件可编辑，构建收据与实验输出在 evidence/。
- 本轮没有旁白、ASR 或听审。时间轴按字符数分配阅读时间，后续接入 172.16.12.71 本地语音后重新测量和对齐。
- 本轮没有调用豆包，没有配音费用；运行时只启用本地媒体和渲染端点。
- 成片与运行缓存由父级 .gitignore 排除；分享或迁移时需另行携带 output/。没有上传发布。
- REVIEW.md 记录实际验收与已知边界。
