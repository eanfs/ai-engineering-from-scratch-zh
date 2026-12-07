# 11-09 Function Calling and Tool Use — OpenMotion Handoff

Status: delivered locally on 2026-12-01 as a standalone HyperFrames project with
a review master and a captioned delivery. It was published to Xiaohongshu on
2026-12-01 22:23; it is not committed, pushed, or included in a pull request.
Full playback, listening review, and complete mobile-crop review remain open.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-09 |
| Topic | Function calling: the five-step tool loop, JSON Schema validation, local stub execution, parallel calls, and the security/recovery boundary |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-09_Function_Calling/` |
| OpenMotion project ID | Not registered; this episode is a local standalone HyperFrames project |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, synthesized once |
| Lesson source | `phases/11-llm-engineering/09-function-calling/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/09-function-calling/code/function_calling.py` |
| Verification | `video-productions/handoff/11-09-verification.json` |
| Media measurements | `video-productions/handoff/11-09/media-verification.json` |

The episode uses the frame-zero question hook `模型查不了天气，谁在替它查？`,
the supporting line `模型只发 JSON，执行的是你的代码`, a dedicated 3:4
Xiaohongshu cover, a 608 px mobile-safe center column, and a final comment
prompt that asks viewers to choose between an allowlist, argument validation,
and rate limiting.

## 2. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-09_OpenMotion_v1.mp4` | Review master, 168.300 s |
| `video-productions/output/11-09_OpenMotion_subtitled.mp4` | Captioned delivery, 168.300 s |
| `video-productions/handoff/11-09/narration.txt` | 40-line Chinese narration script |
| `video-productions/handoff/11-09/narration-source.vtt` | Unshifted source VTT, 40 measured cues |
| `video-productions/handoff/11-09/narration.vtt` | VTT shifted by the 3.2 s title prefix, 40 cues |
| `video-productions/handoff/11-09/narration.ass` | 40 burned-caption events |
| `video-productions/handoff/11-09/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-09/demo-output.txt` | Full output of the local function-calling demo |
| `video-productions/handoff/11-09/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-09/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-09/contact-sheet.png` | 14-frame master contact sheet |
| `video-productions/handoff/11-09/subtitle-contact.png` | 12-frame captioned contact sheet |
| `video-productions/handoff/11-09/mobile-*.png` | 608x1080 center-crop checks for hook, title, loop, validation, parallel calls, and CTA |
| `video-productions/tools/test_openmotion_1109.py` | 26 contract tests |

Rendered media, generated `.hyperframes/` artifacts, `.thumbnails/`,
`.waveform-cache/`, and `assets/voice.wav` are ignored by git. Source
compositions, the script, timing, QC images, tests, and verification records
are intended for the repository.

### Delivery hashes

- Master SHA-256: `3c05ade56ffc38e5d566477f1200625035b5e0ebf001ef60e4190ca2c10439a9`
- Captioned SHA-256: `74608a2d8e7c9050cafa8c9839c0d4e5c73ee5c407feb44802f6373049d0f393`
- Frame-zero cover SHA-256: `d235564e9e3ed0f29ded9f022f8f3144758b983bb625d6efab1169249bb19a4c`
- Xiaohongshu cover SHA-256: `0c12cb3d3041b77518ee8dfbd307098577a5bea795f6bf8bf8aac643089e4003`
- Master contact sheet SHA-256: `2802bf215999659a0a505d75054598841a027554b7bf3a490fa3d40917147932`
- Captioned contact sheet SHA-256: `fe2db60a4f648468b1921d99cc3f6b10590bc3e45b7f35cd1d58afa413d827ee`
- Hook mobile crop SHA-256: `1715af61f6b87d6bd0aade91fa7eaf72f045198b045c051577904e079dd48851`
- Loop mobile crop SHA-256: `37661543943a8ab44755ecc861cdcf31d7c2af7353cf5cf7e5f9c3ef8fe63590`
- Validation mobile crop SHA-256: `c3a338382d487559fb8a28982299ee75a3fe1d94a8ad976c7d02f5a360c872b0`
- Parallel mobile crop SHA-256: `885f8bffe00de04494675d6cf4fd31981fae0197d7341bd48de8cf2e9d2b2c75`
- CTA mobile crop SHA-256: `adda08bdb62af9072c5a8752b6aec02086acee542f7954f715a13cabc49869ee`
- Voice WAV SHA-256: `7b2d9d349e4ed441bd4ef5f57cefffd4bf4ed71da0c00d2000710bac3d6cce09`

