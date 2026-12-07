# 11-16 LangGraph State Machines — OpenMotion Handoff

Status: delivered locally on 2026-12-03 as a standalone HyperFrames project with
a review master and a captioned delivery. It was published to Xiaohongshu on 2026-12-07 21:11 (审核中 at verification); it is not committed, pushed, or included in a pull request. Full playback, listening review, and
complete mobile-crop review remain open.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`,
`automated_checks_are_human_review: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-16 |
| Topic | LangGraph state machines: the `while True` problem, state/nodes/edges/reducers, the four-component ReAct graph, a measured stdlib simulation, and production checkpointer boundaries |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-16_LangGraph_State_Machines/` |
| OpenMotion project ID | Not registered; this episode is a local standalone HyperFrames project |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, synthesized once |
| Lesson source | `phases/11-llm-engineering/16-langgraph-state-machines/docs/zh.md` |
| Simulation source | `video-productions/handoff/11-16/state_machine_demo.py` |
| Verification | `video-productions/handoff/11-16-verification.json` |
| Media measurements | `video-productions/handoff/11-16/media-verification.json` |

The episode uses the frame-zero question hook `Agent 跑到一半出错，你能回退到上一步吗？`,
the supporting line `本地 stdlib 状态机模拟，不是 LangGraph 运行时`, the title-card
flow `while True → 节点 + 边 → cp-01 .. cp-04` with a visible `本地模拟 · 示例`
tag, a dedicated 3:4 Xiaohongshu cover, a 608 px mobile-safe center column, and a
final comment prompt that asks viewers to choose between recovery, approval, and
replay. The tag keeps the illustrative checkpoint preview from reading as a
measured runtime result.

## 2. Missing dependency and simulation boundary

The lesson demo imports `langchain_anthropic`, `langchain_core`, and `langgraph`.
None of them is installed, and this repository does not depend on them. Nothing
was installed for this episode. Instead, `state_machine_demo.py` reproduces the
lesson's semantics with the Python standard library only:

- a `State(TypedDict)` whose `messages` field uses an append-only `add_messages`
  reducer;
- `agent` and `tools` nodes, a conditional edge from `agent`, and a static edge
  from `tools` back to `agent`;
- an append-only checkpoint log keyed by `(thread_id, checkpoint_id)`;
- `interrupt_before=["tools"]`, approval and resume, rejection with a reviewer
  message, and a time-travel fork from an earlier checkpoint.

The scripted "model" and tools are deterministic string templates. Every value
shown on screen comes from `demo-output.txt`, which is the exact stdout of that
script. The simulation is a semantic stand-in, not the LangGraph runtime:
production needs a real checkpointer (Postgres, SQLite, or Redis) and the real
`interrupt_before` / `Command(resume=...)` machinery.

The on-screen and spoken boundary labels are:

- `本地 stdlib 状态机模拟，不是 LangGraph 运行时`
- `中断与时间旅行展示语义，生产请用真实 checkpointer`

## 3. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-16_OpenMotion_v1.mp4` | Review master, 213.967 s, 6,419 frames |
| `video-productions/output/11-16_OpenMotion_subtitled.mp4` | Captioned delivery, 213.967 s, 6,419 frames |
| `video-productions/handoff/11-16/narration.txt` | 38-line Chinese narration script |
| `video-productions/handoff/11-16/narration-source.vtt` | Unshifted source VTT, 39 measured cues |
| `video-productions/handoff/11-16/narration.vtt` | VTT shifted by the 3.2 s caption offset |
| `video-productions/handoff/11-16/narration.ass` | 39 burned-caption events |
| `video-productions/handoff/11-16/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-16/state_machine_demo.py` | Stdlib-only deterministic simulation |
| `video-productions/handoff/11-16/demo-output.txt` | Full simulation output, 77 lines |
| `video-productions/handoff/11-16/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-16/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-16/contact-sheet.png` | 16-frame master contact sheet |
| `video-productions/handoff/11-16/subtitle-contact.png` | 12-frame captioned contact sheet |
| `video-productions/handoff/11-16/mobile-*.png` | 608x1080 crops for hook, graph, checkpoints, interrupt/resume, and CTA |
| `video-productions/tools/test_openmotion_1116.py` | 22 contract tests |

Rendered media, generated `.hyperframes/` artifacts, `.thumbnails/`,
`.waveform-cache/`, and `assets/voice.wav` are ignored by git. Source
compositions, the script, timing, QC images, tests, and verification records
are intended for the repository.

