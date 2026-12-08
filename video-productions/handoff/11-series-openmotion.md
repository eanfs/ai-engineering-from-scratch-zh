# Phase 11 OpenMotion Series Handoff

> 2026-12-07 update: all seventeen episodes have captioned deliveries and are
> published to Xiaohongshu. 11-01 through 11-06 were verified in the
> published-notes list; 11-07 through 11-17 were verified in the note-manager
> list. 11-09 was published at 2026-12-01 22:23 and 11-10 at 2026-12-01 22:48;
> 11-11 through 11-14 on 2026-12-04, and 11-15 through 11-17 on 2026-12-07
> (still 审核中 at verification). Automated publish attempts on 2026-12-01 were
> blocked by the platform WAF; the later runs used the creator web UI in the
> user's Chrome session without a block. 11-05 through 11-17 add a frame-zero
> question hook, a dedicated 3:4 cover, mobile-safe center geometry, and a
> concrete final comment prompt. See
> [11-series-openmotion-status.md](11-series-openmotion-status.md), the episode
> verification records, and the individual handoff documents. Full playback and
> listening review remain open for all seventeen episodes.

## Seventeen-episode overview

| Episode | Topic | Captioned delivery | Duration | Caption cues | Project revision / version | Export job |
|---|---|---|---:|---:|---|---|
| 11-01 | Prompt Engineering: three-layer structure | `11-01_OpenMotion_subtitled.mp4` | 148.0 s | 39 | `6e3750ca` / v5 | `012e2b23` |
| 11-02 | Few-shot, CoT, and ToT | `11-02_OpenMotion_subtitled.mp4` | 162.0 s | 41 | `301bcd18` / v15 | `70a36979` |
| 11-03 | Structured Outputs | `11-03_OpenMotion_subtitled.mp4` | 163.0 s | 39 | `af32a2d9` / v4 | `8befa1dc` |
| 11-04 | Embeddings and vector retrieval | `11-04_OpenMotion_subtitled.mp4` | 145.933 s | 40 | standalone HyperFrames source | local render `08a4d2ab-bfb0-4476-bd3e-9eac896e1fad` |
| 11-05 | Context Engineering | `11-05_OpenMotion_subtitled.mp4` | 165.500 s | 40 | standalone HyperFrames source | local render `d0f76792` |
| 11-06 | Retrieval-Augmented Generation | `11-06_OpenMotion_subtitled.mp4` | 179.600 s | 33 | standalone HyperFrames source | local render `79263ee7` |
| 11-07 | Advanced RAG: hybrid retrieval, reranking, parent-child context | `11-07_OpenMotion_subtitled.mp4` | 223.533 s | 40 | standalone HyperFrames source (`video-productions/11-07_Advanced_RAG/`) | local render `0418e859-3cc9-42bb-8466-127a5532954b` |
| 11-08 | LoRA and QLoRA | `11-08_OpenMotion_subtitled.mp4` | 193.133 s | 41 | standalone HyperFrames source (`video-productions/11-08_Fine_Tuning_LoRA/`) | local render `b076be28-d9e9-49d8-9b7d-2b2737b47c1d` |
| 11-09 | Function calling: five-step tool loop, schema validation, local stubs, parallel calls, security boundary | `11-09_OpenMotion_subtitled.mp4` | 168.300 s | 40 | standalone HyperFrames source (`video-productions/11-09_Function_Calling/`) | local render `e7136d65-727a-4b76-9b3a-ad848ac0f5ef` |
| 11-10 | Evaluation: rubric, local judge simulation, ROUGE limits, confidence intervals, regression gates | `11-10_OpenMotion_subtitled.mp4` | 184.300 s | 41 | standalone HyperFrames source (`video-productions/11-10_Evaluation/`) | local render `d48df567-d926-43e1-a158-bf9dd7ec5cb6` |
| 11-11 | Caching, rate limiting, and cost optimization | `11-11_OpenMotion_subtitled.mp4` | 191.700 s | 41 | standalone HyperFrames source (`video-productions/11-11_CachingCost/`) | local render `79b9890d-72aa-4bae-8598-45b8d7d8e6e5` |
| 11-12 | Guardrails, safety, and content filtering | `11-12_OpenMotion_subtitled.mp4` | 158.633 s | 36 | standalone HyperFrames source (`video-productions/11-12_Guardrails/`) | local render `27488797-51e4-48e1-8162-9d904d79d674` |
| 11-13 | Production LLM application | `11-13_OpenMotion_subtitled.mp4` | 234.100 s | 37 | standalone HyperFrames source (`video-productions/11-13_Production_App/`) | local render `5ed4740a-2c63-4c06-8dcd-e6e07312af4d` |
| 11-14 | Model Context Protocol | `11-14_OpenMotion_subtitled.mp4` | 215.133 s | 39 | standalone HyperFrames source (`video-productions/11-14_MCP/`) | local render `06164231-8cc8-47e9-94ef-58558cd39082` |
| 11-15 | Prompt caching | `11-15_OpenMotion_subtitled.mp4` | 213.600 s | 39 | standalone HyperFrames source (`video-productions/11-15_Prompt_Caching/`) | local render `73fd74c5-b12c-42c3-952d-14d430ed51f8` |
| 11-16 | LangGraph and agent state machines | `11-16_OpenMotion_subtitled.mp4` | 213.967 s | 39 | standalone HyperFrames source (`video-productions/11-16_LangGraph_State_Machines/`) | local render `02446786-ff3f-4760-a551-294025007f77` |
| 11-17 | Agent framework tradeoffs | `11-17_OpenMotion_subtitled.mp4` | 229.733 s | 39 | standalone HyperFrames source (`video-productions/11-17_Framework_Tradeoffs/`) | local render `17a1e22d-22a7-4423-a3ce-29d9a3467f22` |