The master is 6,956,337 bytes; the captioned delivery is 6,517,733 bytes.

## 3. Timeline

The 3.2-second title prefix is silent. The source WAV already contains that
silence, so the root audio clip starts at zero. Applying another 3.2-second
audio delay would move first speech to approximately 6.5 seconds.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.2 | - | Title | Frame-zero question hook, user/model/application flow, course title |
| 3.3-44.395 | 0-41.095 | Act 1 | Model capabilities, five-step tool loop, declaration note, model-never-executes line, local-simulation label |
| 44.395-78.428 | 0-34.033 | Act 2 | JSON Schema fields, description-as-prompt note, five validation outcomes |
| 78.428-122.319 | 0-43.891 | Act 3 | Five stub tools, calculator/weather/run_code results, parallel weather calls, zero-tool joke |
| 122.319-168.297 | 0-45.978 | Act 4 | Path traversal/import/dunder blocks, AST boundary, structured errors, five guardrails, comment CTA |

The authored duration is 168.297 seconds; the rendered duration is 168.300
seconds (0.003 s drift, within the 0.08 s tolerance) and both files decode to
5,049 frames. The first speech is measured at 3.357 seconds; the first caption
starts at 3.300 seconds and the last caption ends at 168.297 seconds.

## 4. Factual boundary

The demo was executed with the Python 3.14 standard library. Its full output is
saved in `demo-output.txt` (98 lines). The five registered tools and parameter
lists are:

| Tool | Parameters |
|---|---|
| `calculator` | `expression`, `precision` |
| `get_weather` | `city`, `units` |
| `web_search` | `query`, `max_results` |
| `read_file` | `path` |
| `run_code` | `code`, `language` |

The validation demo returns `VALID` for `get_weather {city: "Tokyo"}` and four
errors before execution: a missing `city`, `kelvin` not in
`[celsius, fahrenheit]`, an integer where `expression` must be a string, and an
unknown tool name. The screen repeats these five outcomes.

Measured execution values used on screen:

- `calculator("(10 + 5) * 3 / 2")` returns `22.5`.
- `get_weather("Tokyo")` returns `temp_c 18`, `cloudy`, humidity `72`, wind
  `14`.
- `get_weather("Mars")` returns `error: true`, `code: CITY_NOT_FOUND`, and does
  not crash.
- `run_code("result = sum(range(1, 101))")` returns `5050`.
- The parallel query returns two calls: Tokyo `18C cloudy` and London `12C
  rainy`.
- `"Tell me a joke"` returns no tool call and 0 iterations.

Boundary labels required by the spec appear verbatim on screen and in the
narration:

- `本地规则决策，不是真实 LLM API`.
- `工具执行是本地 stub，不是真实天气服务`.
- `静态 AST 检查是教学过滤，不是沙箱`.
- `结构化错误让模型自我修正`.

`simulate_model_decision` is a local rule-based simulation. No provider API,
network call, or model weights are involved. The tools are local stubs:
`get_weather` reads an in-memory city table, `web_search` reads an in-memory
result table, and `read_file` reads an in-memory file map. `run_code` applies a
static AST guard and a restricted builtin set in the same interpreter; it is a
teaching filter, not a sandbox. The episode states that production must move
untrusted code into a separate process or container.

The demo also blocks path traversal (`../../etc/passwd` returns `FORBIDDEN`),
`import` inside `run_code` (returns `SECURITY_VIOLATION`), and a dunder
`__import__` inside `calculator` (rejected by the character allowlist). Errors
return as structured JSON so the model can correct its arguments.

The five lesson guardrails shown on screen are parameterized operations, an
explicit function allowlist, argument validation, sanitized tool results, and a
call budget.

## 5. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio
  clip.
- Every composition registers one paused GSAP timeline under its composition
  ID. Every visual beat is scheduled within 0.6 s of the measured cue start in
  its act.
- The frame-zero hook is 46 px with `word-break: keep-all`; it wraps after the
  comma. The HyperFrames bbox is x=779.67, width=360.64, right=1140.31.
