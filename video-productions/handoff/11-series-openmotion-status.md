# Phase 11 OpenMotion Series Status

Updated: 2026-12-01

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
| 11-10 | Evaluation and Regression Testing | `11-10_OpenMotion_v1.mp4` | `11-10_OpenMotion_subtitled.mp4` | 184.300 s | 41 | Delivered; not published (same WAF block governs the endpoint; not attempted) |

All captioned files are in `video-productions/output/`. The original exports are
preserved. Episode contact sheets are under `video-productions/handoff/11-0x/`.

Machine-readable verification is available in `11-series-subtitle-verification.json`
for 11-01/11-02/11-03 and in the episode-specific `11-04-verification.json`,
`11-05-verification.json`, `11-06-verification.json`, `11-07-verification.json`,
`11-08-verification.json`, `11-09-verification.json`, and
`11-10-verification.json` files. The 11-05 through 11-10 folders also contain
fresh `media-verification.json` measurements.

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
draft, which is why the draft box reads zero. 11-10 remains unpublished and its
verification record keeps `published: false`.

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

All ten captioned files are H.264 + AAC, 1920×1080, 30 fps, with no embedded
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
- Motion analysis is disabled in the HyperFrames 0.9.106 reports for 11-07
  through 11-10 (`motion.enabled=false`, `samples=0`); the zero motion counts
  are not evidence that motion was checked.
- CJK rendering in 11-07 through 11-10 uses the local system sans-serif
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
- Full playback review, listening review, and complete mobile-crop review remain
  open for all ten episodes. Existing checks cover full decode, sampled frames,
  and selected mobile crops; they do not replace human playback or listening.
- Publication is complete for all eight earlier episodes. The 11-05 and 11-06
  posts were published on 2026-11-30 and verified in the published-notes list.
  11-07 and 11-08 were published on 2026-12-01 and verified in the note-manager
  list; 11-08 was under review at verification time. 11-09 and 11-10 are
  delivered in the working tree and are not published. An automated publish
  attempt on 2026-12-01 was blocked by the platform WAF; the 11-09 content
  awaits a manual publish from the account draft box, and 11-10 awaits a manual
  upload.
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

For 11-06 through 11-10, use `narration-source.vtt` with `--offset 3.2`;
`narration.vtt` is already shifted and must not receive the offset again.

Run the regression tests from the repository root:

```bash
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1105.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1106.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1107.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1108.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1109.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_openmotion_1110.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools -p 'test_contact_sheet.py' -v
```