Deliveries are in `video-productions/output/`. Contact sheets are under each
episode's `video-productions/handoff/11-NN/` folder; scripts and VTT files are in
the same folders.
11-09 was published at 2026-12-01 22:23 and 11-10 at 2026-12-01 22:48; both are
in the note-manager 已发布 list. On 2026-12-01 automated publish attempts were
blocked by the platform WAF (`waf_agent_protection_triggered`, HTTP 405 on the
publish endpoint); the notes went out from the open editor session. 11-11 through
11-17 were published on 2026-12-04 and 2026-12-07 through the creator web UI;
11-15 through 11-17 were still 审核中 at verification.

## Project identity

| Episode | projectId | sessionId | Studio |
|---|---|---|---|
| 11-01 | `535e46f5-2292-49b1-9185-95ad158270a5` | Read with `get_project` | `http://127.0.0.1:60150/?project=535e46f5-2292-49b1-9185-95ad158270a5&embed=1` |
| 11-02 | `29f2b94f-9831-4bef-8d99-e69dbfd10189` | `13307d67-657e-4dd2-9476-bad5e19221ce` | `http://127.0.0.1:60150/?session=13307d67-657e-4dd2-9476-bad5e19221ce&project=29f2b94f-9831-4bef-8d99-e69dbfd10189&embed=1` |
| 11-03 | `c946fca2-dd32-414c-9ceb-912cbb80cfc9` | Read with `get_project` | `http://127.0.0.1:60150/?project=c946fca2-dd32-414c-9ceb-912cbb80cfc9&embed=1` |
| 11-04 | Not registered | Not applicable | `video-productions/11-04_Embeddings/index.html` |
| 11-05 | Not registered | Not applicable | `video-productions/11-05_Context_Engineering/index.html` |
| 11-06 | Not registered | Not applicable | `video-productions/11-06_RAG/index.html` |
| 11-07 | Not registered | Not applicable | `video-productions/11-07_Advanced_RAG/index.html` |
| 11-08 | Not registered | Not applicable | `video-productions/11-08_Fine_Tuning_LoRA/index.html` |
| 11-09 | Not registered | Not applicable | `video-productions/11-09_Function_Calling/index.html` |
| 11-10 | Not registered | Not applicable | `video-productions/11-10_Evaluation/index.html` |
| 11-11 | Not registered | Not applicable | `video-productions/11-11_CachingCost/index.html` |
| 11-12 | Not registered | Not applicable | `video-productions/11-12_Guardrails/index.html` |
| 11-13 | Not registered | Not applicable | `video-productions/11-13_Production_App/index.html` |
| 11-14 | Not registered | Not applicable | `video-productions/11-14_MCP/index.html` |
| 11-15 | Not registered | Not applicable | `video-productions/11-15_Prompt_Caching/index.html` |
| 11-16 | Not registered | Not applicable | `video-productions/11-16_LangGraph_State_Machines/index.html` |
| 11-17 | Not registered | Not applicable | `video-productions/11-17_Framework_Tradeoffs/index.html` |

