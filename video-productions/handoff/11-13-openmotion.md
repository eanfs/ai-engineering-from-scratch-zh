# 11-13 Production LLM Application — OpenMotion Handoff

Status: delivered locally on 2026-12-02 as a standalone HyperFrames project with
a review master and a captioned delivery. It was published to Xiaohongshu on 2026-12-04 23:21 (已发布 at verification); it is not committed, pushed, or included in a pull request.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-13 |
| Topic | Production architecture, streaming, three failure layers, the measured local run, observability, and deployment checklist |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-13_Production_App/` |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, 36 lines / 37 measured cues |
| Lesson source | `phases/11-llm-engineering/13-production-app/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/13-production-app/code/production_app.py` |
| Verification | `video-productions/handoff/11-13-verification.json` |
| Media measurements | `video-productions/handoff/11-13/media-verification.json` |
| Prepared Xiaohongshu title | `原型一下午，上线为什么崩？` |

The frame-zero hook is `一个下午做出来的 AI 功能，为什么上线就崩？`. It stays
visible in the title and remains fully visible at act1 local 0 through the end
of the first cue. Course identity is secondary. The final prompt is
`你的生产栈最缺哪一块：流式、重试，还是成本看板？评论区选一个。`.

## 2. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-13_OpenMotion_v1.mp4` | Review master, 234.100 s, 7,023 frames |
| `video-productions/output/11-13_OpenMotion_subtitled.mp4` | Captioned delivery, 234.100 s, 7,023 frames |
| `video-productions/handoff/11-13/narration.txt` | 36-line Chinese narration script |
| `video-productions/handoff/11-13/narration-source.vtt` | Unshifted source VTT, 37 cues |
| `video-productions/handoff/11-13/narration.vtt` | VTT shifted by the 3.2 s title prefix |
| `video-productions/handoff/11-13/narration.ass` | 37 burned-caption events |
| `video-productions/handoff/11-13/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-13/demo-output.txt` | Full output of the local capstone demo |
| `video-productions/handoff/11-13/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-13/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-13/contact-sheet.png` | 14-frame master contact sheet |
| `video-productions/handoff/11-13/subtitle-contact.png` | 12-frame captioned contact sheet |
| `video-productions/handoff/11-13/mobile-*.png` | 608x1080 hook, architecture, failures, load, checklist, and CTA crops |
| `video-productions/tools/test_openmotion_1113.py` | 21 contract tests |

Rendered media, generated `.hyperframes/` artifacts, and `assets/voice.wav` are
ignored by git. Source compositions, script, timing, QC images, tests, and
verification records are intended for the repository.

### Delivery hashes

- Master SHA-256: `4f170389ff9f45aef4e4d7e4873a22bfe22d345cfd6642da4a48f0e91cf34597`
- Captioned SHA-256: `ba6ce1ed4a98cc7eb6cf3bb74473c58eb91bdd651de7a4b9d3fa14d7a5fc7186`
- Frame-zero cover SHA-256: `2c343e4fc66a8b84d46596d7c3d94e7c0c3ed6397a5d51221afd94fa3fbdef3e`
- Xiaohongshu cover SHA-256: `d23ab7b24e38bf18c01a15141721cbfb1772c2a42c6b1caab37df6d472e3b589`
- Master contact sheet SHA-256: `c3b2e86c6cf954a8d641c639101cf5543cff55abcde63be668fbc3c4fb524a62`
- Captioned contact sheet SHA-256: `5d4722cb2951e8330dea09b52c846e194bcdb1059f1c59f49afe34118480ab9a`
- Voice WAV SHA-256: `59e42089ef1485521094fb99c9c232bafb4e8d09b9c9295abb4b55017c609054`

The master is 9,232,283 bytes; the captioned delivery is 9,587,542 bytes.

## 3. Timeline

The 3.2-second title prefix is silent. The source WAV already contains that
silence, so the root audio clip starts at zero. Applying another 3.2-second
audio delay would move first speech to approximately 6.4 seconds.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.2 | - | Title | Frame-zero hook, prototype-to-production flow, course title |
| 3.3-58.145 | 0-54.845 | Act 1 | Prototype gap, seven-component architecture, streaming experience, local-provider label |
| 58.145-95.536 | 0-37.391 | Act 2 | API, model, and application failure layers; retry, fallback, timeout, local-demo label |
| 95.536-167.906 | 0-72.370 | Act 3 | Three normal requests, cache hit, 61 streamed tokens, guardrails, A/B split, cost summary, health check |
| 167.906-234.080 | 0-66.174 | Act 4 | Six-sample eval caveat, 20-concurrent load test, final totals, observability, complete 15-item deployment checklist, CTA |

