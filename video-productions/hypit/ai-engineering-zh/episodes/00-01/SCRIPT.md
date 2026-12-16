# 00-01 造一个 AI 同事

## 来源

- 内容：`video-productions/doc-videos/00-philosophy/script.txt`（36 句，12 页），即《造一个 AI 同事》第 0 集「理念」。
- 上游文档：课程仓 `docs/` 下的 000 文档（理念篇）。
- 本集不是课程章节，属系列前置集，slug 用 `00-01`。

## 结构（12 场 × 3 句 = 36 事件）

| 场 | 标题 | 内容 |
|---|---|---|
| s01 | 一个 AI 同事，两周后被静音 | 钩子：第一天接活，两周后被静音 |
| s02 | 第 0 集：理念 | 第一原则：少占注意力，多提供价值 |
| s03 | 注意力是一笔预算 | 消息/通知/问题/设置都在花钱，必须换回更多 |
| s04 | 每个部分都按注意力评判 | 文档、面板元素也算成本，算不过来就删 |
| s05 | 只在被请求时行动 | 允许名单 + 请求；没人请求就只记录 |
| s06 | 只说三次 | 确认、结果、需要决定 |
| s07 | 一次只问一个问题 | 结构化提问，不埋在三千字里 |
| s08 | 按影响停止 | 不按投入停止 |
| s09 | 诚实报告 | 草稿标未完成，失败报失败，不绕过限制 |
| s10 | 设计上只做减法 | 少概念、少设置，健康状态不占空间 |
| s11 | 从窄范围开始 | 调提示词，不制造数量 |
| s12 | 目标只有一个 | 正确的时间提供正确的帮助；评论区互动 |

## 视觉与时间

- 1280×720 / 24fps，手绘大画布：世界 4400×3400，12 块面板按蛇形布局，镜头巡览 + 缓慢缩放。
- 每个 beat 对应一句旁白；图元在对应 beat 处描边显现。
- 配音：Edge TTS `zh-CN-YunxiNeural`（男声），speed 1.1，段间 0.3 秒、场间 0.65 秒，片头 5 秒、片尾 8 秒。
- 成片 153.96 秒 / 3695 帧；响度 -18.7 LUFS（dub.py `--loudnorm -18`）。

## 命令

```bash
node --experimental-strip-types tools/prepare-silent.mjs 00-01
node_modules/.bin/hypit check episodes/00-01/runs/silent.svrun
node_modules/.bin/hypit build episodes/00-01/runs/silent.svrun --follow
EDGE_TTS_VOICE=zh-CN-YunxiNeural python3 tools/dub.py 00-01 --backend edge --speed 1.1 --loudnorm -18
node_modules/.bin/hypit build episodes/00-01/runs/dubbed.svrun --follow
python3 tools/validate-delivery.py 00-01 dubbed
```

## 构建收据

- silent：`bld_20261108T150416587Z_B9233E4EF0`（138.0 秒）
- dubbed：`bld_20261108T151341389Z_A3A841EA24`（153.96 秒）