- The title-card course title uses an explicit line break between
  `Function Calling ·` and `工具调用循环`. Its bbox is x=765.53, width=388.94,
  right=1154.47, inside the 608 px column.
- Act 1 reveals the five loop rows at their spoken cues. The declaration note,
  the model-never-executes line, and the local-simulation label follow the same
  measured schedule.
- Act 2 shows `name`, `description`, `city`, `units`, `enum`, and `required`,
  then the five validation outcomes. The first render hid the three middle
  error rows because the wrapper animated opacity while its children kept
  `opacity: 0`; the fix removes the child base opacity and targets only
  `#a92-valid` and `#a92-unknown`.
- Act 3 shows the five tool chips, the stub boundary, four measured results,
  the two parallel calls, and the zero-tool joke row.
- Act 4 shows the three blocked operations, the AST teaching-filter label, the
  production-isolation note, a structured `CITY_NOT_FOUND` result, the five
  guardrails, and the three-line comment CTA.
- Primary content stays inside `x=656..1264`; captions use 656 px horizontal
  margins for a 608 px safe width and a 60 px bottom margin.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`, so the captioned delivery
  matches the master audio level. The timeline SHA remains the unmodified
  TTS-derived WAV.
- `test_openmotion_1109.py` contains 26 contract tests. The first RED run
  produced 11 failures and 3 errors; two failures were content assertions and
  nine were beat-alignment failures caused by misread act-local cue offsets.
  After the fixes, only the three media/verification tests remained red until
  the render and handoff records existed. Final GREEN: 26/26.

## 6. Verification

Fresh verification on 2026-12-01 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 168.300 seconds and 5,049 decoded video frames for both MP4 files.
- No embedded subtitle stream; 40 burned caption events.
- Full decode and start/middle/end seeks pass for both files with zero stderr.
- Master/captioned audio correlation: 0.9999932302793629.
- Master/source-WAV correlation: 0.9999907572157545.
- Captioned/source-WAV correlation: 0.9999897629800055.
- First speech: 3.357 seconds in both files.
- Master and captioned: -18.63 LUFS, -3.94 dBTP, 2.0 LU LRA.
- Episode contract tests: 26/26 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- Authored whitespace/final-newline scan: pass for 15 text files.
- HyperFrames check report: `ok=true`, `browserSkipped=false`, zero lint,
  runtime, layout, and contrast errors, 41/41 contrast checks, and 31
  non-blocking craft warnings. Motion analysis is disabled in this CLI
  (`motion.enabled=false`, `samples=0`); its zero counts are not evidence that
  motion was checked.
- Master and captioned contact sheets match their exact extracted frames
  pixel-for-pixel: 14/14 and 12/12 tiles.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 5,049 frames,
36.5 s. Render job: `e7136d65-727a-4b76-9b3a-ad848ac0f5ef`.

HyperFrames check report:
`.hyperframes/artifacts/checks/13a1c817-9363-47e7-a278-e5191dd26a5b.json`,
SHA-256 `fc9d3822105993adbcbff09f9bae6a64a72d7b6439c497b4b409a4f2de5f2aca`.

### Remaining warnings

- 31 non-blocking craft warnings: 20 `dead_stretch`, 6 `line_unread`, and 5
  `text_below_floor`. These concern motion density and small-label exposure,
  not correctness or the final gate.
- Motion analysis is disabled in the HyperFrames 0.9.106 check report
  (`motion.enabled=false`, `samples=0`). The zero motion counts are not
  evidence that motion was checked.
- The decision function is a local rule-based simulation. No real LLM API was
  called, and the episode says so on screen and in the narration.
- The tools are local stubs; `get_weather` is not a live weather service.
- The AST guard is a teaching filter, not a sandbox. Production isolation is a
  separate concern and is labeled as such.
- Cue 22 (the five tool names) and cue 38 (the five guardrails) each wrap to
  five caption lines. They remain inside the 608 px column; cue 22 sits below
  the tools card.
- CJK rendering uses local system fonts resolved by libass from
  `/System/Library/Fonts`. Another machine may produce different metrics
  unless a CJK font file is bundled.
- The burned captions use the shared white-fill, 42 px PingFang style. On the
  white canvas the fill reads as light grey with a dark outline, matching
  11-07 and 11-08.
- The measured true peak is -3.94 dBTP, leaving more headroom than the -1 dBTP
  ceiling. Loudness is -18.63 LUFS, inside the -20 to -14 LUFS target.
- HyperFrames 0.9.106 is the cached toolchain; this task did not upgrade it.
- Contact-sheet image viewers may cache large previews; the stored PNG pixels
  were verified directly against exact extracted frames.
- The render job ID and elapsed time come from CLI output; HyperFrames does not
  persist them in the project artifacts.

## 7. Xiaohongshu packaging

- The 3:4 `xiaohongshu-cover.png` is prepared from the approved frame-zero
  hook. It is a 810x1080 center crop from x=555, scaled to 1080x1440.
- On 2026-12-01 a publication attempt used the title `模型说调工具，谁真的执行？`
  (13 units, under the 20-unit limit), the prepared 555-character body with
  five measured points, tags `#AI #大模型 #FunctionCalling #Agent #深度学习
  #工具调用`, and the platform default first-frame cover. The publish call to
  `https://edith.xiaohongshu.com/web_api/sns/v2/note` was blocked by the
  platform WAF (HTTP 405, `REQUEST_BLOCKED`, `waf_agent_protection_triggered`).
  The block reproduced across the original page state, a draft reopen, a page
  reload, and a fresh full re-upload, and later user-authorized retries the
  same day — the loaded editor, a draft-box reopen, and a fresh upload from a
  second agent browser (ego lite) — were blocked with the same 405, showing
  the block is server-side on the account/session. No evasion was attempted.
