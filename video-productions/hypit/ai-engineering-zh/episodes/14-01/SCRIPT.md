# 14-01 Agent 循环：制作说明

- 课程源：`phases/14-agent-engineering/01-the-agent-loop/docs/zh.md`
- 实验源：`phases/14-agent-engineering/01-the-agent-loop/code/main.py`
- 课程目录最近提交：`7f343576d4dee5c1dfea2b2f41230cbe4aebc507`
- 参考图形实现（只读）：`hypit-productions/self-attention-whiteboard/packages/whiteboard/src/render.ts`
- 参考讲稿密度（只读）：`hypit-productions/self-attention-whiteboard/lesson.json`
- 规格：T-M，9 场景，27 个渐进事件；每场 3 句、126–137 字，目标 180–240 秒。
- 当前交付采用无配音视频方案。讲稿保留供后续 `172.16.12.71` 本地模型接入；不调用音频服务。临时时间轴由主代理生成，目标时长不是实测语音时长。

## 内容与图形依据

| 场景 | 课程小节 | 图形表达与证据边界 |
|---|---|---|
| s01 | 问题背景 | 从问答转向计算、保存、核验的执行链，首场提出问题。 |
| s02 | 核心概念 | 观察、决策、行动闭环；工具结果写入历史，再进入决策。 |
| s03 | ReAct：标准格式 / main.py | 三列执行轨迹；18.0 与 138.0 来自本地运行。思考字段为确定性脚本。 |
| s04 | 原生推理 | 两种推理表达汇入相同执行回传路径；不宣称供应商状态跨协议兼容。 |
| s05 | 五大要素 | 用 mechanismPanel 连接缓冲区、注册表、格式化、停止和预算，决策器是中心连接点。 |
| s06 | ToolRegistry.dispatch | 名称和参数分派，成功和错误均回流；错误输入可读不代表自主恢复。 |
| s07 | 为什么循环无处不在 | 最小循环外围接检查点、角色和追踪，不逐一断言框架实现。 |
| s08 | 2026 年的坑 / AgentLoop.run | 数据授权边界、错误核验、预算截断；max_turns=2 的真实实验返回 budget exhausted。 |
| s09 | 动手构建 / 关键术语 | summaryStrip 收束观察、思考、行动、再观察；显式 finish 与预算耗尽是两条退出路径。 |

## 实验与验证

`evidence/real-code-output.txt` 保存课程程序完整输出，以及预算耗尽、未知工具、错误参数、除零错误的确定性断言结果。默认演示完成五次工具调用，返回含税总价 138.0；注意程序保存的是原价和税额，未宣称已保存最终总价。

已加载真实共享引擎并通过 `assertDeck`：9 场景、27 句，每场 beat 0、1、2 均有图元，camera.local.z 为 9 项。所有图形文字字号至少 26；图形区域位于 x=115..1155、y=105..519。标题来自 lesson.json，由 deck.ts 在每场 x=100、y=30 显式绘制，并附绿色下划线。

仅验证离线教学实现；ToyLLM 不根据观察动态生成决策，未接入真实 provider。未产生音频，未独立声称最终视频已通过浏览器或全片验收；这些由主代理完成。