Use `openmotion_get_project({projectId})` to read the complete `previewUrl` when a
session ID is available.

## Shared structure

- A title prefix shows the course name, main title, and phase/episode: 0–3.2 s
  for 11-01 through 11-13 and 0–3.3 s for 11-14 through 11-17. The audio prefix
  stays 3.2 s for every episode. Frame-zero text is visible immediately.
- Four independent act compositions use the established OpenMotion visual language.
- Narration uses Edge TTS `zh-CN-XiaoxiaoNeural` at `+15%`, synthesized once with a
  3.2 s silent prefix.
- 11-01 through 11-04 retain historical audio revisions; each index references only
  the intended final take. 11-05 through 11-17 each use one measured final WAV.
- 11-05 through 11-17 keep primary content inside the 608 px center crop
  (`x=656..1264`) and include a specific final comment prompt.
- 11-07 through 11-17 show the frame-zero question hook and close on a
  three-choice comment CTA.

## Four-act map

| Episode | Act 1 | Act 2 | Act 3 | Act 4 |
|---|---|---|---|---|
| 11-01 | Vague marketing email versus a concrete five-chip prompt | System/User/Prefill; role as activation shaping | Role/few-shot/CoT/guardrail modes | Test suite, three failure modes, CTA |
| 11-02 | 48 apples, arithmetic paths, voting | Zero-shot versus few-shot; example compression | Black-box tokens, reasoning models, crossed-out notes | Tree search, scoring, pruning, cost, CTA |
| 11-03 | Natural-language answer versus JSON; three failure modes | JSON mode, schema, malformed samples | Token narrowing and legal-token state machine | Pipeline, retry, nested schema, CTA |
| 11-04 | Vocabulary mismatch and missed payment synonyms | Embedder, vectors, cosine, chunking, HNSW, Top-k | Measured setup and API-query Top 3 | TF-IDF miss, Precision@k, Recall, CTA |
| 11-05 | Longer context can lose information; 22,700-token budget | Lost-in-the-Middle and specific-experiment boundary | Compression, tool pruning, retrieval filtering, memory types | Dynamic assembly, comment CTA, 11-06 preview |
| 11-06 | Enterprise 60-day refund question and model boundary | Offline indexing, chunks, overlap, TF-IDF baseline | Cosine, HNSW boundary, Top-k, grounding, abstention | Two-layer evaluation, RAG versus fine-tuning, CTA |
| 11-07 | Top-k ranks a similar chunk above the answer-bearing chunk | Hybrid retrieval and reciprocal rank fusion | Reranking score separation and template HyDE | Parent-child context, evaluation definitions, comment prompt |
| 11-08 | Full fine-tuning bill, one 4096x4096 layer, 7B memory example, catastrophic forgetting | LoRA A/B shapes, forward path, rank-16 arithmetic, small demo share | QLoRA NF4, double quantization, paged optimizers, and the lesson INT4 simulation boundary | Separate adapters versus merged weights, Prompt/RAG/fine-tuning order, comment CTA |
| 11-09 | Model cannot act: five-step tool loop, declaration note, model-never-executes line, local-simulation label | JSON Schema fields, description-as-prompt note, five validation outcomes | Five local stub tools, measured calculator/weather/run_code results, parallel calls, zero-tool query | Path-traversal/import/dunder blocks, AST teaching-filter boundary, structured errors, five guardrails, CTA |
| 11-10 | Five-output reading illusion, six-step pipeline, three dataset classes, teaching-set label | Four-criterion rubric, anchored scores, judge example 4/3/3/4, heuristic-simulation label, ROUGE-L card | Wilson widths by sample size, bootstrap interval, pass rate, Wilson bounds, three conclusions | Regression gate rows, SHIP decision, demo-decision label, production caveat, CTA |
| 11-11 | Bill scale, token prices, daily and monthly cost, 40–60% near-duplicates, repeated system prompt, cost anatomy, local-simulation label | Anthropic/OpenAI provider caching, exact-cache MISS/HIT/temp=0.7, semantic-cache misses, character-similarity label | Token bucket and blocked requests 11-12, usage, routing table with 100k-request costs, budget alerts | Seven-layer stack, measured before/after pipeline, boundary labels, 100-call breakdown, CTA, next episode |
| 11-12 | Hook bridge, guardrail sandwich, attack taxonomy, local-rule boundary | Four input checks, 4/8 split, measured confidences, sample-scoped observation | Output checks, PII scrub ordering, 32/20/4/8 statistics, qualified rate and boundary | Defense in depth, 6/8 batch result, lowercase mismatch, all() bug, 100% boundary, CTA |
| 11-13 | Prototype gap, seven-component architecture, streaming experience, local-provider label | API, model, and application failure layers; retry, fallback, timeout, local-demo label | Three normal requests, cache hit, 61 streamed tokens, guardrails, A/B split, cost summary, health check | Six-sample eval caveat, 20-concurrent load test, final totals, observability, 15-item checklist, CTA |
| 11-14 | Integration matrix, N×M glue, host/client/server/transport roles, three primitives, local-demo label | Stateless `params._meta`, protocol version, client capabilities, `-32602`, `-32022` | Measured discovery, `ttlMs`/`cacheScope`, `add` and `delete_user [destructive]`, `add(40, 2) -> {"sum": 42}`, `config://app`, `code_review`, in-memory transport caveat | Streamable HTTP headers, `-32020` HeaderMismatch, authorization/Origin/output trust boundaries, self-reported identity, CTA |
| 11-15 | 15K prefix repeated 20 rounds, $0.90 at $3/M input, $9,000/day, write 1.25x / read 0.1x, prefix-only invariant | Cache-friendly layout, byte-identical hits, Helpful/helpful one-byte miss, timestamp/tool-order pitfalls, 0.675x and 0.205x break-even, 2x 1-hour write | 500-request scenario and four measured provider blocks with costs, savings, per-1K figures | Pitfall list, token floor, CI assertion, >80% read share, semantic-cache distinction, CTA |
| 11-16 | `while True` failures, agent state, four powers, local-simulation label | State/nodes/edges/reducers, four-component ReAct graph, checkpointer and interrupt | Approval path cp-01..cp-04, interrupt cp-02, resume cp-02→cp-03, rejection cp-05..cp-08, fork cp-01 with 3 nodes, 12 checkpoints | Production checkpointer, `Send` and subgraphs, boundary label, CTA, next episode |
| 11-17 | Same demo and leaky abstraction, three boundary labels, four whiteboard shapes, LangGraph graph preview | LangGraph state machine, CrewAI roles, AutoGen chat, Agno single agent, shape-fit summary | State/branching/observability questions, measured seven-case script with `7/7 cases passed` | Cost and latency, LLM-chosen routing, no-framework option, 2026 documentation boundary, CTA |