- The note was published at 2026-12-01 22:23 and verified in the note-manager
  已发布 list with 16 views, 1 like, and 1 favourite at verification. The
  successful submission came from the open editor session after the blocked
  attempts. Publishing consumed the local draft, so the draft box reads zero.
- The verification records mark `published: true` and carry the publication
  object (time, title, verification surface, and metrics at verification).

## 8. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below is the one used; the conversion prepends exactly
3.2 seconds of silence.

```bash
$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-09/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1109.mp3 \
  --write-subtitles video-productions/handoff/11-09/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1109.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-09_Function_Calling/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-09_Function_Calling --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-09_Function_Calling --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-09_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each cue with a Python
stdlib timestamp shift. Burn captions with an FFmpeg build that includes
libass. The derived audio copy matches the composition's 0.8 gain:

```bash
"$FF" -y -i video-productions/11-09_Function_Calling/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1109.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-09_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1109.wav \
  --subtitles video-productions/handoff/11-09/narration-source.vtt \
  --output video-productions/output/11-09_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-09/narration.ass \
  --offset 3.2 \
  --ffmpeg "$FF" \
  --ffprobe /opt/homebrew/bin/ffprobe
```

`narration-source.vtt` is unshifted and requires `--offset 3.2`.
`narration.vtt` is already shifted and must not receive the offset again.

Generate the review images from the rendered files:

```bash
OUT=video-productions/handoff/11-09
"$FF" -y -ss 0 -i video-productions/output/11-09_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-09_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,2.2,10,30,39,50,76,90,100,119.5,128,145.5,156,165" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-09_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "5,12,25,45,60,76,90,105,120,135,150,165" --verify

for spec in "0 mobile-hook" "2.2 mobile-title" "35 mobile-loop" "76 mobile-validation" "119.5 mobile-parallel" "165 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-09_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the regression tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1109.py -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_contact_sheet.py' -v
```

## 9. Review boundaries and next actions

- Delivery status: source, captioned MP4, automated verification, and handoff
  records exist in the working tree. The episode was published to Xiaohongshu
  at 2026-12-01 22:23 and verified in the note-manager 已发布 list; automated
  publish attempts were blocked by the platform WAF. The episode is not
  committed, pushed, or included in a pull request.
- Full playback review: not done.
- Listening review: not done.
- Complete mobile-crop review: not done; frame-zero, title, loop, validation,
  parallel, and CTA spot checks passed.
- Before publication, decide whether to address the 31 craft warnings, perform
  a complete playback and listening pass, and record a five-part review
  covering content, visual, motion, audio, and privacy.
- Keep any published title within the 20-character limit.
