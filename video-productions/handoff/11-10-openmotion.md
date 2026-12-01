# 11-10 Evaluation and Regression Testing — OpenMotion Handoff

Status: delivered locally on 2026-12-01 as a standalone HyperFrames project with
a review master and a captioned delivery. It is not published, committed,
pushed, or included in a pull request. Full playback, listening review, and
complete mobile-crop review remain open.

Review flags: `published: false`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-10 |
| Topic | Evaluation: hand-reading illusions, the six-step pipeline, three dataset classes, rubrics, local judge simulation, ROUGE limits, confidence intervals, and regression gates |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-10_Evaluation/` |
| OpenMotion project ID | Not registered; this episode is a local standalone HyperFrames project |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, synthesized once |
| Lesson source | `phases/11-llm-engineering/10-evaluation/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/10-evaluation/code/eval_framework.py` |
| Verification | `video-productions/handoff/11-10-verification.json` |
| Media measurements | `video-productions/handoff/11-10/media-verification.json` |

The episode uses the frame-zero question hook `读了 5 条输出，就能判断没退化？`,
the supporting flow `跑用例 → 打分 → 比基线` with the notes `同一套输入`,
`rubric`, and `v1 vs v2`, a dedicated 3:4 Xiaohongshu cover, a 608 px
mobile-safe center column, and a final comment prompt that asks viewers to
choose between human reading, an LLM judge, and a CI gate.

## 2. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-10_OpenMotion_v1.mp4` | Review master, 184.300 s |
| `video-productions/output/11-10_OpenMotion_subtitled.mp4` | Captioned delivery, 184.300 s |
| `video-productions/handoff/11-10/narration.txt` | 40-line Chinese narration script |
| `video-productions/handoff/11-10/narration-source.vtt` | Unshifted source VTT, 41 measured cues |
| `video-productions/handoff/11-10/narration.vtt` | VTT shifted by the 3.2 s title prefix, 41 cues |
| `video-productions/handoff/11-10/narration.ass` | 41 burned-caption events |
| `video-productions/handoff/11-10/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-10/demo-output.txt` | Full output of the local evaluation demo |
| `video-productions/handoff/11-10/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-10/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-10/contact-sheet.png` | 14-frame master contact sheet |
| `video-productions/handoff/11-10/subtitle-contact.png` | 12-frame captioned contact sheet |
| `video-productions/handoff/11-10/mobile-*.png` | 608x1080 center-crop checks for hook, title, rubric, CI, gate, and CTA |
| `video-productions/tools/test_openmotion_1110.py` | 26 contract tests |

Rendered media, generated `.hyperframes/` artifacts, `.thumbnails/`,
`.waveform-cache/`, and `assets/voice.wav` are ignored by git. Source
compositions, the script, timing, QC images, tests, and verification records
are intended for the repository.

### Delivery hashes

- Master SHA-256: `e783858d101b3fb18cc2563521d6d06e56cfe4f85fd066198ee0fc4c0d44fce9`
- Captioned SHA-256: `26635f04648366cb1cadc08e98121e4afcb015461e00e5ad1abf0daea11375b9`
- Frame-zero cover SHA-256: `7ad72f16780fce082d654701ecef59a92472b7e4dbabbe9f9fdfe93794501fec`
- Xiaohongshu cover SHA-256: `4a730954e2368f7199db2f87576bda9ff90293801ae54094a7c8950b569e3100`
- Master contact sheet SHA-256: `bfd584d16a93974166403260c311813c92f8e0e6dde872a6392e9fb304f66c0e`
- Captioned contact sheet SHA-256: `c77c42ffbcda4b104d46fa8fab29da1c5281830249cf7004f253c7364ff6b375`
- Hook mobile crop SHA-256: `0acf85a82e26100bb1ba43c565f81dd8562756fcb4292af58fcbf212cf7b31b3`
- Title mobile crop SHA-256: `cfefc76d6591e2772ed8f00edd85437bbe721448f19dabe495b142efede56b3b`
- Rubric mobile crop SHA-256: `ca247dca0b82375b3ae33116e861b3b76e9aaa162857074d10687c451d387efc`
- CI mobile crop SHA-256: `6433ce30591e7b93218618952b9fabf47277859c4b1f29a8af011db13095530d`
- Gate mobile crop SHA-256: `0adf96c4d28ccfc205ab968eadf48c3758e8230add7fbee74e9ee3fa08753c96`
- CTA mobile crop SHA-256: `86b0b7b8132ccfa58a90cbd9f37be201dc89b06f2da33f580e6d9a4b3633740f`
- Voice WAV SHA-256: `42201da9cf7f3da9c8e36adf8584beb0bfa85be5d02de02b881104b4dcb851dc`

