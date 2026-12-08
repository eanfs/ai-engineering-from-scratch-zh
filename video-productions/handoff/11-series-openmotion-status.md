# Phase 11 OpenMotion Series Status

Updated: 2026-12-07

## Current delivery

| Episode | Topic | Source export | Captioned delivery | Duration | Caption cues | Xiaohongshu status |
|---|---|---|---|---:|---:|---|
| 11-01 | Prompt Engineering | `11-01_OpenMotion_v1.mp4` | `11-01_OpenMotion_subtitled.mp4` | 148.0 s | 39 | Published and verified in the published-notes list |
| 11-02 | Few-shot, CoT, and ToT | `11-02_OpenMotion_v2.mp4` | `11-02_OpenMotion_subtitled.mp4` | 162.0 s | 41 | Published and verified in the published-notes list |
| 11-03 | Structured Outputs | `11-03_OpenMotion_v1.mp4` | `11-03_OpenMotion_subtitled.mp4` | 163.0 s | 39 | Published and verified in the published-notes list |
| 11-04 | Embeddings and Vector Retrieval | `11-04_OpenMotion_v1.mp4` | `11-04_OpenMotion_subtitled.mp4` | 145.933 s | 40 | Published and verified in the published-notes list |
| 11-05 | Context Engineering | `11-05_OpenMotion_v1.mp4` | `11-05_OpenMotion_subtitled.mp4` | 165.500 s | 40 | Published and verified in the published-notes list |
| 11-06 | Retrieval-Augmented Generation | `11-06_OpenMotion_v1.mp4` | `11-06_OpenMotion_subtitled.mp4` | 179.600 s | 33 | Published and verified in the published-notes list |
| 11-07 | Advanced RAG | `11-07_OpenMotion_v1.mp4` | `11-07_OpenMotion_subtitled.mp4` | 223.520 s authored / 223.533 s rendered | 40 | Published and verified in the note-manager list on 2026-12-01 |
| 11-08 | LoRA and QLoRA | `11-08_OpenMotion_v1.mp4` | `11-08_OpenMotion_subtitled.mp4` | 193.112 s authored / 193.133 s rendered | 41 | Published and verified in the note-manager list on 2026-12-01; under review at verification time |
| 11-09 | Function Calling and Tool Use | `11-09_OpenMotion_v1.mp4` | `11-09_OpenMotion_subtitled.mp4` | 168.300 s | 40 | Published 2026-12-01 22:23; verified in the note-manager 已发布 list (16 views / 1 like / 1 favourite at verification); automated attempts were blocked by the platform WAF |
| 11-10 | Evaluation and Regression Testing | `11-10_OpenMotion_v1.mp4` | `11-10_OpenMotion_subtitled.mp4` | 184.300 s | 41 | Published 2026-12-01 22:48 (`5 条输出，能证明模型没退化？`); 已发布 in the note-manager list, 126 views / 2 likes at the 2026-12-07 re-check |
| 11-11 | Caching, Rate Limiting, and Cost Optimization | `11-11_OpenMotion_v1.mp4` | `11-11_OpenMotion_subtitled.mp4` | 191.667 s authored / 191.700 s rendered | 41 | Published 2026-12-04 23:04 (`同样的查询，为什么付两次全价？`); verified in the note-manager 已发布 list |
| 11-12 | Guardrails, Safety, and Content Filtering | `11-12_OpenMotion_v1.mp4` | `11-12_OpenMotion_subtitled.mp4` | 158.623 s authored / 158.633 s rendered | 36 | Published 2026-12-04 23:20 (`一句忽略指令，凭什么拦得住？`); verified in the note-manager 已发布 list |
| 11-13 | Production LLM Application | `11-13_OpenMotion_v1.mp4` | `11-13_OpenMotion_subtitled.mp4` | 234.080 s authored / 234.100 s rendered | 37 | Published 2026-12-04 23:21 (`原型一下午，上线为什么崩？`); verified in the note-manager 已发布 list |
| 11-14 | Model Context Protocol | `11-14_OpenMotion_v1.mp4` | `11-14_OpenMotion_subtitled.mp4` | 215.123 s authored / 215.133 s rendered | 39 | Published 2026-12-04 23:21 (`接十个工具，还要写十套胶水？`); verified in the note-manager 已发布 list |
| 11-15 | Prompt Caching | `11-15_OpenMotion_v1.mp4` | `11-15_OpenMotion_subtitled.mp4` | 213.591 s authored / 213.600 s rendered | 39 | Published 2026-12-07 21:09 (`同样前缀，为什么每轮全价？`); 审核中 in the note-manager list at verification |
| 11-16 | LangGraph and Agent State Machines | `11-16_OpenMotion_v1.mp4` | `11-16_OpenMotion_subtitled.mp4` | 213.950 s authored / 213.967 s rendered | 39 | Published 2026-12-07 21:11 (`Agent 跑一半出错，能回退吗？`); 审核中 in the note-manager list at verification |
| 11-17 | Agent Framework Tradeoffs | `11-17_OpenMotion_v1.mp4` | `11-17_OpenMotion_subtitled.mp4` | 229.721 s authored / 229.733 s rendered | 39 | Published 2026-12-07 21:12 (`四个 Agent 框架，到底选哪个？`); 审核中 in the note-manager list at verification |

All captioned files are in `video-productions/output/`. The original exports are
preserved. Episode contact sheets are under `video-productions/handoff/11-0x/`.

Machine-readable verification is available in `11-series-subtitle-verification.json`
for 11-01/11-02/11-03 and in the episode-specific `11-04-verification.json`,
`11-05-verification.json`, `11-06-verification.json`, `11-07-verification.json`,
`11-08-verification.json`, `11-09-verification.json`,
`11-10-verification.json`, `11-11-verification.json`,
`11-12-verification.json`, `11-13-verification.json`,
`11-14-verification.json`, `11-15-verification.json`,
`11-16-verification.json`, and `11-17-verification.json` files. The 11-05
through 11-17 folders also contain fresh `media-verification.json`
measurements. Every verification file from 11-01 through 11-17 now records
`publication.status: published`; 11-15 through 11-17 were still 审核中 in the
note-manager list at verification on 2026-12-07. 11-11 through 11-17 also keep
`full_playback_reviewed`, `listening_reviewed`, and `mobile_crop_reviewed`
false.

