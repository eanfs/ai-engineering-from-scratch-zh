# 第三批三集制作方案

日期：2026-10-12。工具：Hypit 0.2.17 + 当前 board-kit + 豆包语音（zh_female_cancan_mars_bigtts，语速 1.15）。

| 集号 | 主题 | 场景 / 事件 | 配音版时长 |
|---|---|---|---|
| 03-03 | 从零实现反向传播 | 12 / 36 | 4:36（276.4 s） |
| 07-03 | 多头注意力 | 12 / 36 | 4:30（270.1 s） |
| 14-03 | Reflexion：言语强化学习 | 9 / 27 | 3:10（190.4 s） |

## 本批重点（用户要求的两条强化）

1. **开头吸引力**——每集第一场就是钩子场，用一个可核对的反差当开场：
   - 03-03：2,359,296 个权重同时猜错，逐个微调要 230 万次前向传播，反向传播只要一次。
   - 07-03：单个注意力头只能突出一种关系，多种关系挤进一个 softmax 就被抹平。
   - 14-03：基线连试 4 次都不改答案，Reflexion 第 3 次成功——只多了一句反思。
   片头卡副标题同样改为钩子句（例如「235 万次前向传播，还是一次反向传播？」）。
2. **内容深度**——在机制主线之外补齐：
   - 公式与推导：链式法则逐项推导两层网络梯度、sigmoid 的 s(1−s)、缩放因子 √d_head。
   - 形状账：reshape/transpose 的前后形状、d_head = d_model / n_heads、KV 缓存的元素数换算。
   - 失效边界与工程权衡：梯度消失 0.25ⁿ、朴素扰动法的不可行、记忆腐烂与 TTL 压实、MQA/GQA/MLA 的取舍。
   - 每个数字都对应课程代码实跑输出（evidence/course-run.txt）。

## 制作与验收

流程：lesson.json + deck.ts → tools/prepare-silent.mjs（时间轴骨架）→ tools/dub.py（逐句配音、实测时长定轴）→ hypit build / get → evidence/dubbed-validation-b3.json。

每集交付：lesson.json、deck.ts、episode.json、SCRIPT.md、timing-dubbed.json、authors/dubbed.svml、runs/dubbed.svrun、assets/subtitles-dubbed.srt、evidence/course-run.txt、成片 MP4。

验收标准：1280×720 / 24 fps / H.264+AAC；时长与 timing-dubbed.json 精确一致；全片解码零错误；场景数与事件数符合档位（T-L 12/36，T-M 9/27）。