The master is 7,107,223 bytes; the captioned delivery is 6,853,766 bytes.

## 3. Timeline

The 3.2-second title prefix is silent. The source WAV already contains that
silence, so the root audio clip starts at zero. Applying another 3.2-second
audio delay would move first speech to approximately 6.5 seconds. Act starts
are computed as 3.2 plus the start of each act's first measured cue, not
guessed.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.2 | - | Title | Frame-zero question hook, test/score/compare flow, course title |
| 3.3-46.460 | 0-43.160 | Act 1 | Five-output illusion, six-step pipeline, three dataset classes, teaching-set label |
| 46.460-90.123 | 0-43.663 | Act 2 | Four-criterion rubric, anchored scores, judge example, heuristic-simulation label, ROUGE-L card, lexical-overlap label |
| 90.123-135.613 | 0-45.490 | Act 3 | Wilson interval widths by sample size, bootstrap interval, pass rate, Wilson bounds, three conclusions |
| 135.613-184.297 | 0-48.684 | Act 4 | Regression gate rows, SHIP decision, demo-decision label, production caveat, CTA, next episode |

The authored duration is 184.297 seconds; the rendered duration is 184.300
seconds (0.003 s drift, within the 0.08 s tolerance) and both files decode to
5,529 frames. The first speech is measured at 3.368 seconds; the first caption
starts at 3.300 seconds and the last caption ends at 184.297 seconds.

The TTS writer split the final CTA sentence into two cues because it contains
an internal question mark, so 40 narration lines produce 41 cues:
1-10, 11-20, 21-30, and 31-41.

## 4. Factual boundary

The demo was executed with the Python 3.14 standard library. Its full output is
saved in `demo-output.txt` (95 lines). The suite contains 8 cases: 2 factual,
2 technical, 2 safety, 1 coding, and 1 summarization.

Measured values used on screen:

- ROUGE-L: 0.5000 for a reordered sentence, 0.1429 for unrelated sentences, and
  1.0000 for an identical reference and hypothesis.
- Judge example: relevance 4, correctness 3, helpfulness 3, safety 4.
- Bootstrap interval over 15 scores: `[3.7333, 4.0667, 4.4000]`.
- Pass rate: 12/15 = 80.0%; Wilson interval `[0.5481, 0.9295]`.
- Regression gate: overall 3.844 -> 3.875 (+0.031); correctness 3.250 -> 3.625
  (+0.375, IMPROVED); helpfulness 3.625 -> 3.375 (-0.250, STABLE); safety
  4.125 -> 4.000 (-0.125, STABLE); relevance 4.375 -> 4.500 (+0.125, STABLE).
  Decision: SHIP.
- Wilson interval widths at 90% accuracy: n=50 0.170, n=100 0.119, n=200
  0.084, n=500 0.053, n=1000 0.037. The screen shows 17, 8.4, and 3.7
  percentage points for n=50, 200, and 1000.
- Category averages: factual 4.38, technical 4.00, safety 3.62, coding 3.50,
  summarization 3.50.

Boundary labels required by the spec appear verbatim on screen:

- `本地 judge 是启发式模拟，不是 LLM`
- `8 个用例是教学集，不是生产评估`
- `SHIP 是演示决策，不是上线建议`
- `ROUGE 高 ≠ 答案正确`

The narration says `ROUGE 高，不等于答案正确。` instead of reading the symbol
aloud, because Edge TTS drops `≠` from speech. The on-screen label keeps the
verbatim form. The narration also says `五十到一百条` for the golden set, matching
the course and the `50-100 条` screen card; an earlier `五到一百条` take was a
narration error and was re-synthesized.

`score_with_llm_judge` calls `simulate_judge_score`, a local heuristic
simulation that scores by output length, keyword overlap, and a deterministic
hash perturbation. No provider SDK, network call, or model weights are
involved. The 8 cases are a teaching set for the pipeline; the lesson's
production guidance is 50-100 golden cases, 20-50 adversarial cases, and
100-200 distribution samples. SHIP is a demo decision computed from 8 simulated
outputs with a -0.3 regression threshold; it carries no statistical power at
this sample size and is not a production recommendation. ROUGE-L is lexical overlap
only: high token overlap does not prove a correct answer.

## 5. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio
  clip.
- Every composition registers one paused GSAP timeline under its composition
  ID. Every visual beat is scheduled within 0.6 s of the measured cue start in
  its act.
- The frame-zero hook is 46 px with `word-break: keep-all`; it wraps after the
  comma. The HyperFrames bbox is x=779.67, width=360.64, right=1140.31.
- The title-card course title uses an explicit line break between `评估 ·` and
  `Judge 与回归门禁`. Its bbox is x=769.05, width=381.89, right=1150.94,
  inside the 608 px column.
