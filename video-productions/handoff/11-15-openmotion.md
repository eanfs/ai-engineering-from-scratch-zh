# 11-15 Prompt Caching — OpenMotion Handoff

Status: delivered locally on 2026-12-03 as a standalone HyperFrames project with
a review master and a captioned delivery. Review fix round 1 addressed two
Important findings (provider wording and required-value type sizes), the
narration one-byte example, the price-assumption label, and two test gaps.
Round 2 reflowed act3 into two sequential provider panels so every required
value clears the 28 px checker floor; both MP4s and all affected QC images were
rebuilt again. The episode was published to Xiaohongshu on 2026-12-07 21:09 (审核中 at
verification); it is not committed, pushed, or included in a pull request.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-15 |
| Topic | The prefix bill, cache-friendly layout and break-even, the four measured provider blocks, the pitfall list, and verification boundaries |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-15_Prompt_Caching/` |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, 38 lines / 39 measured cues |
| Lesson source | `phases/11-llm-engineering/15-prompt-caching/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/15-prompt-caching/code/main.py` |
| Verification | `video-productions/handoff/11-15-verification.json` |
| Media measurements | `video-productions/handoff/11-15/media-verification.json` |
| Prepared Xiaohongshu title | `同样前缀，为什么每轮全价？` |

The frame-zero hook is `同样的 15,000 token 前缀，为什么每轮都付全价？`. It
stays visible in the title and remains fully visible at act1 local 0 through
the end of the first cue. The title host and title composition both run to
3.3 s, matching act1's start, so there is no white gap at the handoff. Course
identity is secondary. The final prompt is
`你的缓存最常死在哪：时间戳、顺序，还是差一个字节？评论区选一个。`.

The required boundary labels appear verbatim on screen and in narration:

- `记账按公开定价模拟，不是真实账单`
- `命中要求前缀逐字节一致`
- `TTL 内复用不足会亏本`

Billing is a public-price simulation, cache hits require byte-identical
prefixes, and under-reuse inside the TTL is presented as a loss at first
appearance. The near-duplicate example is a true one-byte difference:
`Helpful` versus `helpful` (case only).

## 2. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-15_OpenMotion_v1.mp4` | Review master, 213.600 s, 6,408 frames |
| `video-productions/output/11-15_OpenMotion_subtitled.mp4` | Captioned delivery, 213.600 s, 6,408 frames |
| `video-productions/handoff/11-15/narration.txt` | 38-line Chinese narration script |
| `video-productions/handoff/11-15/narration-source.vtt` | Unshifted source VTT, 39 cues |
| `video-productions/handoff/11-15/narration.vtt` | VTT shifted by the 3.2 s title prefix |
| `video-productions/handoff/11-15/narration.ass` | 39 burned-caption events |
| `video-productions/handoff/11-15/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-15/demo-output.txt` | Full output of the local prompt-caching demo |
| `video-productions/handoff/11-15/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-15/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-15/contact-sheet.png` | 16-frame master contact sheet |
| `video-productions/handoff/11-15/subtitle-contact.png` | 12-frame captioned contact sheet (1920x810) |
| `video-productions/handoff/11-15/mobile-*.png` | 608x1080 hook, layout, break-even, providers, and CTA crops |
| `video-productions/tools/test_openmotion_1115.py` | 22 contract tests |

Rendered media, generated `.hyperframes/` artifacts, and `assets/voice.wav` are
ignored by git. Source compositions, script, timing, QC images, tests, and
verification records are intended for the repository.

### Delivery hashes