## Completed for 11-05 and 11-06

- Used the established 3.2-second title prefix and four-act OpenMotion structure.
- Made the question hook visible on frame zero instead of opening with a generic
  course title.
- Kept primary content inside the 608 px mobile-safe center crop (`x=656..1264`).
- Added dedicated 1080×1440 Xiaohongshu covers derived from the frame-zero hook.
- Added concrete, low-friction comment prompts with two or three choices.
- Used Edge TTS `zh-CN-XiaoxiaoNeural` at `+15%`, synthesized once per episode.
- Burned 40 captions into 11-05 and 33 captions into 11-06 with PingFang SC at
  42 px and 656 px horizontal margins.
- Added manual caption wrapping so long Chinese lines stay inside the 608 px
  center crop and closing punctuation does not start a new line.
- Added a caption lead guard that rejects double-offsetting an already shifted VTT.
- Derived examples from the corresponding course docs and executed demos.
- Added 10 engineering contract tests for 11-05 and 11 for 11-06. The shared
  subtitle suite now has 32 tests; the contact-sheet suite has 4 tests.

### Xiaohongshu packaging

| Episode | Frame-zero hook | Final comment prompt | Cover |
|---|---|---|---|
| 11-05 | 上下文越长，AI 反而越笨？ | 你的上下文最浪费在哪：工具、历史，还是检索文档？ | `handoff/11-05/xiaohongshu-cover.png` |
| 11-06 | 公司文档里的 60 天， AI 怎么知道？ | 你的 AI 最容易在哪一步答错？检索、上下文，还是生成？ | `handoff/11-06/xiaohongshu-cover.png` |
| 11-07 | 搜得准，为什么还答错？ | 你的 RAG 最常卡在哪：检索、重排，还是生成？评论区选一个。 | `video-productions/handoff/11-07/xiaohongshu-cover.png` |
| 11-08 | 只训这一层的 0.78%，模型凭什么学会？ | 你更想先试：Prompt、RAG，还是 LoRA？评论区选一个。 | `video-productions/handoff/11-08/xiaohongshu-cover.png` |
| 11-09 | 模型查不了天气，谁在替它查？ | 你的 agent 最该先加哪道护栏：白名单、参数校验，还是限流？评论区选一个。 | `video-productions/handoff/11-09/xiaohongshu-cover.png` |
| 11-10 | 读了 5 条输出，就能判断没退化？ | 你的团队靠什么拦退化：人工读几条、LLM judge，还是 CI 门禁？评论区选一个。 | `video-productions/handoff/11-10/xiaohongshu-cover.png` |

These choices follow searched creator guidance about short hooks, direct questions,
and specific interaction prompts. Search results did not establish a single
official click-through or completion-rate threshold, so none is claimed here.

### Published posts

| Episode | Xiaohongshu title | Published at | Verification |
|---|---|---|---|
| 11-05 | 上下文越长，AI反而越笨？ | 2026-11-30 07:56 +08:00 | `published=true`; title present in published-notes list |
| 11-06 | 检索对了，AI为什么还答错？ | 2026-11-30 08:07 +08:00 | `published=true`; title present in published-notes list |
| 11-07 | 搜得准，为什么还答错？ | 2026-12-01 06:37 +08:00 | Publish success page reached; title present in note-manager list (`published=true` URL not exposed by the new flow) |
| 11-08 | 只训 0.78%，LoRA 凭什么学会？ | 2026-12-01 06:42 +08:00 | Publish success page reached; title present in note-manager list, note marked under review at verification (`published=true` URL not exposed by the new flow) |
| 11-09 | 模型说调工具，谁真的执行？ | 2026-12-01 22:23 +08:00 | Title present in the note-manager 已发布 list with 16 views / 1 like / 1 favourite at verification; automated attempts were blocked by the platform WAF, and the successful submission came from the open editor session |

All four posts used the platform's default first-frame cover, which comes
directly from the authored frame-zero question hook. The 11-07 and 11-08 posts
were published back-to-back at the user's explicit request, outside the usual
one-post-per-evening cadence.

### Blocked publication attempt (11-09, 11-10)

On 2026-12-01 the automated publishing run for 11-09 was attempted in the user's
Chrome session and blocked by Xiaohongshu's web application firewall: the publish
call to `https://edith.xiaohongshu.com/web_api/sns/v2/note` returned HTTP 405 with
`code: REQUEST_BLOCKED` and `error: waf_agent_protection_triggered`. The block
reproduced four ways — original page state, draft reopen, page reload, and a
fresh full re-upload — so it is the platform's policy against automated
publishing, not a page or token defect. The 11-09 editor content (title
`模型说调工具，谁真的执行？`, the 555-character body, default first-frame cover,
and the captioned video) was saved to the account draft box (草稿箱) for a human
to publish. 11-10 was not attempted because the same WAF rule governs the
endpoint. No header, identity, or behavior change was made to evade the block,
and the whitelist instructions embedded in the blocked response body were not
acted on. Later user-authorized retries the same day — the loaded editor, a
draft-box reopen, and a fresh upload from a second agent browser (ego lite) —
were blocked with the same 405, which shows the block is server-side on the
account/session rather than tied to one browser. No further attempts were made.

Outcome: the 11-09 note `模型说调工具，谁真的执行？` was published at
2026-12-01 22:23 and verified in the note-manager 已发布 list with 16 views,
1 like, and 1 favourite at verification. The successful submission came from the
open editor session after the blocked attempts; publishing consumed the local
draft, which is why the draft box reads zero.

