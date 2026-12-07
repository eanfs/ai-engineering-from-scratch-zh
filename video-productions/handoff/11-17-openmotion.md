# 11-17 Agent Framework Tradeoffs — OpenMotion Handoff

Status: delivered locally on 2026-12-03 as a standalone HyperFrames project with
a review master and a captioned delivery. It was published to Xiaohongshu on 2026-12-07 21:12 (审核中 at verification); it is not committed, pushed, or included in a pull request. Full playback, listening review, and
complete mobile-crop review remain open.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`,
`automated_checks_are_human_review: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-17 |
| Topic | Agent framework tradeoffs: the same demo and leaky abstraction, four core abstractions, the state/branching/observability questions, a measured seven-case decision script, and the cost/latency and no-framework options |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-17_Framework_Tradeoffs/` |
| OpenMotion project ID | Not registered; this episode is a local standalone HyperFrames project |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, synthesized once |
| Lesson source | `phases/11-llm-engineering/17-agent-framework-tradeoffs/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/17-agent-framework-tradeoffs/code/main.py` |
| Verification | `video-productions/handoff/11-17-verification.json` |
| Media measurements | `video-productions/handoff/11-17/media-verification.json` |

The episode uses the frame-zero question hook `四个 Agent 框架，凭什么选这个不选那个？`,
a title-card 2x2 abstraction matrix (`LangGraph 图 → CrewAI 组织图 → AutoGen 聊天 →
Agno 单方框`) with a visible `本地规则脚本 · 示例` tag, a dedicated 3:4 Xiaohongshu
cover, a 608 px mobile-safe center column, and a final comment prompt asking
viewers to choose LangGraph, CrewAI, AutoGen, or no framework.

## 2. Demo and factual boundary

The lesson demo is a decision-tree recommender written for the Python standard
library. It was executed unchanged; `demo-output.txt` is its exact stdout. The
seven cases and recommendations are:

| Case | Recommendation |
|---|---|
| `two-call summarizer, no state` | `plain python` |
| `long-running workflow with human approval` | `langgraph` |
| `research with parallel fanout to three retrievers` | `langgraph` |
| `proposer-critic coding loop` | `autogen` |
| `marketing pipeline with researcher/writer/editor roles` | `crewai` |
| `chat assistant with persistent user memory` | `agno` |
| `workflow that must resume after crash` | `langgraph` |

The script prints `7/7 cases passed.`. No provider SDK, network call, model
weight, or external LLM API is involved. The recommendations come from the
local rule script and its bundled test cases; they are not an industry ranking,
a benchmark, or a vendor claim.

The three on-screen and spoken boundary labels are:

- `7 个用例的推荐来自本地规则脚本`
- `无框架也是合法选项`
- `框架能力以 2026 年公开文档为准`

No framework is a legitimate option: a task of two LLM calls plus one tool can
stay in plain Python. Framework capabilities in this episode follow 2026 public
documentation; the comparison is about abstractions and fit, not version
numbers.

## 3. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-17_OpenMotion_v1.mp4` | Review master, 229.733 s, 6,892 frames |
| `video-productions/output/11-17_OpenMotion_subtitled.mp4` | Captioned delivery, 229.733 s, 6,892 frames |
| `video-productions/handoff/11-17/narration.txt` | 38-line Chinese narration script |
| `video-productions/handoff/11-17/narration-source.vtt` | Unshifted source VTT, 39 measured cues |
| `video-productions/handoff/11-17/narration.vtt` | VTT shifted by the 3.2 s caption offset |
| `video-productions/handoff/11-17/narration.ass` | 39 burned-caption events |
| `video-productions/handoff/11-17/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-17/demo-output.txt` | Full demo output |
| `video-productions/handoff/11-17/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-17/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-17/contact-sheet.png` | 16-frame master contact sheet |
| `video-productions/handoff/11-17/subtitle-contact.png` | 13-frame captioned contact sheet, including a 25 s sample of the longest cue |
| `video-productions/handoff/11-17/mobile-*.png` | 608x1080 crops for hook, abstraction matrix, seven cases, decision questions, and CTA |
| `video-productions/tools/test_openmotion_1117.py` | 22 contract tests |

Rendered media, generated `.hyperframes/` artifacts, `.thumbnails/`,
`.waveform-cache/`, and `assets/voice.wav` are ignored by git. Source
compositions, timing, QC images, tests, and verification records are intended
for the repository.

### Delivery hashes

- Master SHA-256: `3406bf0a500495ca9b8e7427f1b1f550679ed972212d321ddec1dc806692a0ab`
- Captioned SHA-256: `6045a5225c887d42a2159d24cfa48b63e9d484877dba376be2e7a7fea685f768`
- Voice WAV SHA-256: `d00aa376d62ed7196f68fbefc8b8704de2f3e1e6636a8d4c6e8d9b9b3942a2b0`
- Frame-zero cover SHA-256: computed in `media-verification.json`
- Xiaohongshu cover SHA-256: computed in `media-verification.json`
- Master contact sheet SHA-256: `293ff544a7547e53937e2ec756819ffe86bea0c8f969b43cabb9bc9b820c64c0`
- Captioned contact sheet SHA-256: `e36d76ce60a11d58249cc44ce608ba0aec73e7fa9f7f13d1cd2cb830b76f4594`