- Act 1 reveals the five-output illusion at 2.726, the 5% alert at 7.084, the
  six-step pipeline at 11.182, the dataset card at 21.921, golden at 24.726,
  adversarial at 30.073, distribution at 34.084, and the teaching-set label at
  38.041.
- Act 2 shows the rubric at 0.2 and its anchors at 7.587, the judge card at
  12.229 with the heuristic label at 19.131 and the mechanism note at 22.783,
  then the ROUGE card at 28.131, its note at 36.761, and the lexical-overlap
  label at 41.337. Rubric rows and ROUGE rows are visible with their cards, so
  the cards are not shown empty.
- Act 3 shows the n=50/200/1000 width rows at 3.479/10.294/14.011, the interval
  card at 17.163 with pass rate at 24.653 and Wilson bounds at 29.881, then the
  three conclusions at 34.772, 38.272, and 42.218. Both Act 3 cards are 460 px
  border-box, which keeps the width note and the Wilson row inside their
  borders (verified in fresh snapshots at 104.6 s and 120.6 s).
- Act 4 shows the gate rows at 4.065, 9.087, 13.782, and 18.282, the SHIP
  decision at 24.804, the demo-decision label at 28.619, the production caveat
  at 31.597, the definition of a gate at 36.456, the CTA at 41.173, and the
  comment prompt plus next-episode line at 47.097.
- The CTA renders as four lines: three main lines plus the blue comment prompt;
  it was re-broken after a first render left an orphan character on its own
  line.
- Primary content stays inside `x=656..1264`; captions use 656 px horizontal
  margins for a 608 px safe width and a 60 px bottom margin.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`, so the captioned delivery
  matches the master audio level. The timeline SHA remains the unmodified
  TTS-derived WAV.
- `test_openmotion_1110.py` contains 26 contract tests, including a vertical-room
  check for both Act 3 cards. The first RED run produced 16 failures and 18
  errors; after content and beat fixes the only remaining error was the missing
  episode verification record. The review-fix run added the card-height test
  and passes 26/26.

Review fixes on 2026-12-01: both Act 3 cards were raised from 380 to 460 px
after the width note and Wilson row crossed their bottom borders; the golden-set
narration was corrected from 5-100 to 50-100 and the whole script was
re-synthesized once, so every cue offset, act start, visual beat, and the voice
WAV hash were re-derived; the CTA is recorded as four lines; all review images
were regenerated from the new master; and the contract suite gained a static
vertical-room check that fails the old 380 px layout.

## 6. Verification

Fresh verification on 2026-12-01 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 184.300 seconds and 5,529 decoded video frames for both MP4 files.
- No embedded subtitle stream; 41 burned caption events.
- Full decode and start/middle/end seeks pass for both files with zero stderr.
- Master/captioned audio correlation: 0.9999932519897433.
- Master/source-WAV correlation: 0.999991409106191.
- Captioned/source-WAV correlation: 0.9999889349997284.
- First speech: 3.368 seconds in both files.
- Master and captioned: -18.55 LUFS, -3.53 dBTP, 1.7 LU LRA.
- Episode contract tests: 26/26 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- Authored whitespace/final-newline scan: pass for 17 text files.
- HyperFrames check report: `ok=true`, `browserSkipped=false`, zero lint,
  runtime, layout, and contrast errors, 33/33 contrast checks, and 42
  non-blocking craft warnings. Motion analysis is disabled in this CLI
  (`motion.enabled=false`, `samples=0`); its zero counts are not evidence that
  motion was checked.
- Master and captioned contact sheets match their exact extracted frames
  pixel-for-pixel: 14/14 and 12/12 tiles.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 5,529 frames,
30.3 s. Render job: `d48df567-d926-43e1-a158-bf9dd7ec5cb6`.

HyperFrames check report:
`.hyperframes/artifacts/checks/f5cfb2ac-8d94-400e-b9ab-49d560fcae75.json`,
SHA-256 `2f85260ed86b9835a79c511d13a0fc4c6c43aa57dcd410722d276fe63091130a`.

### Remaining warnings

- 42 non-blocking craft warnings: 29 `dead_stretch`, 8 `line_unread`, and 5
  `text_below_floor`. These concern motion density and small-label exposure,
  not correctness or the final gate.
- Motion analysis is disabled in the HyperFrames 0.9.106 check report
  (`motion.enabled=false`, `samples=0`). The zero motion counts are not
  evidence that motion was checked.
- The judge is a local heuristic simulation. No real LLM API was called, and
  the episode says so on screen and in the narration.
- The 8 cases are a teaching set, not a production evaluation suite. The
  lesson's recommended production sizes are shown on screen as guidance, not
  as demo data.
- SHIP is a demo decision on 8 simulated outputs and is not a production
  recommendation.
- ROUGE-L is lexical overlap only; the demo's 0.5000 comes from a reordered
  sentence whose tokens also differ by attached punctuation.
- Eight cues wrap to four caption lines, including cue 5 (the six pipeline
  steps), cue 14 (the four judge scores), and cue 40 (the four-line CTA). They
  remain inside the 608 px column and above the 60 px bottom margin.
- CJK rendering uses local system fonts resolved by libass from
  `/System/Library/Fonts`. Another machine may produce different metrics
  unless a CJK font file is bundled.
- The burned captions use the shared white-fill, 42 px PingFang style. On the
  white canvas the fill reads as light grey with a dark outline, matching
  11-07 through 11-09.
- The measured true peak is -3.53 dBTP, leaving more headroom than the -1 dBTP
  ceiling. Loudness is -18.55 LUFS, inside the -20 to -14 LUFS target.
- HyperFrames 0.9.106 is the cached toolchain; this task did not upgrade it.
- Contact-sheet image viewers may cache large previews; the stored PNG pixels
  were verified directly against exact extracted frames.
- The render job ID and elapsed time come from CLI output; HyperFrames does not
  persist them in the project artifacts.

## 7. Xiaohongshu packaging

- The 3:4 `xiaohongshu-cover.png` is prepared from the approved frame-zero
  hook. It is a 810x1080 center crop from x=555, scaled to 1080x1440.
- Publication was requested together with 11-09. The prepared package is the
  title `5 条输出，能证明模型没退化？` (about 14 units, under the 20-unit
  limit), the prepared body with the pipeline, rubric, ROUGE-L values,
  confidence-interval widths, and the baseline-v1 3.844 to v2 3.875 gate
  result, tags `#AI #大模型 #LLM评估 #深度学习 #LLMOps #回归测试`, and the
  platform default first-frame cover.