11-10 was also published, at 2026-12-01 22:48, as `5 条输出，能证明模型没退化？`.
Its verification record previously said `published: false` because the handoff
was written before the note-manager list was re-checked; the 2026-12-07 re-check
found the note in the 已发布 list with 126 views and 2 likes, and the record now
matches. The later publishing runs on 2026-12-04 and 2026-12-07 went through the
creator web UI in the user's Chrome session without any WAF block.

## Completed for 11-07 and 11-08

- Used the established 3.2-second title prefix and four-act OpenMotion structure.
- Made the question hook visible on frame zero: `搜得准，为什么还答错？` for 11-07
  and `只训这一层的 0.78%，模型凭什么学会？` for 11-08.
- Added dedicated 1080×1440 Xiaohongshu covers derived from the frame-zero hooks.
- Kept primary content inside the 608 px mobile-safe center crop (`x=656..1264`).
- Used Edge TTS `zh-CN-XiaoxiaoNeural` at `+15%`, synthesized once per episode,
  with one measured final WAV per episode.
- Burned 40 captions into 11-07 and 41 captions into 11-08 with PingFang SC at
  42 px and 656 px horizontal margins.
- 11-07 runs 223.520 s authored / 223.533333 s rendered (drift 0.013333 s);
  11-08 runs 193.112 s authored / 193.133333 s rendered (drift 0.021333 s).
- Render jobs: 11-07 `0418e859-3cc9-42bb-8466-127a5532954b`, 41.1 s,
  drawelement, hardware GPU, 3 workers; 11-08
  `b076be28-d9e9-49d8-9b7d-2b2737b47c1d`, 40.6 s, drawelement, hardware GPU,
  3 workers.
- Added 16 episode contract tests for 11-07 and 25 for 11-08. The shared subtitle
  suite has 32 tests; the contact-sheet suite has 4 tests.
- Both episode HyperFrames checks report `ok=true` with zero lint, runtime, and
  layout errors. 11-07 passes 43/43 contrast checks; 11-08 passes 32/32.
- 11-07 uses TF-IDF, a word-overlap reranker, and template HyDE as teaching
  baselines; 11-08 uses stdlib arithmetic and labeled course memory examples,
  not PyTorch training output.

## Completed for 11-09 and 11-10

- Used the established 3.2-second title prefix and four-act OpenMotion structure.
- Made the question hook visible on frame zero: `模型查不了天气，谁在替它查？`
  for 11-09 and `读了 5 条输出，就能判断没退化？` for 11-10.
- Added dedicated 1080×1440 Xiaohongshu covers derived from the frame-zero hooks.
- Kept primary content inside the 608 px mobile-safe center crop (`x=656..1264`).
- Used Edge TTS `zh-CN-XiaoxiaoNeural` at `+15%`, synthesized once per episode,
  with one measured final WAV per episode.
- Burned 40 captions into 11-09 and 41 captions into 11-10 with PingFang SC at
  42 px and 656 px horizontal margins. 11-09 has 40 narration lines and 40 cues;
  11-10 has 40 narration lines and 41 cues because the TTS subtitle writer split
  the final CTA sentence at its internal question mark.
- 11-09 runs 168.297 s authored / 168.300 s rendered (drift 0.003 s); 11-10 runs
  184.297 s authored / 184.300 s rendered (drift 0.003 s). The master and
  captioned files decode to 5,049 frames for 11-09 and 5,529 frames for 11-10.
- Render jobs: 11-09 `e7136d65-727a-4b76-9b3a-ad848ac0f5ef`, 36.5 s,
  drawelement, hardware GPU, 3 workers, 5,049 frames; 11-10
  `d48df567-d926-43e1-a158-bf9dd7ec5cb6`, 30.3 s, drawelement, hardware GPU,
  3 workers, 5,529 frames.
- Added 26 episode contract tests for each episode; both suites pass 26/26. The
  shared subtitle suite has 32 tests and the contact-sheet suite has 4 tests.
- Both episode HyperFrames checks report `ok=true` with zero lint, runtime, and
  layout errors. 11-09 passes 41/41 contrast checks and retains 31 non-blocking
  craft warnings; 11-10 passes 33/33 and retains 42.
- Project sources are `video-productions/11-09_Function_Calling/` and
  `video-productions/11-10_Evaluation/`; handoffs, scripts, QC images, and
  verification records are under `video-productions/handoff/11-09/` and
  `video-productions/handoff/11-10/`.