- Master SHA-256: `4b510ff07d74ba6d2856a3823de39295a55b6dda80e7cfd3e2fed6fd1fcf3d92`
- Captioned SHA-256: `5121d751f70d00e67149812b0723ff1c77dfab5c7eb9057fe189b932783b9b10`
- Frame-zero cover SHA-256: `0d40478e17bcbe71e5c5d9d8bb9992c27453c2bf0e00ed3c1021ee2da3f09e7a`
- Xiaohongshu cover SHA-256: `1bb436c2d6385f2c9dbf6491f6dd43a0e9f186c07462cdf8759fe63dabaa49aa`
- Master contact sheet SHA-256: `2a90c5394aafa11d8b50e8ecc383bab9dbf5e63c0ab5c1ac772cc00c99e86930`
- Captioned contact sheet SHA-256: `d469cf7f7c10e22c96d06d3dc6d2ddd2050f6a4219713b7f5bf0dd3dc870c8f4`
- Voice WAV SHA-256: `5c82b29480d6daf4953e0078f1466b5df08c1b86333fc913f1e423945dbaf4a7`

The master is 9,015,423 bytes; the captioned delivery is 8,605,566 bytes. The mobile provider crop SHA-256 is `7c7ce984c4d1257a59f4efc76137e5922d58f717a5d68a04f038d019375961ae`.

## 3. Timeline

The title host runs 0-3.3 seconds, matching act1's 3.300-second start so the
hook is continuous. The source WAV contains a 3.2-second silent prefix, and
captions use the 3.2-second offset. Applying that offset again to the audio
would move first speech to approximately 6.4 seconds.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.3 | - | Title | Frame-zero hook, same-prefix flow, course title; hook visible continuously through 3.3 s |
| 3.3-49.678 | 0-46.378 | Act 1 | 15K prefix repeated 20 rounds, $0.90 at $3/M input, $9,000/day, write 1.25x / read 0.1x, prefix-only invariant |
| 49.678-102.830 | 0-53.152 | Act 2 | Cache-friendly layout, byte-identical hits, Helpful/helpful one-byte miss, timestamp/tool-order pitfalls, 0.675x and 0.205x break-even, 2x 1-hour write |
| 102.830-165.678 | 0-62.848 | Act 3 | 500-request scenario and the four measured provider blocks with costs, savings, and per-1K figures |
| 165.678-213.591 | 0-47.913 | Act 4 | Pitfall list, token floor, CI assertion, >80% read share, semantic-cache distinction, CTA |

The authored duration is 213.591 seconds; the rendered duration is 213.600
seconds (0.009 s drift, within the 0.08 s tolerance). Both files decode to
6,408 frames. The voice WAV is 213.608 seconds. First speech is measured at
3.370125 seconds. The first caption starts at 3.300 seconds and the last
caption ends at 213.591 seconds.

The TTS writer split the final CTA sentence into two cues because it contains
an internal question mark, so 38 narration lines produce 39 cues: 1-10,
11-20, 21-30, and 31-39.

## 4. Source facts and factual boundary

The demo was executed with Python 3.14. No provider SDK, network call, or
external LLM API is involved. The demo is a local stdlib accounting simulation
against published input-token prices; its costs are not real bills.

Measured and asserted values used on screen:

- Scenario: 500 requests, 3 rotating prefixes of 15,000 tokens, 4 seconds apart.
- Anthropic 5-minute: 21 writes / 479 reads / 0 misses, $19.6838 vs
  $115.5000, 83.0% saved, $39.3675 per 1K requests.
- Anthropic 1-hour: 3 writes / 497 reads / 0 misses, $15.5325, 86.6% saved,
  $31.0650 per 1K requests.
- OpenAI GPT-5: 3 writes / 497 reads / 0 misses, $19.8625 vs $38.5000, 48.4%
  saved, $39.7250 per 1K requests.
- Gemini 3 Pro: 3 writes / 497 reads / 0 misses, $2.6359 + $0.0006 storage vs
  $9.6250, 72.6% saved, $5.2730 per 1K requests.
- Break-even: one write + one read averages 0.675x; one write + ten reads
  averages 0.205x; the 1-hour TTL costs 2x on write and needs two reads to
  break even.
- One-byte example: `Helpful` versus `helpful` differs only in case and still
  misses completely.