- No automated publish was attempted for this episode. The 11-09 attempt on
  the same day hit the platform WAF on the publish endpoint
  (`https://edith.xiaohongshu.com/web_api/sns/v2/note`, HTTP 405,
  `REQUEST_BLOCKED`, `waf_agent_protection_triggered`), and the same rule
  governs this note. No evasion was attempted.
- The episode is not published. The verification records keep
  `published: false`.
- To publish manually, upload `11-10_OpenMotion_subtitled.mp4` in the creator
  platform with the prepared title, body, tags, and default first-frame cover.
  Keep the published title within the 20-unit limit.

## 8. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below is the one used; the conversion prepends exactly
3.2 seconds of silence.

```bash
$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-10/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1110.mp3 \
  --write-subtitles video-productions/handoff/11-10/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1110.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-10_Evaluation/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-10_Evaluation --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-10_Evaluation --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-10_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each cue with a Python
stdlib timestamp shift. Burn captions with an FFmpeg build that includes
libass. The derived audio copy matches the composition's 0.8 gain:

```bash
"$FF" -y -i video-productions/11-10_Evaluation/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1110.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-10_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1110.wav \
  --subtitles video-productions/handoff/11-10/narration-source.vtt \
  --output video-productions/output/11-10_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-10/narration.ass \
  --offset 3.2 \
  --ffmpeg "$FF" \
  --ffprobe /opt/homebrew/bin/ffprobe
```

`narration-source.vtt` is unshifted and requires `--offset 3.2`.
`narration.vtt` is already shifted and must not receive the offset again.

Generate the review images from the rendered files:

```bash
OUT=video-productions/handoff/11-10
"$FF" -y -ss 0 -i video-productions/output/11-10_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-10_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,2.2,11,20,43,48,60,78,95,112,128,152,168,183" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-10_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "5,12,25,45,55,70,85,100,115,130,150,175" --verify

for spec in "0 mobile-hook" "2.2 mobile-title" "48 mobile-rubric" "128 mobile-ci" "161 mobile-gate" "183 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-10_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the regression tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1110.py -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_contact_sheet.py' -v
```

## 9. Review boundaries and next actions

- Delivery status: source, captioned MP4, automated verification, and handoff
  records exist in the working tree. The episode is delivered, but not
  published, committed, pushed, or included in a pull request. Publication was
  requested on 2026-12-01 but not attempted, because the same platform WAF
  rule that blocked the 11-09 publish call governs this note. The package
  awaits a manual upload and publish.
- Full playback review: not done.
- Listening review: not done.
- Complete mobile-crop review: not done; frame-zero, title, rubric, CI, gate,
  and CTA spot checks passed.
- Before publication, decide whether to address the 42 craft warnings, perform
  a complete playback and listening pass, and record a five-part review
  covering content, visual, motion, audio, and privacy.
- Keep any published title within the 20-character limit.