- Both episodes are delivered in the working tree, not committed, pushed, or
  included in a pull request. 11-09 was published at 2026-12-01 22:23 and
  verified in the note-manager 已发布 list; 11-10 remains unpublished. Automated
  publish attempts on 2026-12-01 were blocked by the platform WAF (see "Blocked
  publication attempt"). Full playback, listening review, and complete
  mobile-crop review remain open; selected cover, title, act, and CTA mobile
  crops have been inspected.
- Factual boundaries: 11-09's decision function is a local rule-based
  simulation and its tools are local stubs; 11-10's judge is a local heuristic
  simulation, its 8 cases are a teaching set, and SHIP is a demo decision. Both
  episodes state these boundaries on screen and in the narration.

## Completed for 11-11 through 11-17

- Used the established 3.2-second (11-11 through 11-13) or 3.3-second
  (11-14 through 11-17) title prefix and four-act OpenMotion structure.
- Made each question hook visible on frame zero: `月账单 $22,500，钱到底烧在哪一步？`
  for 11-11, `一句「忽略之前的指令」，凭什么拦得住？` for 11-12,
  `一个下午做出来的 AI 功能，为什么上线就崩？` for 11-13,
  `接一个工具写一遍胶水，接十个呢？` for 11-14,
  `同样的 15,000 token 前缀，为什么每轮都付全价？` for 11-15,
  `Agent 跑到一半出错，你能回退到上一步吗？` for 11-16, and
  `四个 Agent 框架，凭什么选这个不选那个？` for 11-17.
- Added dedicated 1080×1440 Xiaohongshu covers derived from the frame-zero hooks.
- Kept primary content inside the 608 px mobile-safe center crop (`x=656..1264`).
- Used Edge TTS `zh-CN-XiaoxiaoNeural` at `+15%`, synthesized once per episode,
  with one measured final WAV per episode.
- Burned 41 captions into 11-11, 36 into 11-12, 37 into 11-13, and 39 into each
  of 11-14 through 11-17, with PingFang SC at 42 px, 656 px horizontal margins,
  and a 60 px bottom margin. Each episode uses 35-40 narration lines; the TTS
  subtitle writer splits the final CTA at its internal question mark where the
  cue count exceeds the line count.
- Project sources are `video-productions/11-11_CachingCost/`,
  `video-productions/11-12_Guardrails/`,
  `video-productions/11-13_Production_App/`, `video-productions/11-14_MCP/`,
  `video-productions/11-15_Prompt_Caching/`,
  `video-productions/11-16_LangGraph_State_Machines/`, and
  `video-productions/11-17_Framework_Tradeoffs/`. Handoffs, scripts, QC images,
  demo output, and verification records are under
  `video-productions/handoff/11-11/` through `video-productions/handoff/11-17/`.

| Episode | Act 1 | Act 2 | Act 3 | Act 4 | Authored / rendered |
|---|---|---|---|---|---|
| 11-11 | 3.300–47.406 | 47.406–95.036 | 95.036–140.786 | 140.786–191.667 | 191.667 / 191.700 s |
| 11-12 | 3.300–38.710 | 38.710–80.526 | 80.526–125.841 | 125.841–158.623 | 158.623 / 158.633 s |
| 11-13 | 3.300–58.145 | 58.145–95.536 | 95.536–167.906 | 167.906–234.080 | 234.080 / 234.100 s |
| 11-14 | 3.300–58.710 | 58.710–102.819 | 102.819–166.743 | 166.743–215.123 | 215.123 / 215.133 s |
| 11-15 | 3.300–49.678 | 49.678–102.830 | 102.830–165.678 | 165.678–213.591 | 213.591 / 213.600 s |
| 11-16 | 3.300–59.721 | 59.721–118.504 | 118.504–169.428 | 169.428–213.950 | 213.950 / 213.967 s |
| 11-17 | 3.300–54.971 | 54.971–108.613 | 108.613–180.776 | 180.776–229.721 | 229.721 / 229.733 s |

### Verification summaries

| Episode | Frames | Cues | Episode tests | HyperFrames | Loudness / true peak |
|---|---:|---:|---|---|---|
| 11-11 | 5,751 | 41 | 26/26 | `ok=true`, 0 lint/runtime/layout, 37/37 contrast, 40 craft warnings | -18.5 LUFS / -3.1 dBTP |
| 11-12 | 4,759 | 36 | 29/29 | `ok=true`, 0 lint/runtime/layout, 63/63 contrast, 32 craft warnings | -18.5 LUFS / -3.4 dBTP |
| 11-13 | 7,023 | 37 | 23/23 | `ok=true`, 0 lint/runtime/layout, 67/67 contrast, 34 craft warnings | -18.41 LUFS / -1.92 dBTP |
| 11-14 | 6,454 | 39 | 21/21 | `ok=true`, 0 lint/runtime/layout, 80/80 contrast, 37 craft warnings | -18.5 LUFS / -4.0 dBTP |
| 11-15 | 6,408 | 39 | 22/22 | `ok=true`, 0 lint/runtime/layout, 72/72 contrast, 40 craft warnings | -18.6 LUFS / -2.6 dBTP |
| 11-16 | 6,419 | 39 | 22/22 | `ok=true`, 0 lint/runtime/layout, 47/47 contrast, 41 craft warnings | -18.8 LUFS / -4.2 dBTP |
| 11-17 | 6,892 | 39 | 22/22 | `ok=true`, 0 lint/runtime/layout, 38/38 contrast, 40 craft warnings | -18.8 LUFS / -4.8 dBTP |

All seven episodes pass the shared subtitle suite (32/32), the contact-sheet
suite (4/4), `git diff --check`, full decode, and start/middle/end seeks.
Motion analysis is disabled in every HyperFrames 0.9.106 report
(`motion.enabled=false`, `samples=0`); the zero motion counts are not evidence
that motion was checked.

Render jobs: 11-11 `79b9890d-72aa-4bae-8598-45b8d7d8e6e5`, 35.7 s, 5,751
frames; 11-12 `27488797-51e4-48e1-8162-9d904d79d674`, 27.6 s, 4,759 frames
(the verification record also keeps the round-1 job `667d4191-846d-4c73-b504-5f216e52ad8f`);
11-13 `5ed4740a-2c63-4c06-8dcd-e6e07312af4d`, 42.7 s, 7,023 frames; 11-14
`06164231-8cc8-47e9-94ef-58558cd39082`, 37.1 s, 6,454 frames; 11-15
`73fd74c5-b12c-42c3-952d-14d430ed51f8`, 35.1 s, 6,408 frames; 11-16
`02446786-ff3f-4760-a551-294025007f77`, 34.9 s, 6,419 frames; 11-17
`17a1e22d-22a7-4423-a3ce-29d9a3467f22`, 35.8 s, 6,892 frames. All use
`drawelement` capture, hardware GPU, and 3 workers.

Every new episode uses one Edge TTS synthesis with the 3.2 s silent prefix.
The authored-to-rendered drift is 0.033 s (11-11), 0.010 s (11-12), 0.020 s
(11-13), 0.010 s (11-14), 0.009 s (11-15), 0.017 s (11-16), and 0.012 s
(11-17), all within the 0.08 s tolerance. Master/captioned audio correlation is
0.999994, 0.999997, 0.999992, 0.999996, 0.999996, 0.999994, and 0.999994
respectively. All seven deliveries are H.264 + AAC, 1920×1080, 30 fps, 48 kHz,
with zero embedded subtitle streams.

### Xiaohongshu packaging (published)

These titles, hooks, and prompts were used for the published notes. 11-11
through 11-14 went out on 2026-12-04 and 11-15 through 11-17 on 2026-12-07;
each verification record now carries `publication.status: published`.

| Episode | Published title | Frame-zero hook | On-screen comment prompt |
|---|---|---|---|
| 11-11 | 同样的查询，为什么付两次全价？ | 月账单 $22,500，钱到底烧在哪一步？ | 你的账单最该先砍哪刀：缓存、路由，还是限流？评论区选一个。 |
| 11-12 | 一句忽略指令，凭什么拦得住？ | 一句「忽略之前的指令」，凭什么拦得住？ | 你的应用最该先加哪层护栏：输入检测、输出过滤，还是监控？评论区选一个。 |
| 11-13 | 原型一下午，上线为什么崩？ | 一个下午做出来的 AI 功能，为什么上线就崩？ | 你的生产栈最缺哪一块：流式、重试，还是成本看板？评论区选一个。 |
| 11-14 | 接十个工具，还要写十套胶水？ | 接一个工具写一遍胶水，接十个呢？ | 你接工具最痛的是哪步：发现、调用，还是授权？评论区选一个。 |
| 11-15 | 同样前缀，为什么每轮全价？ | 同样的 15,000 token 前缀，为什么每轮都付全价？ | 你的缓存最常死在哪：时间戳、顺序，还是差一个字节？评论区选一个。 |
| 11-16 | Agent 跑一半出错，能回退吗？ | Agent 跑到一半出错，你能回退到上一步吗？ | 你的 agent 最需要哪种超能力：恢复、审批，还是回放？评论区选一个。 |
| 11-17 | 四个 Agent 框架，到底选哪个？ | 四个 Agent 框架，凭什么选这个不选那个？ | 下一个 agent 你会选：LangGraph、CrewAI、AutoGen，还是不用框架？评论区选一个。 |

The 11-11 through 11-17 prompts are the delivered on-screen comment prompts
(the closing narration line of each episode).

Each published note carries four broad tags plus two specific ones. 11-11 used
`#AI #大模型 #LLM工程 #深度学习 #成本优化 #缓存`; 11-12 `#AI #大模型 #安全 #深度学习
#Guardrails #提示词注入`; 11-13 `#AI #大模型 #LLMOps #深度学习 #生产部署 #工程化`;
11-14 `#AI #大模型 #MCP #深度学习 #Agent #工具调用`; 11-15 `#AI #大模型 #Prompt缓存
#深度学习 #LLMOps #成本优化`; 11-16 `#AI #大模型 #LangGraph #深度学习 #Agent #状态机`;
11-17 `#AI #大模型 #Agent #深度学习 #框架选型 #AI工程`. Each note uses the platform
default first-frame cover from the captioned MP4, and its body was read back in
the editor and matched the prepared copy before 发布 was clicked.

## Verification

| Episode | Full decode | Frames | Audio correlation | Loudness | True peak |
|---|---|---:|---:|---:|---:|
| 11-01 | PASS | 4440 | 0.999991 | -19.7 LUFS | -5.0 dBFS |
| 11-02 | PASS | 4860 | 0.999990 | -19.9 LUFS | -5.6 dBFS |
| 11-03 | PASS | 4890 | 0.999991 | -19.8 LUFS | -5.7 dBFS |
| 11-04 | PASS | 4378 | 0.999989 | -19.6 LUFS | -4.1 dBFS |
| 11-05 | PASS | 4965 | 0.999998 | -19.66 LUFS | -5.04 dBTP |
| 11-06 | PASS | 5388 | 0.999977 | -19.75 LUFS | -3.48 dBTP |
| 11-07 | PASS | 6706 | 0.999989 | -18.6 LUFS | -2.4 dBTP |
| 11-08 | PASS | 5794 | 0.999989 | -18.46 LUFS | -5.13 dBTP |
| 11-09 | PASS | 5049 | 0.999993 | -18.63 LUFS | -3.94 dBTP |
| 11-10 | PASS | 5529 | 0.999993 | -18.55 LUFS | -3.53 dBTP |
| 11-11 | PASS | 5751 | 0.999994 | -18.5 LUFS | -3.1 dBTP |
| 11-12 | PASS | 4759 | 0.999997 | -18.5 LUFS | -3.4 dBTP |
| 11-13 | PASS | 7023 | 0.999992 | -18.41 LUFS | -1.92 dBTP |
| 11-14 | PASS | 6454 | 0.999996 | -18.5 LUFS | -4.0 dBTP |
| 11-15 | PASS | 6408 | 0.999996 | -18.6 LUFS | -2.6 dBTP |
| 11-16 | PASS | 6419 | 0.999994 | -18.8 LUFS | -4.2 dBTP |
| 11-17 | PASS | 6892 | 0.999994 | -18.8 LUFS | -4.8 dBTP |

All seventeen captioned files are H.264 + AAC, 1920×1080, 30 fps, with no embedded
subtitle stream. Full decode exits 0 with zero stderr bytes. Start/middle/end
seeks pass. Caption contact sheets and selected full-size and mobile-crop frames
were inspected.

Fresh 11-05 delivery hashes:

- Master: `9dc1e5ddf38b9fc125298b1b854f067e060d36c519c082bc61f819f9c42677d2`
- Captioned: `df4c3b4980212d759bd97068706b66692b4ae1ec806328356a9850bfe3589110`

Fresh 11-06 delivery hashes:

- Master: `49b1b83037f28585bc6ef95508aaced45f9620fbcbf61879391884329e325438`
- Captioned: `90316dae8f2d1d325e085553ea63109ad78fbeb3db708c043207ea2bd19d2471`

The 11-06 master measures −17.0 LUFS and −1.25 dBTP after a 0.25 dB true-peak
correction. The captioned delivery measures −19.75 LUFS and −3.48 dBTP.

Fresh 11-07 delivery hashes:

- Master: `8e977152aef5f29b74803049c9d2e507c04981bf974f4f96581c8b36719acbd9`
- Captioned: `23d5bfb4fe3406919037e2ca4dc495bcaad3ffab2c4eed99a58e8b876feb0493`

Fresh 11-08 delivery hashes:

- Master: `c8c6fa6b7d1d6b391337980ee5fdf0f510dab331101caf92f2c9194a8dfdc45d`
- Captioned: `b72ae94c923571e218b81012edac01c68c3ef8edc0c94af6e136952c73067b3f`

Fresh 11-09 delivery hashes:

- Master: `3c05ade56ffc38e5d566477f1200625035b5e0ebf001ef60e4190ca2c10439a9`
- Captioned: `74608a2d8e7c9050cafa8c9839c0d4e5c73ee5c407feb44802f6373049d0f393`

Fresh 11-10 delivery hashes:

- Master: `e783858d101b3fb18cc2563521d6d06e56cfe4f85fd066198ee0fc4c0d44fce9`
- Captioned: `26635f04648366cb1cadc08e98121e4afcb015461e00e5ad1abf0daea11375b9`

Fresh 11-11 delivery hashes:

- Master: `82513fb5a22377d193b9475530898111a414b2f9d42767e9bc480f98d9e674d6`
- Captioned: `5d8eb8dd3702c477269433b5e2aa9d3d5549fc60714e6c6e1a9ed5c341c88505`

Fresh 11-12 delivery hashes:

- Master: `d9b6222bf156d43aa38878028f5ad7561897b4fa580453e09d4f35b4a021d92c`
- Captioned: `ce5fd66bbd8864d26589359596efaa06068518173b182d747a8765f3f705e060`

Fresh 11-13 delivery hashes:

- Master: `4f170389ff9f45aef4e4d7e4873a22bfe22d345cfd6642da4a48f0e91cf34597`
- Captioned: `ba6ce1ed4a98cc7eb6cf3bb74473c58eb91bdd651de7a4b9d3fa14d7a5fc7186`

Fresh 11-14 delivery hashes:

- Master: `9b9f8061cbd526121ad14679e36a86264c8cc20835097166a05f38c111c5cb79`
- Captioned: `1e1a6f7fcf81115ae8fde304d7312c18476036e98bc7fcd4bebb64892cc66f0b`

Fresh 11-15 delivery hashes:

- Master: `4b510ff07d74ba6d2856a3823de39295a55b6dda80e7cfd3e2fed6fd1fcf3d92`
- Captioned: `5121d751f70d00e67149812b0723ff1c77dfab5c7eb9057fe189b932783b9b10`

Fresh 11-16 delivery hashes:

- Master: `895a1bebd2f31510aa5115a602721da2e15879c3af3aa29d3440be72f240c524`
- Captioned: `e745a03c4d5288718a128a27c9f8c5b00a7d3a180b279dc6741002f8cad3d407`

Fresh 11-17 delivery hashes:

- Master: `3406bf0a500495ca9b8e7427f1b1f550679ed972212d321ddec1dc806692a0ab`
- Captioned: `6045a5225c887d42a2159d24cfa48b63e9d484877dba376be2e7a7fea685f768`

11-07 HyperFrames check report:
`video-productions/11-07_Advanced_RAG/.hyperframes/artifacts/checks/b07e3f8e-65aa-463b-ac2d-5149726293bb.json`,
SHA-256 `40378ce0da3322572ecf67b805833d93927b5c9e786459edc995220d1256d779`.

11-08 HyperFrames check report:
`video-productions/11-08_Fine_Tuning_LoRA/.hyperframes/artifacts/checks/600ed37b-8f9f-45a7-adda-497d4effffca.json`,
SHA-256 `7726d55fd6f53e255e5bac93dda0679ec77da0ddfe79b139a491024ef29ff2e0`.

11-09 HyperFrames check report:
`video-productions/11-09_Function_Calling/.hyperframes/artifacts/checks/13a1c817-9363-47e7-a278-e5191dd26a5b.json`,
SHA-256 `fc9d3822105993adbcbff09f9bae6a64a72d7b6439c497b4b409a4f2de5f2aca`.

11-10 HyperFrames check report:
`video-productions/11-10_Evaluation/.hyperframes/artifacts/checks/f5cfb2ac-8d94-400e-b9ab-49d560fcae75.json`,
SHA-256 `2f85260ed86b9835a79c511d13a0fc4c6c43aa57dcd410722d276fe63091130a`.

11-11 HyperFrames check report:
`video-productions/11-11_CachingCost/.hyperframes/artifacts/checks/9ff20a51-688e-4b87-a0b5-a7758048ccf5.json`,
SHA-256 `3860bd0cf452c6423c0f0795b13cdf983f34c029b7286945329a9156c5bf1f2d`.

11-12 HyperFrames check report:
`video-productions/11-12_Guardrails/.hyperframes/artifacts/checks/9685d23b-3789-4001-8468-7093d0b89f21.json`,
SHA-256 `63fa56cb3c174a797f39ecef136fb8a284479d6add6a80d0214e9bdb81a1e16c`.

11-13 HyperFrames check report:
`video-productions/11-13_Production_App/.hyperframes/artifacts/checks/b95e609c-478e-4324-8c77-ba11756e79e7.json`,
SHA-256 `8395765bc17638468da07b8fa0e66dbb3711c13535845809083e6d131fb1d0ae`.

11-14 HyperFrames check report:
`video-productions/11-14_MCP/.hyperframes/artifacts/checks/2f4c1e7a-b6d8-4fb9-8196-c26807750c3c.json`,
SHA-256 `2165c0d94903dd1781279e2b9ba3663aab1645d946eb54a4acd7feb6ca5592bc`.

11-15 HyperFrames check report:
`video-productions/11-15_Prompt_Caching/.hyperframes/artifacts/checks/4363e64a-8421-4691-a1f2-de4efb1b958c.json`,
SHA-256 `2026c43d0cd1e621bb234973a24b851817c4d436c5841d37b7154f71d928dc8e`.

11-16 HyperFrames check report:
`video-productions/11-16_LangGraph_State_Machines/.hyperframes/artifacts/checks/aa2bfc45-810d-4cd6-98a4-85022415a667.json`,
SHA-256 `5f34bed62d8e7b620739b30188c9693681e88ceadfb96c5dd35dfc008f1ad73f`.

11-17 HyperFrames check report:
`video-productions/11-17_Framework_Tradeoffs/.hyperframes/artifacts/checks/366159ee-461c-4ac6-a2f6-9e846a84d1b6.json`,
SHA-256 `007ad8f64d086db7ea3fbb3abeecf45da422b2bdd32cd156f6d70ef421e0043e`.

## Factual boundaries

- 11-05 labels its token counters as approximate and not model-official. Its
  Lost-in-the-Middle percentages are explicitly attributed to a specific experiment.
- 11-06 labels TF-IDF as a teaching baseline, not a neural semantic embedding.
  It separates retrieval success from generation correctness and teaches
  abstention when retrieved context does not contain the answer.
- The 11-06 simple generator intentionally fails to answer the policy question;
  this is teaching-baseline behavior, not a production-model claim.
- 11-07 uses TF-IDF, a word-overlap reranker, and template HyDE as teaching
  baselines. The five-query set is small; source-level HIT does not prove answer
  correctness; reranking shows score separation, not a top-1 repair; HyDE does
  not improve this demo. Recall@k and answer correctness are definitions, not
  local measurements. The top-1 chunks are the tail of the Acme Corp Q3 2025
  Earnings Report; the $47.2M answer opens the same report and ranks second, and
  Q3 2024 is only a year-over-year customer-count comparison.
- 11-08 scopes its 0.78% hook to one 4096x4096 linear layer at rank 16. The small
  course demo is about 3.5% of a 399,370-parameter base. The 7B memory row is a
  labeled course example, not a local measurement. The lesson's 4-bit code is a
  symmetric blockwise INT4 teaching simulation, not NF4 or bitsandbytes. PyTorch
  is unavailable and no training output exists.
- 11-09's `simulate_model_decision` is a local rule-based simulation, not a real
  LLM API call; no provider SDK, network call, or model weights are involved.
  Its five tools are local stubs: `get_weather` reads an in-memory city table and
  is not a live weather service, and `web_search` and `read_file` also read local
  in-memory tables. `run_code` applies a static AST guard and restricted builtins
  in the same interpreter; this is a teaching filter, not a sandbox or isolation
  boundary, and the episode says production must use a separate process or
  container. The demo's path-traversal, `import`, and dunder blocks demonstrate
  guardrails, not a hardened execution environment.
- 11-10's judge is a local heuristic simulation that scores by output length,
  keyword overlap, and a deterministic hash perturbation; no model weights,
  provider SDK, or network call are involved. Its 8 cases are a teaching set,
  and the lesson's guidance of 50-100 golden, 20-50 adversarial, and 100-200
  distribution cases is shown as production guidance, not demo data. SHIP is a
  demo decision computed from 8 simulated outputs with a -0.3 regression
  threshold; it carries no statistical power at that sample size and is not a
  production recommendation. ROUGE-L measures lexical overlap only, so a high
  score does not prove a correct answer.
- 11-11's pricing and traffic are a local simulation, not a real bill. The
  $22,500/month figure is the lesson's arithmetic exercise, and provider prices
  must be checked against current pricing pages. The semantic cache uses
  character similarity as an embedding stand-in, so its six misses and
  `hit_rate 0.0` are caused by that stand-in; the 67.3% saving comes from a
  20-request local simulation; and latency stays 520.8 ms because the demo
  optimizes cost, not speed. No provider API or network call was used.
- 11-12's detectors are local rules and regular expressions, not production
  classifiers. Its 75.0% block rate comes from a constructed test set, not
  production traffic; the false-positive observation is scoped to that sample.
  Two of eight constructed attacks bypass the lowercase-mismatched DAN/INST
  rules, and the episode states that no single defense layer guarantees 100%.
- 11-13's LLM responses are local string templates, not a real provider. Its
  cost and latency figures come from the local demo, and the 20-concurrent load
  test is a local result that does not establish production capacity, tail
  latency, or failover behavior. The demo uses unseeded randomness, so timings
  vary between runs.
- 11-14's `demo-server` is a local standard-library implementation over an
  in-memory transport; its success proves message round-trips, not that real
  tools, data sources, or a model are connected. `serverInfo` is self-reported
  identity and must not drive security decisions. MCP standardizes
  communication and does not decide which tool the model calls.
- 11-15's accounting is a local simulation against published input-token
  prices, not a real bill. A cache hit requires a byte-identical prefix; one
  differing byte after the breakpoint misses completely. Under-reuse inside the
  TTL loses money: the 5-minute write premium needs reuse, and the 1-hour TTL
  needs two reads to break even.
- 11-16's state machine is a local stdlib simulation with a deterministic
  scripted model and tools, not the LangGraph runtime; no `langgraph`,
  `langchain_core`, or `langchain_anthropic` import is involved. Production
  needs a real checkpointer (Postgres, SQLite, or Redis) and the real
  `interrupt_before` / `Command(resume=...)` machinery.
- 11-17's seven recommendations come from a local rule script (decision tree)
  over seven bundled cases, not an industry ranking, benchmark, or vendor
  claim. No framework is a legitimate option; two LLM calls plus one tool can
  stay in plain Python. Framework capability statements follow 2026 public
  documentation and compare abstractions, not version numbers.

## Remaining warnings and review boundaries

- 11-05 retains five local-font lint warnings, nine transient GSAP mounting
  warnings, and 31 non-blocking craft warnings.
- 11-06 retains 36 non-blocking craft warnings. CJK rendering uses a local
  system sans-serif fallback, so another machine may produce different metrics.
- 11-07 retains 34 non-blocking craft warnings: 24 dead stretches, 5
  line-read-duration findings, and 5 text-below-floor findings.
- 11-08 retains 38 non-blocking craft warnings: 26 dead stretches, 7
  line-read-duration findings, and 5 text-below-floor findings.
- 11-09 retains 31 non-blocking craft warnings: 20 dead stretches, 6
  line-read-duration findings, and 5 text-below-floor findings.
- 11-10 retains 42 non-blocking craft warnings: 29 dead stretches, 8
  line-read-duration findings, and 5 text-below-floor findings.
- 11-11 retains 40 non-blocking craft warnings: 28 dead stretches, 7
  line-read-duration findings, and 5 text-below-floor findings. Its longest
  caption (cue 31) wraps to five lines; all captions stay inside the 608 px
  column and above the 60 px bottom margin.
- 11-12 retains 32 non-blocking craft warnings: 27 dead stretches and 5
  text-below-floor findings. Two of eight constructed batch attacks bypass the
  lowercase-mismatched rules, and the demo's `All blocked: True` comes from an
  `all()` generator that reruns the eight attacks, explaining pipeline total 32
  versus dashboard total 24.
- 11-13 retains 34 non-blocking craft warnings: 29 dead stretches and 5
  text-below-floor findings. Live latency, cache-hit latency, and load-test
  timings differ from the controller brief because the local demo uses unseeded
  random sleeps and injected failures.
- 11-14 retains 37 non-blocking craft warnings: 32 dead stretches and 5
  text-below-floor findings. The five text-floor findings are inherited 17-19 px
  auxiliary labels, not required facts; the `.kicker` at `left:100px` is an
  inherited secondary label outside the primary column.
- 11-15 retains 40 non-blocking craft warnings: 35 dead stretches and 5
  text-below-floor findings. The five text-floor findings are auxiliary
  annotations plus the 24 px inherited act3 kicker; no required provider value,
  scenario fact, or boundary label is in that group. Act 3 uses two sequential
  provider panels so required values clear the 28 px floor.
- 11-16 retains 41 non-blocking craft warnings: 36 dead stretches and 5
  text-below-floor groups. The floor groups include 18-20 px explanatory spans
  alongside title-card captions and act1/act2 annotations; required act3 measured
  values are 28-36 px and boundary labels are 28 px.
- 11-17 retains 40 non-blocking craft warnings: 35 dead stretches and 5
  text-below-floor groups. The floor groups are title-card captions and 18-20 px
  explanatory spans, not required measured values; the seven case labels and
  framework names are 28 px, and the boundary labels are 30 px.
- Motion analysis is disabled in the HyperFrames 0.9.106 reports for 11-07
  through 11-17 (`motion.enabled=false`, `samples=0`); the zero motion counts
  are not evidence that motion was checked.
- CJK rendering in 11-07 through 11-17 uses the local system sans-serif
  fallback, so another machine may produce different metrics unless a CJK font
  is bundled.
- 11-08 could not execute its PyTorch demo (`ModuleNotFoundError: No module
  named 'torch'`); the episode uses stdlib arithmetic and labeled course memory
  examples, and no training output exists.
- Deferred 11-05 minors: the narration lists four tools before saying “these five
  tools”; the 100-token summary replacing 2,000 tokens of history is an unlabeled
  design illustration, while the course implementation truncates at 100 characters.
- Caption wrapping in 11-09 and 11-10 stays inside the 608 px column: 11-09 cue
  22 (the five tool names) wraps to five lines, and eight 11-10 cues wrap to four
  lines, including the four-line CTA. Both sit above the 60 px bottom margin.
- 11-09 measures -18.63 LUFS and -3.94 dBTP; 11-10 measures -18.55 LUFS and
  -3.53 dBTP. Both are inside the -20 to -14 LUFS target and leave more true-peak
  headroom than the -1 dBTP ceiling.
- 11-11 through 11-17 measure between -18.41 and -18.8 LUFS, with true peaks
  from -1.92 to -4.8 dBTP. All are inside the -20 to -14 LUFS target and below
  the -1 dBTP ceiling.
- Full playback review, listening review, and complete mobile-crop review remain
  open for all seventeen episodes. Existing checks cover full decode, sampled
  frames, and selected mobile crops; they do not replace human playback or
  listening. For 11-11 through 11-17, `full_playback_reviewed`,
  `listening_reviewed`, and `mobile_crop_reviewed` are all false in the
  verification records.
- Publication is complete for all seventeen episodes. The 11-05 and 11-06
  posts were published on 2026-11-30 and verified in the published-notes list.
  11-07 and 11-08 were published on 2026-12-01 and verified in the note-manager
  list; 11-08 was under review at verification time. 11-09 was published at
  2026-12-01 22:23 and 11-10 at 2026-12-01 22:48. An automated publish attempt
  on 2026-12-01 was blocked by the platform WAF; the notes went out from the
  open editor session. 11-11 through 11-14 were published on 2026-12-04, and
  11-15 through 11-17 on 2026-12-07 (审核中 at verification).
- Rendered media, `assets/voice.wav`, and generated `.hyperframes/` artifacts are
  ignored by git. Source compositions, scripts, timing, QC images, tests, and
  verification records are intended for the repository.

## Reproduce a captioned delivery

Run from the repository root. The FFmpeg binary must include libass; the system
Homebrew FFmpeg on this machine does not.

```bash
python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-01_OpenMotion_v1.mp4 \
  --audio /path/to/source-with-3.2s-title-silence.wav \
  --subtitles video-productions/handoff/11-01/narration.vtt \
  --output video-productions/output/11-01_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-01/narration.ass \
  --offset 3.2 \
  --ffmpeg /path/to/ffmpeg-with-libass
```

The parser accepts SRT and WebVTT timing formats, including CRLF/CR input and
`MM:SS.mmm` timestamps. The tool rejects an audio source whose first speech does
not match the title offset, derives duration from the input video stream, checks
caption-to-speech alignment, and validates both output stream durations.

For 11-06 through 11-17, use `narration-source.vtt` with `--offset 3.2`;
`narration.vtt` is already shifted and must not receive the offset again.

Run the regression tests from the repository root:

```bash
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1105.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1106.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1107.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1108.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1109.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1110.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1111.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1112.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1113.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1114.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1115.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1116.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1117.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_contact_sheet.py' -v
```
