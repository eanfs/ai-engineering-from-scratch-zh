# Phase 11 OpenMotion Series Handoff

> 2026-12-01 update: ten episodes have captioned deliveries. 11-01 through
> 11-08 were published to Xiaohongshu and verified: 11-01 through 11-06 in the
> published-notes list, and 11-07 and 11-08 in the note-manager list, with 11-08
> under review at verification time. 11-09 and 11-10 are delivered in the
> working tree as standalone HyperFrames projects; 11-09 was published at
> 2026-12-01 22:23 and verified in the note-manager 已发布 list, while 11-10 is
> not published. Automated publish attempts on 2026-12-01 were blocked by the
> platform WAF. 11-05
> through 11-10 add a frame-zero question hook, a dedicated 3:4 cover,
> mobile-safe center geometry, and a concrete final comment prompt. See
> [11-series-openmotion-status.md](11-series-openmotion-status.md), the episode
> verification records, and the individual handoff documents. Full playback and
> listening review remain open for all ten episodes.

## Ten-episode overview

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

Deliveries are in `video-productions/output/`. Contact sheets are under
`video-productions/handoff/11-0x/`; scripts and VTT files are in the same folders.
11-09 and 11-10 are delivered; 11-09 was published at 2026-12-01 22:23 and
verified in the note-manager 已发布 list, while 11-10 remains unpublished. On
2026-12-01 automated publish attempts were blocked by the platform WAF
(`waf_agent_protection_triggered`, HTTP 405 on the publish endpoint); the 11-09
note was ultimately published from the open editor session.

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

Use `openmotion_get_project({projectId})` to read the complete `previewUrl` when a
session ID is available.

## Shared structure

- A 0–3.2 s title prefix shows the course name, main title, and phase/episode.
  Frame-zero text is visible immediately.
- Four independent act compositions use the established OpenMotion visual language.
- Narration uses Edge TTS `zh-CN-XiaoxiaoNeural` at `+15%`, synthesized once with a
  3.2 s silent prefix.
- 11-01 through 11-04 retain historical audio revisions; each index references only
  the intended final take. 11-05 through 11-10 each use one measured final WAV.
- 11-05 through 11-10 keep primary content inside the 608 px center crop
  (`x=656..1264`) and include a specific final comment prompt.
- 11-07 through 11-10 show the frame-zero question hook and close on a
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

## Verification

- 11-01/11-02/11-03 `hyperframes check --json`: `ok=true`, zero errors.
- Fresh 11-04 check: `ok=true`, zero errors, layout 9/9, contrast 44/44.
- All ten exports pass container, 1920×1080, 30 fps, duration, AAC, full-decode,
  and start/middle/end seek checks.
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
- **None of the ten episodes has a full playback or listening review. Complete
  mobile-crop review remains open; selected cover, title, act, CTA, subtitle,
  and synchronization crops have been inspected.**

## Remaining work

1. **Done:** all eight earlier episodes have burned-in captions and are
   published to Xiaohongshu. 11-07 and 11-08 were published on 2026-12-01 and
   verified in the note-manager list.
2. **11-09 published, 11-10 delivered:** both have rendered masters,
   captioned deliveries, verification records, and handoff documents in the
   working tree. 11-09 was published at 2026-12-01 22:23 and verified in the
   note-manager 已发布 list (16 views / 1 like / 1 favourite at verification).
   Automated publish attempts on 2026-12-01 were blocked by the platform WAF
   (HTTP 405, `REQUEST_BLOCKED`, `waf_agent_protection_triggered`) and no
   evasion was attempted. 11-10 remains unpublished with `published: false` in
   its verification records.
3. **Done:** 11-05 through 11-10 include frame-zero Xiaohongshu hooks, 3:4 covers,
   mobile-safe geometry, aligned captions, and comment CTAs.
4. **P1:** perform full playback and listening reviews for 11-01 through 11-10
   and record content, visual, motion, audio, and privacy findings.
5. **P1:** review the remaining 11-04 through 11-10 craft warnings before any
   future revised publication.
6. **P2:** improve 11-01/11-03 visual density and the small 11-03 malformed-sample text.
7. **P2:** shorten or subdivide the long 11-01 Act 4 and improve its distribution-bar
   transition.
8. **Done:** 11-05 and 11-06 were published on 2026-11-30, and 11-07 and 11-08
   on 2026-12-01, with titles below the 20-character limit and verified in the
   publication lists.

## Editing notes

For registered projects, follow the 11-02 handoff: use
`expectedRevision + expectedVersionId` for `edit_project`, and
`expectedRevision + versionId` for `export_request`. Do not reuse a request ID with
different input. Every composition must declare `@font-face CJK`, and title text
must be visible on frame zero.

After changing an episode, rerun its checks, render, burn captions, regenerate the
contact sheets and mobile spot checks, and refresh the verification records.