The authored duration is 234.080 seconds; the rendered duration is 234.100
seconds (0.020 s drift, within the 0.08 s tolerance). Both files decode to
7,023 frames. First speech is measured at 3.368875 seconds. The first caption
starts at 3.300 seconds and the last caption ends at 234.080 seconds.

The TTS writer split the final CTA sentence into two cues because it contains
an internal question mark, so 36 narration lines produce 37 cues: 1-10, 11-17,
18-27, and 28-37.

## 4. Source facts and factual boundary

The demo was executed with Python 3.14. No provider SDK, network call, or
external LLM API is involved. Model responses are local string templates;
latency sleeps and injected failures use unseeded randomness.

Measured values used on screen:

- Normal requests: `104.35 ms / $0.00088`, `178.76 ms / $0.0008725`,
  `219.60 ms / $0.000725`.
- Cache hit: `0.24 ms / $0.0`; streaming: `61` tokens.
- Guardrails: injection blocked, PII redacted (`['ssn']`), benign passed.
- A/B distribution: `v1 89.1% / v2 10.9%`.
- Cost summary: `7` requests, `184` input / `466` output tokens, `$0.00512`,
  cache hit `14.29%`.
- Health: `healthy`, `8` requests, `6` eval entries.
- Load: `20` concurrent in `1600.55 ms`, average `389.08 ms`, `0` errors.
- Final: `27` requests, `$0.02279`, cache hit `3.7%`.

Boundary labels appear verbatim on screen and in narration:

- `LLM 响应是本地模拟，不是真实 provider`
- `成本与延迟来自本地演示`
- `20 并发负载测试是本机结果`

The deployment checklist restores all 15 course items, numbered 01-15 in a
three-column layout, including per-user rate limiting, configured/tested
semantic cache, and the 100-concurrent-user load-test acceptance item. The
load-test value sentence now says `本机负载测试` before its first number.

The provider/local-cost labels are visible with the first measured request
card, before the numbers are discussed. The load label appears with the load
card. The seven-request cost summary and eight-request health check are
explicitly described as different observation windows. Six eval entries are
explicitly insufficient to establish model quality. Zero local load-test
errors are explicitly not treated as proof of production capacity or tail
latency.

### Brief versus live output

The live run differs from the controller brief in timing-only fields:

| Field | Brief | Live |
|---|---|---|
| Normal latency 1 | 204.01 ms | 104.35 ms |
| Normal latency 2 | 269.47 ms | 178.76 ms |
| Normal latency 3 | 184.51 ms | 219.60 ms |
| Cache-hit latency | 0.12 ms | 0.24 ms |
| Load total | 2080.92 ms | 1600.55 ms |
| Load average | 423.99 ms | 389.08 ms |

All three normal costs and every non-timing value match the brief. Per the
task instruction, live output is authoritative. The required hook, CTA, and
boundary labels were not changed.

## 5. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio
  clip with composition ID `main`.
- Every composition registers one paused GSAP timeline under its composition
  ID. Visual reveals follow measured cue starts.
- Primary content stays inside `x=656..1264`; captions use 656 px horizontal
  margins for a 608 px safe width and a 60 px bottom margin.
