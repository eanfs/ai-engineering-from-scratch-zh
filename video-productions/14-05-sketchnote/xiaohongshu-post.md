# Xiaohongshu post — 14-05 Self-Refine 与 CRITIC

Published 2026-12-18 07:59 +08:00 from the creator web UI (creator.xiaohongshu.com/publish/publish?from=menu&target=video).
The publish flow reached `publish/success` ("发布成功"); the note appears in 笔记管理 (new/note-manager) under 审核中
with the title below, duration 01:34 and the uploaded 3:4 cover.

- Video: `14-05-sketchnote.mp4` (94 s, 1920x1080, 24 fps)
- Cover: `xiaohongshu-cover.png` / `xiaohongshu-cover.jpg` (1080x1440, built from the 24.8 s no-subtitle still, block 2)
- Title: Self-Refine 改 4 轮，为什么还错？  (17 / 20 title units)

## Body (522 characters)

让模型写完答案，自己挑毛病、自己改，真的靠谱吗？这期视觉笔记讲透 Self-Refine 和 CRITIC。Self-Refine：同一个模型扮三个角色——生成、反馈、精修，精修前要看到全部历史，不用训练也不用工具；论文里 7 个任务平均提升约 20 分。但软肋是自评：同一套判断给自己打分，幻觉看着也很有说服力，说「没问题」不等于真的没问题。CRITIC 把反馈换成外部验证器：搜索、代码解释器、计算器、单元测试，把批判锚定在工具结果上。实跑同一个任务：Self-Refine 4 轮卡在「巴黎是德国首都」，没有收敛；CRITIC 第 1 轮抓到德国首都，第 2 轮抓到珠峰在欧洲，第 3 轮验证通过。怎么停？验证器通过，或模型说没问题再加迭代上限。小心橡皮图章：同样的提示词只会说「我看挺好」。解法是换结构不同的提示词，或者换个小模型来批判。2026 年它已经是评估器-优化器架构和输出护栏的一部分，预算 1-3 轮，再多交给人工审查。记住：自评会自欺，锚定的验证才靠得住。下一课：ToT 与 LATS。你平时会让模型自己检查答案吗？评论区聊聊。#AI #大模型 #Transformer #深度学习 #SelfRefine #CRITIC
