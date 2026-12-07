# 11-11 Caching, Rate Limiting, and Cost Optimization — OpenMotion Handoff

Status: delivered locally on 2026-12-02 as a standalone HyperFrames project with
a review master and a captioned delivery. It was published to Xiaohongshu on 2026-12-04 23:04 (已发布 at verification); it is not committed, pushed, or included in a pull request. Full playback, listening review, and
complete mobile-crop review remain open.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-11 |
| Topic | Caching and cost: the monthly bill, caching layers, rate limiting and routing, and the measured optimization stack |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-11_CachingCost/` |
| OpenMotion project ID | Not registered; this episode is a local standalone HyperFrames project |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, synthesized once |
| Lesson source | `phases/11-llm-engineering/11-caching-cost/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/11-caching-cost/code/caching_cost.py` |
| Verification | `video-productions/handoff/11-11-verification.json` |
| Media measurements | `video-productions/handoff/11-11/media-verification.json` |

The episode uses the frame-zero question hook `月账单 $22,500，钱到底烧在哪一步？`,
the supporting line `40–60% 的查询是近重复，却在付全价`, the title-card flow
`输入 $250/天 + 输出 $500/天 = $22,500`, a dedicated 3:4 Xiaohongshu cover, a
608 px mobile-safe center column, and a final comment prompt that asks viewers
to choose between caching, routing, and rate limiting.

The existing committed `video-productions/11-11_CachingCost/lesson.json` is the
earlier handdrawn job record and was left untouched.

## 2. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-11_OpenMotion_v1.mp4` | Review master, 191.700 s |
| `video-productions/output/11-11_OpenMotion_subtitled.mp4` | Captioned delivery, 191.700 s |
| `video-productions/handoff/11-11/narration.txt` | 40-line Chinese narration script |
| `video-productions/handoff/11-11/narration-source.vtt` | Unshifted source VTT, 41 measured cues |
| `video-productions/handoff/11-11/narration.vtt` | VTT shifted by the 3.2 s title prefix, 41 cues |
| `video-productions/handoff/11-11/narration.ass` | 41 burned-caption events |
| `video-productions/handoff/11-11/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-11/demo-output.txt` | Full output of the local caching and cost demo (87 lines) |
| `video-productions/handoff/11-11/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-11/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-11/contact-sheet.png` | 14-frame master contact sheet |
| `video-productions/handoff/11-11/subtitle-contact.png` | 12-frame captioned contact sheet |
| `video-productions/handoff/11-11/mobile-*.png` | 608x1080 center-crop checks for hook, bill, cache, routing, and CTA |
| `video-productions/tools/test_openmotion_1111.py` | 26 contract tests |

Rendered media, generated `.hyperframes/` artifacts, `.thumbnails/`,
`.waveform-cache/`, and `assets/voice.wav` are ignored by git. Source
compositions, the script, timing, QC images, tests, and verification records
are intended for the repository.

### Delivery hashes

- Master SHA-256: `82513fb5a22377d193b9475530898111a414b2f9d42767e9bc480f98d9e674d6`
- Captioned SHA-256: `5d8eb8dd3702c477269433b5e2aa9d3d5549fc60714e6c6e1a9ed5c341c88505`
- Frame-zero cover SHA-256: `d97ef2cb218c74f74ed5e5276f9309c38613c37080388c804bd529c1592b9c18`
- Xiaohongshu cover SHA-256: `d1a83a83d51a0832460a0f7e6940731cb6db64db59dbd3ade28fcad620324ede`
- Master contact sheet SHA-256: `011994d25e09e36133496e9321e3ba79d7751e38de3ba929fb1510108ad04f45`
- Captioned contact sheet SHA-256: `b141ab32fe0fe05848dc9d25bbb4b4cd0ade1701608132ba90082fab64dadd6d`
- Hook mobile crop SHA-256: `304acfe2b409757d644c88e175acc67eadbaa1169b71bfe03aa474d20bab2778`
- Bill mobile crop SHA-256: `5b1af8e52c993996a7809dbeb20a3760b04c31c6cdeb3ba7feaf03b554c424af`
- Cache mobile crop SHA-256: `f3db290436fb398430919ba1272d27e204c2382d8d5596a95d23778a1a687d5b`
- Routing mobile crop SHA-256: `dcb17b1f1ea1cea96039bee66227159ebdbb70981c62c91bc60d3678e484c971`
- CTA mobile crop SHA-256: `dc8996c7a005615f0bf2b26ab7a329ca96ac2ebd4298031ba5de923761740c45`
- Voice WAV SHA-256: `f23a154c0cd9792bf8ddfb4b6b454b994b9f89c6950330fd8f04c133678829dd`