The full public prices are simulated locally. A cache hit requires every prefix
token to be byte-identical; a single differing byte after the breakpoint misses
completely. Under-reuse inside the TTL is a loss: the 5-minute write premium
needs reuse to repay, and the 1-hour TTL needs two reads to break even.

## 5. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio
  clip with composition ID `main`.
- Every composition registers one paused GSAP timeline under its composition ID.
  Visual reveals follow measured cue starts.
- Primary content stays inside `x=656..1264`; captions use 656 px horizontal
  margins for a 608 px safe width and a 60 px bottom margin.
- The `.kicker` labels at `left:100px` sit outside the primary 656..1264 column.
  This is an inherited secondary section label, not primary teaching content.
  It is documented rather than moved, matching the established series layout.
- The act3 kicker reads `03 · 三家 provider · 四组账本`: three providers
  (Anthropic, OpenAI, Gemini) and four accounting blocks (Anthropic 5-minute
  and 1-hour are the same provider).
- Act3 splits the four accounting blocks into two sequential panels. Panel A
  shows Anthropic 5-minute and 1-hour; panel B replaces it at local 34.033 s
  with OpenAI GPT-5 and Gemini 3 Pro. The scenario and source note stay
  visible across both panels.
- Required provider names, write/read/miss counts, savings, comparison prices,
  and per-1K costs are 28-32 px; scenario facts are 28-30 px; required
  boundary labels are 28 px. The 608 px provider mobile crop remains legible.
- The title host and title composition both run to 3.3 s, matching act1's start.
  The hook is 46 px and stays visible continuously across the handoff. RGB
  luminance checks found 15,694 dark pixels in the hook region at 3.15, 3.25,
  3.3, 3.5, and 3.85 s.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`; the timeline hash remains the
  unmodified TTS-derived WAV.
- The CTA and its `评论区选一个。` line reveal together at act4 local 41.543 s
  so the closing line holds for more than the 2-second read floor.
- The subtitle contact sheet is the series shape of 12 frames at 1920x810; the
  mobile break-even crop is captured at 99 s, after the 1-hour row and the
  under-reuse boundary are fully revealed.
- Five `text_below_floor` craft warnings remain. They cover auxiliary
  annotations across title/act1/act2/act4 plus the act3 kicker at 24 px: the
  title node caption (17 px), the prefix-grid token (16 px), the layout step
  number (18 px), the pitfall sub-caption (19 px), and the inherited kicker.
  No required provider value, scenario fact, or boundary label is in that
  group.
- White caption fill with a dark outline is unchanged. Caption contrast remains
  deferred as an established series-wide style decision.

## 6. Verification

Fresh verification on 2026-12-03 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 213.600 seconds and 6,408 decoded video frames for both MP4 files.
- No embedded subtitle stream; 39 burned caption events.
- Full decode and start/middle/end seeks (0, 105, 211 s) pass for both files
  with zero stderr.
- Master/captioned audio correlation: 0.9999962755663752.
- Master/source-WAV correlation: 0.9999941744454518.
- Captioned/source-WAV correlation: 0.9999937811687869.
- First speech: 3.370125 seconds in both files.
- Master and captioned: -18.6 LUFS, -2.6 dBTP, 2.4 LU LRA.
- Episode contract tests: 22/22 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- HyperFrames check: `ok=true`, `browserSkipped=false`, zero lint, runtime,
  layout, and contrast errors, 72/72 contrast checks, and 40 non-blocking craft
  warnings. Motion analysis is disabled (`samples=0`); zero motion findings are
  not evidence that motion was checked.
- Contact sheets match exact extracted frames pixel-for-pixel: 16/16 and 12/12.
- Cover matches frame zero byte-for-byte; the Xiaohongshu cover matches the
  documented crop byte-for-byte.
- Hook visibility is continuous: 15,694 dark pixels at 3.15, 3.25, 3.3, 3.5,
  and 3.85 s, with no white frame at the title-to-act1 handoff.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 6,408 frames,
35.1 s. Render job: `73fd74c5-b12c-42c3-952d-14d430ed51f8`.

HyperFrames report:
`video-productions/11-15_Prompt_Caching/.hyperframes/artifacts/checks/4363e64a-8421-4691-a1f2-de4efb1b958c.json`,
SHA-256 `2026c43d0cd1e621bb234973a24b851817c4d436c5841d37b7154f71d928dc8e`.

### Remaining warnings

- 40 non-blocking craft warnings: 35 `dead_stretch` and 5 `text_below_floor`.
  The five text-floor findings are auxiliary annotations across
  title/act1/act2/act4 plus the act3 kicker at 24 px: title node caption,
  prefix-grid token, layout step number, pitfall sub-caption, and the
  inherited kicker. Required provider values are 28-32 px, scenario facts
  28-30 px, and boundary labels 28 px, so none of them is in this group.
- Motion analysis is disabled in HyperFrames 0.9.106; zero motion counts are
  not evidence that motion was checked.
- Full playback, listening, and complete mobile-crop human review remain open.
- CJK caption rendering uses local system fonts resolved by libass. Another
  machine may produce different metrics unless a CJK font is bundled.
- White caption fill with a dark outline reads light grey on the white canvas.
  Caption contrast is unchanged and remains deferred as the established
  series-wide style decision.
- The `.kicker` at `left:100px` is outside the primary column by design; it is
  an inherited secondary label and was not moved.

## 7. Xiaohongshu packaging

- Prepared title: `同样前缀，为什么每轮全价？` (under the 20-unit limit).
- Prepared body: the 15K prefix repeated every turn, the $9,000/day bill, the
  write-1.25x / read-0.1x mechanism, the cache-friendly layout, the Helpful vs
  helpful one-byte miss, the 0.675x and 0.205x break-even factors, the four
  measured provider blocks, and the timestamp/tool-order/token-floor pitfalls.
- Tags: `#AI #大模型 #LLM工程 #深度学习 #成本优化 #缓存`.
- Cover: 1080x1440 crop from the frame-zero hook; the platform default
  first-frame cover can also be used.