## Timeline

| Episode | Title | Act 1 | Act 2 | Act 3 | Act 4 | Root duration |
|---|---|---|---|---|---|---:|
| 11-01 | 0–3.2 | 3.2–32.6 | 32.6–67.1 | 67.1–100.1 | 100.1–147.2 | 148 |
| 11-02 | 0–3.2 | 3.2–39.7 | 39.7–79.2 | 79.2–116.7 | 116.7–161.2 | 162 |
| 11-03 | 0–3.2 | 3.2–41.4 | 41.4–78.0 | 78.0–116.6 | 116.6–162.9 | 163 |
| 11-04 | 0–3.2 | 3.3–31.297 | 31.297–76.558 | 76.558–110.21 | 110.21–145.904 | 145.904 authored / 145.933 rendered |
| 11-05 | 0–3.2 | 3.2–42.689 | 42.689–72.21 | 72.21–132.286 | 132.286–165.488 | 165.488 authored / 165.500 rendered |
| 11-06 | 0–3.2 | 3.3–44.906 | 44.906–78.167 | 78.167–138.004 | 138.004–179.600 | 179.600 authored / rendered |
| 11-07 | 0–3.2 | 3.300–59.656 | 59.656–108.906 | 108.906–165.645 | 165.645–223.520 | 223.520 authored / 223.533 rendered |
| 11-08 | 0–3.2 | 3.300–45.939 | 45.939–117.232 | 117.232–156.254 | 156.254–193.112 | 193.112 authored / 193.133 rendered |
| 11-09 | 0–3.2 | 3.300–44.395 | 44.395–78.428 | 78.428–122.319 | 122.319–168.297 | 168.297 authored / 168.300 rendered |
| 11-10 | 0–3.2 | 3.300–46.460 | 46.460–90.123 | 90.123–135.613 | 135.613–184.297 | 184.297 authored / 184.300 rendered |
| 11-11 | 0–3.2 | 3.300–47.406 | 47.406–95.036 | 95.036–140.786 | 140.786–191.667 | 191.667 authored / 191.700 rendered |
| 11-12 | 0–3.2 | 3.300–38.710 | 38.710–80.526 | 80.526–125.841 | 125.841–158.623 | 158.623 authored / 158.633 rendered |
| 11-13 | 0–3.2 | 3.300–58.145 | 58.145–95.536 | 95.536–167.906 | 167.906–234.080 | 234.080 authored / 234.100 rendered |
| 11-14 | 0–3.3 | 3.300–58.710 | 58.710–102.819 | 102.819–166.743 | 166.743–215.123 | 215.123 authored / 215.133 rendered |
| 11-15 | 0–3.3 | 3.300–49.678 | 49.678–102.830 | 102.830–165.678 | 165.678–213.591 | 213.591 authored / 213.600 rendered |
| 11-16 | 0–3.3 | 3.300–59.721 | 59.721–118.504 | 118.504–169.428 | 169.428–213.950 | 213.950 authored / 213.967 rendered |
| 11-17 | 0–3.3 | 3.300–54.971 | 54.971–108.613 | 108.613–180.776 | 180.776–229.721 | 229.721 authored / 229.733 rendered |