The master is 7,591,724 bytes; the captioned delivery is 7,275,854 bytes.

## 3. Timeline

The 3.2-second title prefix is silent. The source WAV already contains that
silence, so the root audio clip starts at zero. Applying another 3.2-second
audio delay would move first speech to approximately 6.4 seconds. Act starts
are computed as 3.2 plus the start of each act's first measured cue, not
guessed.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.2 | - | Title | Frame-zero question hook, input/output/monthly bill flow, course title |
| 3.3-47.406 | 0-44.106 | Act 1 | Bill scale, token prices, daily and monthly cost, 40–60% near-duplicates, repeated system prompt, cost anatomy, local-simulation label |
| 47.406-95.036 | 0-47.630 | Act 2 | Anthropic and OpenAI provider caching, exact-cache MISS/HIT/temp=0.7, semantic-cache misses and character-similarity label |
| 95.036-140.786 | 0-45.750 | Act 3 | Token bucket and blocked requests 11-12, usage, routing table with 100k-request costs, budget alerts |
| 140.786-191.667 | 0-50.881 | Act 4 | Seven-layer stack, measured before/after pipeline, two boundary labels, 100-call breakdown, CTA, next episode |

The authored duration is 191.667 seconds; the rendered duration is 191.700
seconds (0.033 s drift, within the 0.08 s tolerance) and both files decode to
5,751 frames. The first speech is measured at 3.369 seconds; the first caption
starts at 3.300 seconds and the last caption ends at 191.667 seconds.

The TTS writer split the final CTA sentence into two cues because it contains
an internal question mark, so 40 narration lines produce 41 cues: 1-10, 11-20,
21-30, and 31-41.

## 4. Factual boundary

The demo was executed with the Python 3.14 standard library. Its full output is
saved in `demo-output.txt` (87 lines). No provider SDK, network call, embedding
model, or model weights are involved; simulated model responses are string
templates.

Measured values used on screen:

- 100k-request cost: `gpt-4o $750.00`, `gpt-4o-mini $45.00`,
  `claude-sonnet-4 $1050.00`, `claude-haiku-3.5 $280.00`.
- Anthropic cache: `$0.013500 -> $0.009450`, saving `$0.004050` (`30.0%`).
- Exact cache: MISS, HIT, then `temp=0.7` MISS; hit rate `0.3333`.
- Semantic cache stand-in: 6 misses, `hit_rate 0.0`, `cache_size 3`.
- Rate limiting: requests 1-5 OK; requests 11-12 `BLOCKED (rate_limit)`;
  `tokens_remaining 40000`, `capacity 50000`, `utilization 0.2`.
- Routing: four of five demo queries classified simple -> `gpt-4o-mini`; the
  binary-search coding query -> `gpt-4o` (complex).
- Pipeline: `$0.029060 -> $0.009516`, `67.3%` savings, latency
  `520.8 ms -> 520.8 ms`, cache hit rate `0%`.
- Budget alerts: `WARNING 70%`, `THROTTLE 85%`, `STOP 95%` on the demo's tiny
  `$0.01` budget.
- Cost breakdown: 100 calls, total `$1.702000`; `claude-opus-4` accounts for
  `$1.200000`.

Boundary labels required by the spec appear verbatim on screen:

- `定价与流量是本地模拟，不是真实账单`
- `语义缓存需要真实 embedding，演示用字符相似度`
- `67.3% 节省来自本地 20 次请求模拟`
- `延迟没有下降，优化的是成本`

The narration also states all four boundaries verbatim. `simulate_llm_call`
returns a local string template; the semantic cache is a character-similarity
stand-in for an embedding model; the 67.3% figure covers 20 local requests (10
before and 10 after); and average latency is unchanged because the demo
optimizes cost, not speed. The routing classifier matches keywords as
substrings, which is why "this" and "monoliths" match `hi` and `no`; the screen
shows the printed demo results, not a semantic classification claim.

## 5. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio
  clip.
- Every composition registers one paused GSAP timeline under its composition
  ID. Every visual beat is scheduled at the measured cue start in its act.
- The frame-zero hook is 46 px with `word-break: keep-all`; it wraps after the
  comma. The HyperFrames bbox is x=757.13, width=405.73, right=1162.86.