- No publication was attempted. All publication flags remain false.

## 8. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below synthesizes the narration once; conversion
prepends exactly 3.2 seconds of silence.

```bash
$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-15/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1115.mp3 \
  --write-subtitles video-productions/handoff/11-15/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1115.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-15_Prompt_Caching/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-15_Prompt_Caching --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-15_Prompt_Caching --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-15_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each source cue with a
Python stdlib timestamp shift. Burn captions with the libass FFmpeg build:

```bash
"$FF" -y -i video-productions/11-15_Prompt_Caching/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1115.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-15_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1115.wav \
  --subtitles video-productions/handoff/11-15/narration-source.vtt \
  --output video-productions/output/11-15_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-15/narration.ass \
  --offset 3.2 --ffmpeg "$FF" --ffprobe /opt/homebrew/bin/ffprobe
```

`narration-source.vtt` is unshifted and requires `--offset 3.2`.
`narration.vtt` is already shifted and must not receive the offset again.

Generate review images:

```bash
OUT=video-productions/handoff/11-15
"$FF" -y -ss 0 -i video-productions/output/11-15_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-15_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,3.3,22,42,50,70,97,118,135,160,175,190,200,208,211,212" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-15_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "3.3,22,50,70,97,118,135,160,175,190,208,212" --verify