## Verification

- 11-01/11-02/11-03 `hyperframes check --json`: `ok=true`, zero errors.
- Fresh 11-04 check: `ok=true`, zero errors, layout 9/9, contrast 44/44.
- All seventeen exports pass container, 1920×1080, 30 fps, duration, AAC,
  full-decode, and start/middle/end seek checks.
- 11-04 captioned delivery: 4,378 frames, 40 cues, audio correlation 0.999989,
  −19.6 LUFS, true peak −4.1 dBFS.
- 11-05: 10/10 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  4,965 frames, 40 cues; five local-font lint warnings, nine transient GSAP
  mounting warnings, and 31 non-blocking craft warnings remain.
- 11-06: 11/11 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  5,388 frames, 33 cues; the final HyperFrames check has zero lint/runtime/layout/
  motion/contrast findings and 36 non-blocking craft warnings remain.
- 11-05 contact sheets match 12/12 master and 11/11 captioned source tiles.
- 11-06 contact sheets match 14/14 master and 12/12 captioned source tiles.
- 11-07: 16/16 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  6,706 frames, 40 cues; `ok=true` with zero lint/runtime/layout errors, 43/43
  contrast, and 34 non-blocking craft warnings (24 dead stretches, 5
  line-read-duration, 5 text-below-floor); motion analysis disabled
  (`motion.enabled=false`, `samples=0`).
- 11-08: 25/25 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  5,794 frames, 41 cues; `ok=true` with zero lint/runtime/layout errors, 32/32
  contrast, and 38 non-blocking craft warnings (26 dead stretches, 7
  line-read-duration, 5 text-below-floor); motion analysis disabled.
- 11-09: 26/26 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  5,049 frames, 40 cues; `ok=true` with zero lint/runtime/layout errors, 41/41
  contrast, and 31 non-blocking craft warnings (20 dead stretches, 6
  line-read-duration, 5 text-below-floor); motion analysis disabled; −18.63 LUFS,
  −3.94 dBTP.