- The title-card course title uses an explicit line break between `缓存与成本 ·`
  and `优化技术栈`. Its bbox is x=831.86, width=256.27, right=1088.13, inside
  the 608 px column.
- The cover note bbox is x=717.92, width=484.16, right=1202.08.
- Act 1 reveals the bill card at 0.200 and its rows at 3.791, 8.410, 11.954,
  17.541, and 21.378; it then shows the waste card at 25.084, the system-prompt
  row at 30.628, the anatomy at 35.454, and the boundary label at 40.530.
- Act 2 shows the provider card at 0.200, Anthropic at 3.391, OpenAI at 9.500,
  the exact card and its MISS row at 14.380, HIT at 19.913, temp=0.7 at 23.315,
  the 0.3333 rate at 27.989, the semantic card at 31.337, its rows at 36.054
  and 36.320, and the boundary label at 43.304.
- Act 3 shows the rate card at 0.200, config at 4.044, request chips at 7.935,
  the blocked note at 10.957, usage at 15.946, routing at 18.794, the simple
  and coding rows at 23.066 and 29.359, the 100k-cost table at 29.680, the
  alert card at 34.370, and the 85%/95% rows at 40.816 and 41.100.
- Act 4 shows the seven-layer stack at 0.200, the pipeline at 7.881 with before
  at 7.881, after at 12.892, savings and first boundary at 17.859, latency at
  21.935, the second boundary at 26.424, the hit rate at 29.196, the breakdown
  card at 34.457, the closing line at 40.261, the CTA at 44.772, and the
  comment prompt plus next-episode line at 49.294.
- The CTA renders as three lines: two black main lines plus the blue comment
  prompt on its own line.
- Primary content stays inside `x=656..1264`; captions use 656 px horizontal
  margins for a 608 px safe width and a 60 px bottom margin.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`, so the captioned delivery
  matches the master audio level. The timeline SHA remains the unmodified
  TTS-derived WAV.
- `test_openmotion_1111.py` contains 26 contract tests. The first RED run
  produced three errors, all for the not-yet-rendered media and missing
  verification records; every structural and content test passed on the first
  run. The suite passes 26/26 after rendering.

## 6. Verification

Fresh verification on 2026-12-02 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 191.700 seconds and 5,751 decoded video frames for both MP4 files.
- No embedded subtitle stream; 41 burned caption events.
- Full decode and start/middle/end seeks (0, 95.85, 189 s) pass for both files
  with zero stderr.
- Master/captioned audio correlation: 0.9999937145469646.
- Master/source-WAV correlation: 0.9999910201782753.
- Captioned/source-WAV correlation: 0.9999890143517216.
- First speech: 3.369 seconds in both files.
- Master and captioned: -18.5 LUFS, -3.1 dBTP, 2.2 LU LRA.
- Episode contract tests: 26/26 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- Authored whitespace/final-newline scan: pass for 17 text files.
- HyperFrames check report: `ok=true`, `browserSkipped=false`, zero lint,
  runtime, layout, and contrast errors, 37/37 contrast checks, and 40
  non-blocking craft warnings. Motion analysis is disabled in this CLI
  (`motion.enabled=false`, `samples=0`); its zero counts are not evidence that
  motion was checked.
- Master and captioned contact sheets match their exact extracted frames
  pixel-for-pixel: 14/14 and 12/12 tiles.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 5,751 frames,
35.7 s. Render job: `79b9890d-72aa-4bae-8598-45b8d7d8e6e5`.

HyperFrames check report:
`.hyperframes/artifacts/checks/9ff20a51-688e-4b87-a0b5-a7758048ccf5.json`,
SHA-256 `3860bd0cf452c6423c0f0795b13cdf983f34c029b7286945329a9156c5bf1f2d`.

### Remaining warnings

- 40 non-blocking craft warnings: 28 `dead_stretch`, 7 `line_unread`, and 5
  `text_below_floor`. These concern motion density and small-label exposure,
  not correctness or the final gate.
- Motion analysis is disabled in the HyperFrames 0.9.106 check report
  (`motion.enabled=false`, `samples=0`). The zero motion counts are not
  evidence that motion was checked.
- Pricing and traffic are a local simulation, not a real bill. The $22,500
  monthly figure is the lesson's arithmetic; provider prices must be checked
  against current pricing pages.
- The semantic cache uses character similarity instead of a real embedding
  model; the six misses and hit_rate 0.0 are caused by that stand-in.
- The 67.3% saving comes from a 20-request local simulation, not production
  traffic.
- Average latency stays at 520.8 ms before and after; the demo optimizes cost,
  not speed.
- The longest caption is cue 31 (the seven optimization layers) at five lines;
  cues 4, 18, 19, and 27 wrap to four lines, 21 cues wrap to three lines, and
  cue 40 (the CTA) is two lines. All stay inside the 608 px column and above
  the 60 px bottom margin.
- CJK rendering uses local system fonts resolved by libass from
  `/System/Library/Fonts`. Another machine may produce different metrics
  unless a CJK font file is bundled.
- The burned captions use the shared white-fill, 42 px PingFang style; on the
  white canvas the fill reads as light grey with a dark outline, matching
  11-07 through 11-10.
- The measured true peak is -3.1 dBTP, leaving more headroom than the -1 dBTP
  ceiling. Loudness is -18.5 LUFS, inside the -20 to -14 LUFS target.
- HyperFrames 0.9.106 is the cached toolchain; this task did not upgrade it
  (0.10.7 is available).
- Contact-sheet image viewers may cache large previews; the stored PNG pixels
  were verified directly against exact extracted frames.
- The render job ID and elapsed time come from CLI output; HyperFrames does not
  persist them in the project artifacts.

## 7. Xiaohongshu packaging

- The 3:4 `xiaohongshu-cover.png` is prepared from the frame-zero hook. It is
  an 810x1080 center crop from x=555, scaled to 1080x1440.
- Prepared title: `同样的查询，为什么付两次全价？` (about 15 units, under the
  20-unit limit).
- Prepared body: the $22,500 monthly bill, the 40–60% near-duplicate sharing,
  provider/exact/semantic caching, requests 11-12 blocked by the token bucket,
  the routing split, the pipeline drop from $0.029060 to $0.009516 (67.3%) with
  unchanged 520.8 ms latency, and the three budget alerts.
- Tags: `#AI #大模型 #LLM工程 #深度学习 #成本优化 #缓存`.
- Cover: the platform default first-frame cover from the captioned MP4.
- The episode was published on 2026-12-04 23:04 as
  `同样的查询，为什么付两次全价？` and is in the note-manager 已发布 list
  (36 views, 1 like at the 2026-12-07 re-check). The verification record now
  carries `publication.status: published`.