- The hook is 46 px and wraps inside the 608 px column. RGB-luminance pixel
  checks found 12,409 dark pixels in the hook region at 3.3, 3.5, and 3.85 s.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`; the timeline hash remains the
  unmodified TTS-derived WAV.
- The first 26-line narration draft failed the 34-40-line contract and was
  discarded. One final Edge TTS synthesis produced the delivered script.
- The first RED test run exposed a timestamp-parser bug in the test and timing
  mismatches in acts 2-4. These were corrected before the final render.
- The initial 16-bit grayscale hook measurement was invalid; it was replaced
  with RGB-luminance measurement on exact master frames.

## 6. Verification

Fresh verification on 2026-12-02 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 234.100 seconds and 7,023 decoded video frames for both MP4 files.
- No embedded subtitle stream; 37 burned caption events.
- Full decode and start/middle/end seeks (0, 117, 232 s) pass for both files
  with zero stderr.
- Master/captioned audio correlation: 0.9999921053938575.
- Master/source-WAV correlation: 0.9999917579358157.
- Captioned/source-WAV correlation: 0.9999897075262429.
- First speech: 3.368875 seconds in both files.
- Master and captioned: -18.41 LUFS, -1.92 dBTP, 2.3 LU LRA.
- Episode contract tests: 23/23 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- HyperFrames check: `ok=true`, `browserSkipped=false`, zero lint, runtime,
  layout, and contrast errors, 67/67 contrast checks, and 34 non-blocking craft
  warnings. Motion analysis is disabled (`samples=0`); zero motion findings are
  not evidence that motion was checked.
- Contact sheets match exact extracted frames pixel-for-pixel: 14/14 and 12/12.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 7,023 frames,
42.7 s. Render job: `5ed4740a-2c63-4c06-8dcd-e6e07312af4d`.

HyperFrames report:
`video-productions/11-13_Production_App/.hyperframes/artifacts/checks/b95e609c-478e-4324-8c77-ba11756e79e7.json`,
SHA-256 `8395765bc17638468da07b8fa0e66dbb3711c13535845809083e6d131fb1d0ae`.

### Remaining warnings

- 34 non-blocking craft warnings: 29 `dead_stretch` and 5 `text_below_floor`.
- Motion analysis is disabled in HyperFrames 0.9.106; zero motion counts are
  not evidence that motion was checked.
- Timing values vary between demo runs because sleeps and injected failures
  are unseeded.
- Full playback, listening, and complete mobile-crop human review remain open.
- CJK caption rendering uses local system fonts resolved by libass. Another
  machine may produce different metrics unless a CJK font is bundled.
- White caption fill with a dark outline reads light grey on the white canvas,
  matching the established series style.

## 7. Xiaohongshu packaging

- Prepared title: `原型一下午，上线为什么崩？` (under the 20-unit limit).
- Prepared body: the prototype-to-production gap, seven components, streaming,
  three failure layers, live local measurements, guardrails, A/B split, cost
  and health checks, 20-concurrent local load test, and deployment checklist.
- Tags: `#AI #大模型 #LLM工程 #深度学习 #生产部署 #成本优化`.
- Cover: 1080x1440 crop from the frame-zero hook; the platform default
  first-frame cover can also be used.
- No publication was attempted. All publication flags remain false.

## 8. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below synthesizes the final narration once; conversion
prepends exactly 3.2 seconds of silence.

```bash
$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-13/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1113.mp3 \
  --write-subtitles video-productions/handoff/11-13/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1113.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-13_Production_App/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-13_Production_App --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-13_Production_App --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-13_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each source cue with a
Python stdlib timestamp shift. Burn captions with the libass FFmpeg build:

```bash
"$FF" -y -i video-productions/11-13_Production_App/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1113-r1.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-13_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1113-r1.wav \
  --subtitles video-productions/handoff/11-13/narration-source.vtt \
  --output video-productions/output/11-13_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-13/narration.ass \
  --offset 3.2 --ffmpeg "$FF" --ffprobe /opt/homebrew/bin/ffprobe
```

`narration-source.vtt` is unshifted and requires `--offset 3.2`.
`narration.vtt` is already shifted and must not receive the offset again.

Generate review images:

```bash
OUT=video-productions/handoff/11-13
"$FF" -y -ss 0 -i video-productions/output/11-13_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-13_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,2.2,3.3,24,61,76,100,125,146,160,186,200,210,228" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-13_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "3.3,4,24,61,76,100,125,146,186,200,210,228" --verify

for spec in "3.3 mobile-hook" "24 mobile-architecture" "85 mobile-failures" "186 mobile-load" "210 mobile-checklist" "228 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-13_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1113.py -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_contact_sheet.py' -v
git diff --check
```

## 9. Review boundaries and next actions

- Delivery status: source, captioned MP4, automated verification, and handoff
  records exist in the working tree. The episode was published to Xiaohongshu on 2026-12-04 23:21 (已发布 at verification);
  it is not committed, pushed, or included in a pull request.
- Full playback review: not done.
- Listening review: not done.
- Complete mobile-crop review: not done. Automated inspection of representative
  frames and crops found no clipping or overlap, but this is not human review.
- Before publication, decide whether to address the 34 craft warnings, perform
  complete playback and listening passes, and record content, visual, motion,
  audio, and privacy review.
- Keep the prepared title within the 20-unit limit.
