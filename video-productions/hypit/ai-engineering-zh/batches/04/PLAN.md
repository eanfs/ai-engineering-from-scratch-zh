# 第四批：07-04 与 14-04

日期：2026-10-19。用户要求：**暂停 03 系列，只做 07 与 14**。
07 采用大画布（Hypit 管线），14 采用 skills/dashi-animationstyle 手绘笔记。

| 集号 | 主题 | 管线 | 场景 / 事件 | 成片 | 验收 |
|---|---|---|---|---|---|
| 07-04 | 位置编码（Sinusoidal / RoPE / ALiBi） | Hypit 大画布 + 伪 3D | 12 / 36 | 362 秒，1280×720，7.28 MB | validate-delivery.py 07-04 silent-v1 通过 |
| 14-04 | Tree of Thoughts 与 LATS | dashi 手绘笔记 | 9 / 27 | 214.2 秒，1920×1080，18.1 MiB | 确定性 3/3，抽帧通过 |

## 07-04 · Hypit 大画布

- 讲稿 12 场 36 句、1710 字；prepare-silent.mjs 按 5 字/秒推算 362 秒（T-L 档内）。
- deck：12 场面板在 4400×3400 世界坐标上蛇形排布，spotifyCamera 平移巡览。
- **3D 空间效果**：isoBox（前面 + 顶面 + 右侧面 + 落影）、isoHeat（斜投影热力网格，s04 正弦频率）、背景透视网格（每场 k.back()）。
- **镜头**：local.z 全局拉近到 0.80–0.92（原 0.70–0.82），move.lead=0.60、wideFactor=0.88、开场机位下压 60。
- 数字全部来自 code/main.py 实跑：RoPE gap=2 的四组点积 −6.530165、base 缩放 1.3312/1.3686/1.3888、ALiBi 斜率 0.25/0.0625/0.0156/0.0039。

## 14-04 · dashi 手绘笔记

- 讲稿 9 场 27 句、1221 字；口播 212.9 秒（edge-tts，+15%）。
- 代码在父仓库 video-productions/14-04_ToT与LATS/（scenes_1.js s01–s05、scenes_2.js s06–s09 + 镜头入口）。
- **3D 空间效果**：isoBox 落影、bar3d 圆柱（椭圆底 + 侧面）、node3d 圆盘节点、s03 树的地面透视网格。
- **镜头**：5 处场内推拉（s03 树、s04 对比、s05 MCTS、s07 对比、s09 拉远收束），全部只改缩放、中心保持在 (960, y0+430)，避免把标题切出画面。
- 数字来自 code/main.py 实跑：ToT 152 次展开 / 价值 −0.030；LATS 286 次展开 / 价值 0.000。

## 修复记录（代码 review 发现）

| 问题 | 表现 | 修法 |
|---|---|---|
| forEach 里用 continue | 页面语法错误，整页不渲染 | 改 return |
| 局部 const Sk = ... 遮蔽全局 Sk 类 | TDZ 报错 Cannot access 'Sk' before initialization | 局部变量改名 G0 |
| writeText 的 times 只传前缀字符串 | 长句只显示前几个字（如「任务够难」只显示 4 字） | 用完整字符串生成字级时间，共修 11 处 |
| 场内镜头横移 | 画面偏左、标题被切 | 只做推拉（z），中心不动 |

## 待办

- 07-04 目前是静音版（audio: false）。要配音需走内网 CosyVoice：python3 tools/dub.py 07-04 --backend cosy，再 hypit build runs/dubbed.svrun。
- validate-delivery.py 的 version 白名单仍只有 silent-v1 / silent-v2，配音版仍需手工 ffprobe 核对。

## 第二轮：剧本 review（封面 / 回顾 / 提问 / 钩子 / 互动）

用户要求五个结构要素，两集按同一骨架重排：

| 要素 | 07-04 位置编码 | 14-04 ToT 与 LATS |
|---|---|---|
| 封面 | Hypit 标题卡（既有），副标题即钩子「没有它，注意力对顺序一无所知」 | 新增 s01 封面场：3D 大卡片 + 标题 + 副标题 + 橙色提问 |
| 钩子 | s01 打乱的 the cat sat on the mat | s01 封面提问「为什么 4% 能变成 74%？」 |
| 先提出问题 | s01 句末改为「注意力怎么知道谁在前、谁在后？」 | s01 句 2 直接提问，s02 才给 Game of 24 数据 |
| 视频回顾 | s11 改为「回顾：三种方案」，配合相机 recap 扫 s03→s04→s09 | s10 改为「回顾 + 互动」，首句回顾 ToT/MCTS |
| 互动反馈 | s12 邀请「评论区报出你的模型用哪种方案」，画面右下角同步提示 | s10 句 3「你的任务值得开搜索吗？在评论区说说你的判断」 |

14-04 场景数 9 → 10（新增封面场），音频重录（30 句 230.4 秒）；07-04 仍 12 场，时长 361 秒。