### Delivery hashes

- Master SHA-256: `895a1bebd2f31510aa5115a602721da2e15879c3af3aa29d3440be72f240c524`
- Captioned SHA-256: `e745a03c4d5288718a128a27c9f8c5b00a7d3a180b279dc6741002f8cad3d407`
- Voice WAV SHA-256: `ec0e689862d1e8395c7b22f47f18b5bd3df5be901bd408097193f58019864c9e`
- Demo output SHA-256: `763d83518a2e1c164d7ac2693184827e3d1b8e4141b3f2d387091a326af8783f`
- Frame-zero cover SHA-256: `a86f2bdadd77e8afb9ab09332a2833019d7b257602410eb41f835aa8f3fdb35c`
- Xiaohongshu cover SHA-256: `4ac050585636212993a25d9177115c61a930c2036f05174273505463762bd725`
- Master contact sheet SHA-256: `bda4cd4652c2fd425ced8f9c75cf587c9b0d6c3b62d446bb744cfaf5410e1af3`
- Captioned contact sheet SHA-256: `628085353d28ac68ca1f675ad662b8caa42734efa677821baad244a1ee35b871`
- Hook mobile crop SHA-256: `e5da2a4d0bd877fcdd20ff9fbdecf806887c96028ea1c71047dd4b0ec6200201`
- Graph mobile crop SHA-256: `07f0fd49b3f6203cdc01bcda9f8c7d25b33a69202674efb4e37df88a266f9f3f`
- Checkpoints mobile crop SHA-256: `1dd6b2c069db2aec150ee8ed86474d25f437dfd8bba50239fadd3faf9b8687a5`
- Interrupt mobile crop SHA-256: `8fea2b7dda799c7ab31e78b0bffe072437e2367e6a4a8809070ed8f7dd525610`
- CTA mobile crop SHA-256: `4762e5f09a2e45987b12ec614edf51a4a538785408eceba8f28ca8b9a5dc0a26`

The master is 9,212,072 bytes; the captioned delivery is 8,896,801 bytes.

## 4. Timeline

The 3.2-second title prefix is silent. The source WAV already contains that
silence, so the root audio clip starts at zero. Act starts are computed as 3.2
plus the start of each act's first measured cue, not guessed.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.3 | - | Title | Frame-zero question hook, `while True → 节点 + 边 → checkpoints`, course title |
| 3.300-59.721 | 0-56.421 | Act 1 | `while True` failures, agent state, four powers, local-simulation label |
| 59.721-118.504 | 0-58.783 | Act 2 | State/nodes/edges/reducers, the four-component ReAct graph, checkpointer and interrupt |
| 118.504-169.428 | 0-50.924 | Act 3 | Approval path cp-01..cp-04, interrupt cp-02, resume cp-02→cp-03, rejection cp-05..cp-08, fork cp-01 with 3 nodes, 12 checkpoints across three runs |
| 169.428-213.950 | 0-44.522 | Act 4 | Production checkpointer, `Send` and subgraphs, boundary label, CTA, next episode |

The authored duration is 213.950 seconds; the rendered duration is 213.967
seconds (0.017 s drift, within the 0.08 s tolerance) and both files decode to
6,419 frames. The first speech is measured at 3.370729 seconds; the first
caption starts at 3.300 seconds and the last caption ends at 213.950 seconds.

The TTS writer split the final CTA sentence into two cues because it contains
an internal question mark, so 38 narration lines produce 39 cues.

## 5. Measured simulation

`state_machine_demo.py` prints a 77-line deterministic transcript. Measured
values used on screen:

- Approval path: node sequence `agent -> tools -> agent`, 4 checkpoints
  `cp-01 .. cp-04`.
- Interrupt: paused before `tools` at `cp-02`; the pending call is
  `web_lookup({"query": "anthropic headquarters"})`.
- Approval resume: `cp-02 -> cp-03`; the final checkpoint is `cp-04` with
  `next=END`.
- Rejection path (`demo-reject`): `cp-05 .. cp-08`; one reviewer message
  `Blocked by human reviewer.`; node sequence
  `agent -> tools(skipped) -> agent`; `0` tools executed.
- Time-travel fork from `cp-01`: replays 3 nodes
  (`agent -> tools -> agent`) and creates 4 checkpoints `cp-09 .. cp-12`,
  leaving the earlier branch unchanged.