for spec in "3.3 mobile-hook" "55 mobile-layout" "99 mobile-breakeven" "160 mobile-providers" "210 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-15_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1115.py -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_contact_sheet.py' -v
git diff --check
```

## 9. Review boundaries and next actions

- Delivery status: source, captioned MP4, automated verification, and handoff
  records exist in the working tree. The episode was published to Xiaohongshu on 2026-12-07 21:09 (审核中 at
verification); it is not committed, pushed, or included in a pull request.
- Full playback review: not done.
- Listening review: not done.
- Complete mobile-crop review: not done. Automated inspection of representative
  frames and crops found no clipping or overlap, but this is not human review.
- Before publication, decide whether to address the 40 craft warnings, perform
  complete playback and listening passes, and record content, visual, motion,
  audio, and privacy review.
- Keep the prepared title within the 20-unit limit.

## 10. Review fix round 1

Review found 2 Important and 5 Minor issues. Both Important issues, the
narration factual example, the price label, and the two test gaps were fixed;
the inherited `.kicker` and caption contrast were left unchanged.

- Important: act3's kicker now reads `03 · 三家 provider · 四组账本`, matching
  the three providers and four accounting blocks and the narration's
  `三家 provider` line.
- Important: round 1 raised required provider values to 24 px (write/read/miss
  counts, comparison prices, savings, per-1K costs) and scenario facts to
  22 px; the provider table still fit the 608 px column, the mobile crop was
  legible, and the round-1 report had 84/84 contrast. Round 2 later moved
  these values to 28-32 px; the current report has 72/72 contrast.
- Factual: narration line 15 now uses a true one-byte example,
  `Helpful` versus `helpful` (case only), and the act2 screen note matches.
  A new single-pass Edge TTS synthesis regenerated the WAV, VTT, ASS, timeline,
  both MP4s, and all affected QC images.
- Minor: the `$0.90` stat now carries `按 $3/M 输入价`, distinguishing it from
  the demo's $15/M Opus pricing.
- Minor: tests now assert `automated_checks_are_human_review` is false in both
  flag loops and check ASS event times against the shifted VTT within 0.011 s;
  a new assertion locks the 28 px required-value floor and the corrected
  one-byte example.
- Minor: the `.kicker` at `left:100px` remains documented as an inherited
  secondary label.
- Minor: white caption fill contrast remains deferred as the series-wide style
  decision.

Both MP4s were re-rendered and re-captioned, and the cover, Xiaohongshu cover,
both contact sheets, and all five mobile crops were regenerated. Round 2 later
superseded the act3 layout and the MP4/QC hashes; the numbers above reflect the
final round-2 delivery.

## 11. Review fix round 2

Review round 2 kept only Important 2 open: the required provider values and
scenario facts were 22-24 px, while HyperFrames' type floor is 28 px, so the
round-1 check report still listed them under `text_below_floor` even though the
handoff claimed otherwise. Option A was taken: reflow rather than relabel.

- Act3 now has two sequential provider panels inside the same 608 px board.
  Panel A holds Anthropic 5-minute and 1-hour; panel B replaces it at local
  34.033 s with OpenAI GPT-5 and Gemini 3 Pro. The scenario and source note
  remain visible across both panels.
- Required provider names, write/read/miss counts, savings, comparison prices,
  and per-1K costs are 28-32 px. Scenario facts are 28-30 px. Required boundary
  labels remain 28 px. Every required value now clears the 28 px floor.
- The refreshed check report
  `4363e64a-8421-4691-a1f2-de4efb1b958c.json` has `ok=true`, zero lint,
  runtime, and layout errors, and 72/72 contrast checks. Its act3
  `text_below_floor` group contains only the inherited 24 px kicker; no
  required provider value or scenario fact remains there.
- Both MP4s were re-rendered and re-captioned. Master:
  `4b510ff07d74ba6d2856a3823de39295a55b6dda80e7cfd3e2fed6fd1fcf3d92`
  (9,015,423 bytes). Captioned:
  `5121d751f70d00e67149812b0723ff1c77dfab5c7eb9057fe189b932783b9b10`
  (8,605,566 bytes).
- Contact sheets, the mobile-providers crop, and `media-verification.json`
  were regenerated. Cover and Xiaohongshu hashes are unchanged because frame
  zero is untouched.
- Round-2 render: job `73fd74c5-b12c-42c3-952d-14d430ed51f8`, 35.1 s, 6,408
  frames. Audio, timing, captions, and hook measurements are unchanged.
- Tests were updated to require 28 px or larger for all required act3 values
  and to assert the two-panel structure; the episode suite passes 22/22.