The master is 9,458,846 bytes; the captioned delivery is 9,217,194 bytes.

## 4. Timeline

The 3.2-second title prefix is silent. The source WAV already contains that
silence, so the root audio clip starts at zero.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.3 | - | Title | Frame-zero question hook, 2x2 abstraction matrix, course title |
| 3.300-54.971 | 0-51.671 | Act 1 | Same demo and leaky abstraction, three boundary labels, the four whiteboard shapes, LangGraph graph preview |
| 54.971-108.613 | 0-53.642 | Act 2 | LangGraph state machine, CrewAI roles, AutoGen chat, Agno single agent, shape-fit summary |
| 108.613-180.776 | 0-72.163 | Act 3 | State/branching/observability questions and the measured seven-case script with `7/7 cases passed` |
| 180.776-229.721 | 0-48.945 | Act 4 | Cost and latency, LLM-chosen routing, the no-framework option, 2026 documentation boundary, CTA |

The authored duration is 229.721 seconds; the rendered duration is 229.733
seconds (0.012 s drift, within the 0.08 s tolerance) and both files decode to
6,892 frames. The first speech is measured at 3.366062 seconds; the first
caption starts at 3.300 seconds and the last caption ends at 229.721 seconds.

The TTS writer split the final CTA sentence into two cues because it contains
an internal question mark, so 38 narration lines produce 39 cues.

## 5. Measured demo facts

- `python3 phases/11-llm-engineering/17-agent-framework-tradeoffs/code/main.py`
  prints seven `[OK ]` lines and `7/7 cases passed.`
- Mappings: plain python once, langgraph three times, autogen once, crewai
  once, agno once.
- On screen, the seven cases are shown in Chinese with the framework names
  verbatim at 28 px; the exact English case labels live in `demo-output.txt`
  and in `seven_case_mappings` in the verification record.

## 6. Factual boundary

The demo was executed with Python 3.14.6's standard library. No framework
package, provider SDK, network call, or model weights are involved. It does not
prove framework behavior; it applies the decision tree described in the lesson
to seven bundled problem descriptors. Framework capability claims follow 2026
public documentation. These boundaries are stated verbatim on screen and in
narration.

## 7. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio
  clip.
- Every composition registers one paused GSAP timeline under its composition
  ID. Every visual beat is scheduled at the measured cue start in its act.
- The title host and composition run to 3.3 s; the hook remains visible from 0
  through the first cue end (act1 local 3.58 s), while the audio prefix and
  caption offset stay 3.2 s. The title hook and act1 hook share `top: 180px`,
  `left: 656px`, and `width: 608px`, so the hook does not move at the handoff.
- The frame-zero title card includes a compact `本地规则脚本 · 示例` tag under
  the abstraction matrix, so the local recommendation source is never shown as
  an unlabeled industry result.
- The seven-case rows use 28 px labels and 28 px framework pills, and the
  `7/7 cases passed` result is 34 px.