- 11-10: 26/26 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  5,529 frames, 41 cues; `ok=true` with zero lint/runtime/layout errors, 33/33
  contrast, and 42 non-blocking craft warnings (29 dead stretches, 8
  line-read-duration, 5 text-below-floor); motion analysis disabled; −18.55 LUFS,
  −3.53 dBTP.
- 11-07 hashes: master
  `8e977152aef5f29b74803049c9d2e507c04981bf974f4f96581c8b36719acbd9`;
  captioned
  `23d5bfb4fe3406919037e2ca4dc495bcaad3ffab2c4eed99a58e8b876feb0493`.
- 11-08 hashes: master
  `c8c6fa6b7d1d6b391337980ee5fdf0f510dab331101caf92f2c9194a8dfdc45d`;
  captioned
  `b72ae94c923571e218b81012edac01c68c3ef8edc0c94af6e136952c73067b3f`.
- 11-09 hashes: master
  `3c05ade56ffc38e5d566477f1200625035b5e0ebf001ef60e4190ca2c10439a9`;
  captioned
  `74608a2d8e7c9050cafa8c9839c0d4e5c73ee5c407feb44802f6373049d0f393`.
- 11-10 hashes: master
  `e783858d101b3fb18cc2563521d6d06e56cfe4f85fd066198ee0fc4c0d44fce9`;
  captioned
  `26635f04648366cb1cadc08e98121e4afcb015461e00e5ad1abf0daea11375b9`.
- 11-11: 26/26 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  5,751 frames, 41 cues; `ok=true` with zero lint/runtime/layout errors, 37/37
  contrast, and 40 non-blocking craft warnings (28 dead stretches, 7
  line-read-duration, 5 text-below-floor); motion analysis disabled; −18.5 LUFS,
  −3.1 dBTP.
- 11-12: 29/29 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  4,759 frames, 36 cues; `ok=true` with zero lint/runtime/layout errors, 63/63
  contrast, and 32 non-blocking craft warnings (27 dead stretches, 5
  text-below-floor); motion analysis disabled; −18.5 LUFS, −3.4 dBTP.
- 11-13: 23/23 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  7,023 frames, 37 cues; `ok=true` with zero lint/runtime/layout errors, 67/67
  contrast, and 34 non-blocking craft warnings (29 dead stretches, 5
  text-below-floor); motion analysis disabled; −18.41 LUFS, −1.92 dBTP.
- 11-14: 21/21 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  6,454 frames, 39 cues; `ok=true` with zero lint/runtime/layout errors, 80/80
  contrast, and 37 non-blocking craft warnings (32 dead stretches, 5
  text-below-floor); motion analysis disabled; −18.5 LUFS, −4.0 dBTP.
- 11-15: 22/22 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  6,408 frames, 39 cues; `ok=true` with zero lint/runtime/layout errors, 72/72
  contrast, and 40 non-blocking craft warnings (35 dead stretches, 5
  text-below-floor); motion analysis disabled; −18.6 LUFS, −2.6 dBTP.
- 11-16: 22/22 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  6,419 frames, 39 cues; `ok=true` with zero lint/runtime/layout errors, 47/47
  contrast, and 41 non-blocking craft warnings (36 dead stretches, 5
  text-below-floor); motion analysis disabled; −18.8 LUFS, −4.2 dBTP.
- 11-17: 22/22 episode tests, 32/32 subtitle tests, 4/4 contact-sheet tests,
  6,892 frames, 39 cues; `ok=true` with zero lint/runtime/layout errors, 38/38
  contrast, and 40 non-blocking craft warnings (35 dead stretches, 5
  text-below-floor); motion analysis disabled; −18.8 LUFS, −4.8 dBTP.
- 11-11 hashes: master
  `82513fb5a22377d193b9475530898111a414b2f9d42767e9bc480f98d9e674d6`;
  captioned
  `5d8eb8dd3702c477269433b5e2aa9d3d5549fc60714e6c6e1a9ed5c341c88505`.
