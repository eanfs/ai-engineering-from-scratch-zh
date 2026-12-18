# FACTS · 14-06 工具调用流水线

影片里出现的每个数字与断言，及其来源。

| 片中的说法 | 出处 | 原文 |
|---|---|---|
| Toolformer 用自监督工具标注，只在工具结果能降低下一 token 损失时保留调用 | 本课 docs/zh.md · Toolformer 一节；arXiv:2302.04761 | 「对每个候选，执行它。只有在『带上工具结果』能降低下一个 token 的损失时才保留这条标注。」 |
| BFCL V4：agentic 40%、多轮 30%、live 10%、non-live 10%、幻觉 10% | 本课 docs/zh.md · BFCL V4 一节；gorilla.cs.berkeley.edu | 「Agentic（40%）…… Multi-Turn（30%）…… Live（10%）…… Non-Live（10%）…… Hallucination（10%）」 |
| 2026 年的难点是记忆、动态决策、长跨度工具链 | 本课 docs/zh.md · BFCL V4 一节 | 「失败集中在记忆……动态决策……长跨度链……以及幻觉检测」 |
| 参数校验：类型强制转换、枚举、必填字段、格式 | 本课 docs/zh.md · 参数校验一节 | 「类型强制转换……枚举校验……必填字段……格式校验」 |
| 并行调用靠 tool_use_id 关联结果 | 本课 docs/zh.md · 并行工具调用一节 | 「每个结果作为一个 tool_result 块返回，按 tool_use_id 关联」 |

## 简化（画面是比喻，不是字面实现）

- 影片把工具注册与分派画成一栋收信/分拣楼：目录 = 地址台，校验 = 检查台，沙箱 = 围栏车间，结果 = 回执。这是结构比喻，不代表真实 API 的物理形态。
- 片中「4 被压成整数」「in_progress 被枚举筛拦下」对应 code/main.py 的真实行为：`multiply(a="4", b=5)` 被强制转换并成功，`classify(status="in_progress")` 返回枚举错误，未知工具 `subtract` 返回 unknown tool。