- No WAF block occurred; the publish went through the creator web UI with the
  title and body verified before 发布 was clicked.

## 8. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below is the one used; the conversion prepends exactly
3.2 seconds of silence.

```bash
$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-11/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1111.mp3 \
  --write-subtitles video-productions/handoff/11-11/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1111.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-11_CachingCost/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-11_CachingCost --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-11_CachingCost --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-11_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each cue with a Python
stdlib timestamp shift. Burn captions with an FFmpeg build that includes
libass. The derived audio copy matches the composition's 0.8 gain:

```bash
"$FF" -y -i video-productions/11-11_CachingCost/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1111.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-11_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1111.wav \
  --subtitles video-productions/handoff/11-11/narration-source.vtt \
  --output video-productions/output/11-11_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-11/narration.ass \
  --offset 3.2 \
  --ffmpeg "$FF" \
  --ffprobe /opt/homebrew/bin/ffprobe
```

`narration-source.vtt` is unshifted and requires `--offset 3.2`.
`narration.vtt` is already shifted and must not receive the offset again.

Generate the review images from the rendered files:

```bash
OUT=video-productions/handoff/11-11
"$FF" -y -ss 0 -i video-productions/output/11-11_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-11_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,2.2,13,25.5,45,60,76,91,112,128,145,172,177,190.5" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-11_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "5,12,28,45,60,76,92,112,128,145,172,190" --verify

for spec in "0 mobile-hook" "25.5 mobile-bill" "76 mobile-cache" "128 mobile-routing" "190.5 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-11_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the regression tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1111.py -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_contact_sheet.py' -v
```

## 9. Review boundaries and next actions

- Delivery status: source, captioned MP4, automated verification, and handoff
  records exist in the working tree. The episode is delivered, but not
  published, committed, pushed, or included in a pull request. Publication is a
  separate request; the prepared package awaits a manual upload and publish.
- Full playback review: not done.
- Listening review: not done.
- Complete mobile-crop review: not done. Automated inspection of the hook,
  bill, cache, routing, and CTA crops found no clipping or overlap, but this is
  not a human review.
- Before publication, decide whether to address the 40 craft warnings, perform
  a complete playback and listening pass, and record a five-part review
  covering content, visual, motion, audio, and privacy.
- Keep any published title within the 20-character limit.