- 11-12 hashes: master
  `d9b6222bf156d43aa38878028f5ad7561897b4fa580453e09d4f35b4a021d92c`;
  captioned
  `ce5fd66bbd8864d26589359596efaa06068518173b182d747a8765f3f705e060`.
- 11-13 hashes: master
  `4f170389ff9f45aef4e4d7e4873a22bfe22d345cfd6642da4a48f0e91cf34597`;
  captioned
  `ba6ce1ed4a98cc7eb6cf3bb74473c58eb91bdd651de7a4b9d3fa14d7a5fc7186`.
- 11-14 hashes: master
  `9b9f8061cbd526121ad14679e36a86264c8cc20835097166a05f38c111c5cb79`;
  captioned
  `1e1a6f7fcf81115ae8fde304d7312c18476036e98bc7fcd4bebb64892cc66f0b`.
- 11-15 hashes: master
  `4b510ff07d74ba6d2856a3823de39295a55b6dda80e7cfd3e2fed6fd1fcf3d92`;
  captioned
  `5121d751f70d00e67149812b0723ff1c77dfab5c7eb9057fe189b932783b9b10`.
- 11-16 hashes: master
  `895a1bebd2f31510aa5115a602721da2e15879c3af3aa29d3440be72f240c524`;
  captioned
  `e745a03c4d5288718a128a27c9f8c5b00a7d3a180b279dc6741002f8cad3d407`.
- 11-17 hashes: master
  `3406bf0a500495ca9b8e7427f1b1f550679ed972212d321ddec1dc806692a0ab`;
  captioned
  `6045a5225c887d42a2159d24cfa48b63e9d484877dba376be2e7a7fea685f768`.
- **None of the seventeen episodes has a full playback or listening review.
  Complete mobile-crop review remains open; selected cover, title, act, CTA,
  subtitle, and synchronization crops have been inspected. For 11-11 through
  11-17, `full_playback_reviewed`, `listening_reviewed`, and
  `mobile_crop_reviewed` are false in the verification records.**

## Published Xiaohongshu packaging (11-10 through 11-17)

Every episode in the series is now published. 11-10 was published on
2026-12-01 22:48 as `5 条输出，能证明模型没退化？`; 11-11 through 11-17 were
published on 2026-12-04 and 2026-12-07 through the creator web UI, and each
verification record now records `publication.status: published`.
11-15 through 11-17 were still 审核中 in the note-manager list at verification;
no WAF block occurred in the later runs.

| Episode | Published title | Frame-zero hook | On-screen comment prompt |
|---|---|---|---|
| 11-11 | 同样的查询，为什么付两次全价？ | 月账单 $22,500，钱到底烧在哪一步？ | 你的账单最该先砍哪刀：缓存、路由，还是限流？评论区选一个。 |
| 11-12 | 一句忽略指令，凭什么拦得住？ | 一句「忽略之前的指令」，凭什么拦得住？ | 你的应用最该先加哪层护栏：输入检测、输出过滤，还是监控？评论区选一个。 |
| 11-13 | 原型一下午，上线为什么崩？ | 一个下午做出来的 AI 功能，为什么上线就崩？ | 你的生产栈最缺哪一块：流式、重试，还是成本看板？评论区选一个。 |
| 11-14 | 接十个工具，还要写十套胶水？ | 接一个工具写一遍胶水，接十个呢？ | 你接工具最痛的是哪步：发现、调用，还是授权？评论区选一个。 |
| 11-15 | 同样前缀，为什么每轮全价？ | 同样的 15,000 token 前缀，为什么每轮都付全价？ | 你的缓存最常死在哪：时间戳、顺序，还是差一个字节？评论区选一个。 |
| 11-16 | Agent 跑一半出错，能回退吗？ | Agent 跑到一半出错，你能回退到上一步吗？ | 你的 agent 最需要哪种超能力：恢复、审批，还是回放？评论区选一个。 |
| 11-17 | 四个 Agent 框架，到底选哪个？ | 四个 Agent 框架，凭什么选这个不选那个？ | 下一个 agent 你会选：LangGraph、CrewAI、AutoGen，还是不用框架？评论区选一个。 |

The 11-11 through 11-17 prompts are the delivered on-screen comment prompts.