- Total checkpoints across the three runs: 12, append-only. Thread `demo-42`
  holds 8 of them (`cp-01..04` and `cp-09..12`); the other 4 belong to
  `demo-reject`.

## 6. Factual boundary

The simulation was executed with Python 3.14.6's standard library. No
`langgraph`, `langchain_core`, `langchain_anthropic`, provider SDK, network
call, or model weights are involved. The scripted model returns string
templates; the tools are a canned web lookup, a safe arithmetic parser, and a
refund stub that is never executed on the rejection path.

The demo does not prove LangGraph behavior. It demonstrates the semantics the
lesson describes: typed state with a messages reducer, nodes and edges,
checkpoints, interrupt-before-side-effect, resume, rejection, and time travel.
Production use requires a real checkpointer and the real runtime; this
boundary is stated verbatim on screen and in narration.

Course wording note: the episode calls the ReAct graph "四个构件" (four
components: `agent` node, `tools` node, one conditional edge, one static edge)
rather than "four executable nodes", because the graph has two executable
nodes and two edges. This avoids a false node count while keeping the lesson's
four-part framing.

## 7. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio
  clip.
- Every composition registers one paused GSAP timeline under its composition
  ID. Every visual beat is scheduled at the measured cue start in its act.
- The title host and composition run to 3.3 s; the hook remains visible from 0
  through the first cue end (act1 local 3.558 s), while the audio prefix and
  caption offset stay 3.2 s.
- The frame-zero title card includes a compact `本地模拟 · 示例` tag under the
  `cp-01 .. cp-04` preview, so the illustrative checkpoints are never shown as
  an unlabeled measured result.
- The frame-zero hook is 46 px with `word-break: keep-all`; its CSS box is
  x=656, width=608, and it wraps after the comma inside the 608 px column.
- Act 3 measured values are 28-36 px: checkpoint count, cp ranges, node
  sequence, interrupt, resume, rejection message, `0 tools executed`, fork,
  replay count, and total. Boundary labels are 28 px.
- Primary content stays inside `x=656..1264`; captions use 656 px horizontal
  margins for a 608 px safe width and a 60 px bottom margin.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`, so the captioned delivery
  matches the master audio level. The timeline SHA remains the unmodified
  TTS-derived WAV.
- `test_openmotion_1116.py` contains 22 contract tests, including a
  subprocess run of the simulation compared byte-for-byte with
  `demo-output.txt` and an import scan that rejects `langgraph` /
  `langchain` imports.

## 8. Verification

Fresh verification on 2026-12-03 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 213.967 seconds and 6,419 decoded video frames for both MP4 files.
- No embedded subtitle stream; 39 burned caption events.
- Full decode and start/middle/end seeks (0, 106, 211 s) pass for both files
  with zero stderr.
- Master/captioned audio correlation: 0.9999940225654644.
- Master/source-WAV correlation: 0.9999928022766058.
- Captioned/source-WAV correlation: 0.9999931359891054.
- First speech: 3.370729 seconds in both files.
- Master and captioned: -18.8 LUFS, -4.2 dBTP, 1.9 LU LRA.
- Episode contract tests: 22/22 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- HyperFrames check report: `ok=true`, `browserSkipped=false`, zero lint,
  runtime, and layout errors, 47/47 contrast checks, and 41 non-blocking craft
  warnings (36 `dead_stretch`, 5 `text_below_floor`). Motion analysis is
  disabled in this CLI (`motion.enabled=false`, `samples=0`); its zero counts
  are not evidence that motion was checked.
- Master and captioned contact sheets match their exact extracted frames
  pixel-for-pixel: 16/16 and 12/12 tiles.
- Hook continuity: 13,217 dark pixels in the 608x150 hook region at 3.15,
  3.25, 3.3, 3.5, and 3.85 s; the 3.25 s sample confirms no title-to-act1
  white gap.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 6,419 frames,
34.9 s. Render job: `02446786-ff3f-4760-a551-294025007f77`.

HyperFrames check report:
`video-productions/11-16_LangGraph_State_Machines/.hyperframes/artifacts/checks/aa2bfc45-810d-4cd6-98a4-85022415a667.json`,
SHA-256 `5f34bed62d8e7b620739b30188c9693681e88ceadfb96c5dd35dfc008f1ad73f`.

### Remaining warnings

- 41 non-blocking craft warnings: 36 `dead_stretch` and 5 `text_below_floor`
  groups. The five floor groups also include 18–20 px explanatory spans
  (`.count span`, `.row span`, act4 `.half span`) alongside title-card
  captions and act1/act2 annotations; no required act3 measured value or
  boundary label is in that group.
- Motion analysis is disabled in HyperFrames 0.9.106 (`samples=0`). The zero
  motion counts are not evidence that motion was checked.
- The simulation is a local stdlib state machine, not the LangGraph runtime;
  production needs a real checkpointer.
- Full playback, listening, and complete mobile-crop human review remain open.
- CJK rendering uses local system fonts resolved by libass from
  `/System/Library/Fonts`. Another machine may produce different metrics
  unless a CJK font file is bundled.
- The burned captions use the shared white-fill, 42 px PingFang style; on the
  white canvas the fill reads as light grey with a dark outline, matching
  11-07 through 11-15.
- The measured true peak is -4.2 dBTP, leaving more headroom than the -1 dBTP
  ceiling. Loudness is -18.8 LUFS, inside the -20 to -14 LUFS target.
- HyperFrames 0.9.106 is the cached toolchain; this task did not upgrade it.

## 9. Xiaohongshu packaging

- The 3:4 `xiaohongshu-cover.png` is prepared from the frame-zero hook. It is
  an 810x1080 center crop from x=555, scaled to 1080x1440.
- Prepared title: `Agent 跑一半出错，能回退吗？` (about 13 units, under the
  20-unit limit).
- Prepared body: the `while True` problem, the four powers, the four-component
  ReAct graph, the measured 4 checkpoints and `cp-02` interrupt, the rejection
  path with 0 tools executed, the `cp-01` fork replaying 3 nodes, and the
  production checkpointer boundary.
- Tags: `#AI #大模型 #LLM工程 #深度学习 #LangGraph #Agent`.
- Cover: the platform default first-frame cover from the captioned MP4.
- The episode was published on 2026-12-07 21:11 as
  `Agent 跑一半出错，能回退吗？` and was 审核中 in the note-manager list at
  verification. The verification record carries `publication.status: published`.