- Primary content stays inside `x=656..1264`; captions use 656 px horizontal
  margins for a 608 px safe width and a 60 px bottom margin.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`, so the captioned delivery
  matches the master audio level. The timeline SHA remains the unmodified
  TTS-derived WAV.
- `test_openmotion_1117.py` contains 22 contract tests, including a subprocess
  run of the lesson demo compared byte-for-byte with `demo-output.txt` and an
  import scan that rejects framework and provider SDK imports.

## 8. Verification

Fresh verification on 2026-12-03 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 229.733 seconds and 6,892 decoded video frames for both MP4 files.
- No embedded subtitle stream; 39 burned caption events.
- Full decode and start/middle/end seeks (0, 106, 211 s) pass for both files
  with zero stderr.
- Master/captioned audio correlation: 0.9999943981312164.
- Master/source-WAV correlation: 0.9999930746580468.
- Captioned/source-WAV correlation: 0.9999919752371574.
- First speech: 3.366062 seconds (master), 3.362479 seconds (captioned).
- Master and captioned: -18.8 LUFS, -4.8 dBTP, 2.2 LU LRA.
- Episode contract tests: 22/22 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- HyperFrames check report: `ok=true`, `browserSkipped=false`, zero lint,
  runtime, and layout errors, 38/38 contrast checks, and 40 non-blocking craft
  warnings (35 `dead_stretch`, 5 `text_below_floor`). Motion analysis is
  disabled in this CLI (`motion.enabled=false`, `samples=0`); its zero counts
  are not evidence that motion was checked.
- Master and captioned contact sheets match their exact extracted frames
  pixel-for-pixel: 16/16 and 13/13 tiles. The subtitle sheet includes a 25 s
  sample inside the longest cue (cue 4 spans 18.102-29.265 s globally).
- Caption boundaries are monotonic: cue 1 ends and cue 2 starts at source
  `00:00:03,680` (`00:00:06,880` after the 3.2 s shift); no cue overlaps.
- Hook continuity: 12,295 dark pixels in the 608x150 hook region at 3.15 and
  3.25 s and 12,296 at 3.3, 3.5, and 3.85 s; the 3.25 s sample confirms no
  title-to-act1 white gap.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 6,892 frames,
35.8 s. Render job: `17a1e22d-22a7-4423-a3ce-29d9a3467f22`.

HyperFrames check report:
`video-productions/11-17_Framework_Tradeoffs/.hyperframes/artifacts/checks/366159ee-461c-4ac6-a2f6-9e846a84d1b6.json`,
SHA-256 `007ad8f64d086db7ea3fbb3abeecf45da422b2bdd32cd156f6d70ef421e0043e`.

### Remaining warnings

- 40 non-blocking craft warnings: 35 `dead_stretch` and 5 `text_below_floor`
  groups. The five floor groups are title-card captions and explanatory spans
  (18-20 px); these spans are below the 28 px phone floor but are not required
  measured values or boundary labels. The seven case labels and framework
  names are 28 px, and both boundary labels are 30 px.
- Motion analysis is disabled in HyperFrames 0.9.106 (`samples=0`). The zero
  motion counts are not evidence that motion was checked.
- The recommendations come from a local rule script; they are not an industry
  ranking or benchmark, and framework capabilities follow 2026 public
  documentation.
- Full playback, listening, and complete mobile-crop human review remain open.
- CJK rendering uses local system fonts resolved by libass from
  `/System/Library/Fonts`. Another machine may produce different metrics
  unless a CJK font file is bundled.
- The burned captions use the shared white-fill, 42 px PingFang style; on the
  white canvas the fill reads as light grey with a dark outline, matching
  11-07 through 11-16.
- True peak is -4.8 dBTP, leaving more headroom than the -1 dBTP ceiling.
  Loudness is -18.8 LUFS, inside the -20 to -14 LUFS target.
- HyperFrames 0.9.106 is the cached toolchain; this task did not upgrade it.

## 9. Xiaohongshu packaging

- The 3:4 `xiaohongshu-cover.png` is prepared from the frame-zero hook. It is
  an 810x1080 center crop from x=555, scaled to 1080x1440.
- Prepared title: `四个 Agent 框架，到底选哪个？` (about 14 units, under the
  20-unit limit).
- Prepared body: the same research-agent demo and leaky abstraction, the four
  whiteboard shapes, the state/branching/observability questions, the measured
  seven cases with `7/7 cases passed`, the cost order
  `Agno ≈ LangGraph < CrewAI ≈ AutoGen`, and the no-framework option.
- Tags: `#AI #大模型 #LLM工程 #深度学习 #LangGraph #Agent`.
- Cover: the platform default first-frame cover from the captioned MP4.
- The episode was published on 2026-12-07 21:12 as
  `四个 Agent 框架，到底选哪个？` and was 审核中 in the note-manager list at
  verification. The verification record carries `publication.status: published`.

## 10. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below is the one used; the conversion prepends exactly
3.2 seconds of silence.

```bash
python3 phases/11-llm-engineering/17-agent-framework-tradeoffs/code/main.py \
  > video-productions/handoff/11-17/demo-output.txt

$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-17/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1117.mp3 \
  --write-subtitles video-productions/handoff/11-17/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1117.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-17_Framework_Tradeoffs/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-17_Framework_Tradeoffs --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-17_Framework_Tradeoffs --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-17_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each cue with a Python
stdlib timestamp shift. Burn captions with an FFmpeg build that includes
libass. The derived audio copy matches the composition's 0.8 gain:

```bash
"$FF" -y -i video-productions/11-17_Framework_Tradeoffs/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1117.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-17_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1117.wav \
  --subtitles video-productions/handoff/11-17/narration-source.vtt \
  --output video-productions/output/11-17_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-17/narration.ass \
  --offset 3.2 \
  --ffmpeg "$FF" \
  --ffprobe /opt/homebrew/bin/ffprobe
```

Generate the review images from the rendered files:

```bash
OUT=video-productions/handoff/11-17
"$FF" -y -ss 0 -i video-productions/output/11-17_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-17_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,2.2,16,30,40,50,62,78,92,104,120,140,160,176,196,227" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-17_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "6,14,25,30,50,70,90,115,140,160,176,200,226" --verify

for spec in "3.3 mobile-hook" "101 mobile-matrix" "141.4 mobile-decision" "176 mobile-cases" "226 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-17_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the regression tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1117.py -v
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
  abstraction matrix, decision questions, seven-case list, and CTA crops found
  no clipping or overlap, but this is not a human review.
- Before publication, decide whether to address the 40 craft warnings, perform
  a complete playback and listening pass, and record a five-part review
  covering content, visual, motion, audio, and privacy.
- Keep any published title within the 20-character limit.