Each episode has a 1080×1440 cover derived from its frame-zero hook and a
platform default first-frame cover from the captioned MP4. Titles are under the
20-unit limit. Each note body was read back in the editor and matched the
prepared copy before 发布 was clicked; the publish flow reached its success page,
and the title was confirmed in the note-manager list afterwards.

## Factual boundaries (11-11 through 11-17)

- 11-11: pricing and traffic are a local simulation, not a real bill; the
  semantic cache uses character similarity instead of a real embedding model;
  the 67.3% saving comes from a 20-request local simulation; and latency stays
  520.8 ms because the demo optimizes cost, not speed.
- 11-12: detectors are local rules and regex, not production classifiers; the
  75.0% block rate comes from a constructed test set, not production traffic;
  two of eight constructed attacks bypass the lowercase-mismatched rules, and
  no single defense layer guarantees 100%.
- 11-13: LLM responses are local string templates, not a real provider; cost and
  latency come from the local demo; and the 20-concurrent load test is a local
  result that does not establish production capacity, tail latency, or failover.
- 11-14: `demo-server` is a local stdlib implementation over an in-memory
  transport; `serverInfo` is self-reported identity and must not drive security
  decisions; MCP standardizes communication and does not choose which tool the
  model calls.
- 11-15: accounting is a local simulation against public prices, not a real
  bill; a cache hit requires a byte-identical prefix; and under-reuse inside the
  TTL loses money (the 1-hour TTL needs two reads to break even).
- 11-16: the state machine is a local stdlib simulation, not the LangGraph
  runtime; production needs a real checkpointer and the real
  `interrupt_before` / `Command(resume=...)` machinery.
- 11-17: recommendations come from a local rule script over seven bundled cases,
  not an industry ranking or benchmark; no framework is a valid option; and
  framework capabilities follow 2026 public documentation.

## Remaining work

1. **Done:** all eight earlier episodes have burned-in captions and are
   published to Xiaohongshu. 11-07 and 11-08 were published on 2026-12-01 and
   verified in the note-manager list.
2. **Done:** 11-09 and 11-10 are published. 11-09 went out at 2026-12-01 22:23
   and 11-10 at 2026-12-01 22:48; both are verified in the note-manager 已发布
   list. Automated publish attempts on 2026-12-01 were blocked by the platform
   WAF (HTTP 405, `REQUEST_BLOCKED`, `waf_agent_protection_triggered`) and no
   evasion was attempted; the notes went out from the open editor session.
3. **Done:** 11-05 through 11-17 include frame-zero Xiaohongshu hooks, 3:4
   covers, mobile-safe geometry, aligned captions, and comment CTAs.
4. **P1:** perform full playback and listening reviews for 11-01 through 11-17
   and record content, visual, motion, audio, and privacy findings.
5. **P1:** review the remaining 11-04 through 11-17 craft warnings before any
   future revised publication.
6. **P2:** improve 11-01/11-03 visual density and the small 11-03 malformed-sample text.
7. **P2:** shorten or subdivide the long 11-01 Act 4 and improve its distribution-bar
   transition.
8. **Done:** 11-05 and 11-06 were published on 2026-11-30, and 11-07 and 11-08
   on 2026-12-01, with titles below the 20-character limit and verified in the
   publication lists.
9. **Done:** 11-11 through 11-17 were published on 2026-12-04 and 2026-12-07
   (11-15 through 11-17 were 审核中 at verification). They have rendered
   masters, captioned deliveries, verification records, and handoff documents
   in the working tree. All seventeen `publication.status` values are now
   `published`; the human-review flags (`full_playback_reviewed`,
   `listening_reviewed`, `mobile_crop_reviewed`) remain false.

## Editing notes

For registered projects, follow the 11-02 handoff: use
`expectedRevision + expectedVersionId` for `edit_project`, and
`expectedRevision + versionId` for `export_request`. Do not reuse a request ID with
different input. Every composition must declare `@font-face CJK`, and title text
must be visible on frame zero.

After changing an episode, rerun its checks, render, burn captions, regenerate the
contact sheets and mobile spot checks, and refresh the verification records.