## 10. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below is the one used; the conversion prepends exactly
3.2 seconds of silence.

```bash
python3 video-productions/handoff/11-16/state_machine_demo.py \
  > video-productions/handoff/11-16/demo-output.txt

$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-16/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1116.mp3 \
  --write-subtitles video-productions/handoff/11-16/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1116.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-16_LangGraph_State_Machines/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-16_LangGraph_State_Machines --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-16_LangGraph_State_Machines --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-16_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each cue with a Python
stdlib timestamp shift. Burn captions with an FFmpeg build that includes
libass. The derived audio copy matches the composition's 0.8 gain:

```bash
"$FF" -y -i video-productions/11-16_LangGraph_State_Machines/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1116.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-16_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1116.wav \
  --subtitles video-productions/handoff/11-16/narration-source.vtt \
  --output video-productions/output/11-16_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-16/narration.ass \
  --offset 3.2 \
  --ffmpeg "$FF" \
  --ffprobe /opt/homebrew/bin/ffprobe
```

Generate the review images from the rendered files:

```bash
OUT=video-productions/handoff/11-16
"$FF" -y -ss 0 -i video-productions/output/11-16_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-16_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,2.2,12,28,45,62,80,100,121,133,142,155,173,185,200,210" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-16_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "6,12,30,60,80,100,125,140,155,175,200,210" --verify

for spec in "3.3 mobile-hook" "114 mobile-graph" "140.5 mobile-checkpoints" "156 mobile-interrupt" "209 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-16_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the regression tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1116.py -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_contact_sheet.py' -v
```

## 11. Review boundaries and next actions

- Delivery status: source, captioned MP4, automated verification, and handoff
  records exist in the working tree. The episode is delivered, but not
  published, committed, pushed, or included in a pull request. Publication is a
  separate request.
- Full playback review: not done.
- Listening review: not done.
- Complete mobile-crop review: not done. Automated inspection of the hook,
  graph, checkpoints, interrupt/resume, and CTA crops found no clipping or
  overlap, but this is not a human review.
- Before publication, decide whether to address the 41 craft warnings, perform
  a complete playback and listening pass, and record a five-part review
  covering content, visual, motion, audio, and privacy.
- Keep any published title within the 20-character limit.
