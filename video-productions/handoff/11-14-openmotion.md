# 11-14 Model Context Protocol — OpenMotion Handoff

Status: delivered locally on 2026-12-03 as a standalone HyperFrames project with
a review master and a captioned delivery. Review fix round 1 addressed two
Important findings (full namespaced `_meta` keys and the title/act1 hook gap),
one wording fix, and documented the inherited layout items; both MP4s and all
affected QC images were rebuilt. It was published to Xiaohongshu on 2026-12-04 23:21 (已发布 at verification); it is not committed, pushed, or included in a pull request.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-14 |
| Topic | The integration matrix and three primitives, stateless `_meta`, the measured discovery/call/resource/prompt demo, transport headers, and trust boundaries |
| Project type | Standalone HyperFrames project using the established OpenMotion title + four-act language |
| Source project | `video-productions/11-14_MCP/` |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%`, 38 lines / 39 measured cues |
| Lesson source | `phases/11-llm-engineering/14-model-context-protocol/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/14-model-context-protocol/code/main.py` |
| Verification | `video-productions/handoff/11-14-verification.json` |
| Media measurements | `video-productions/handoff/11-14/media-verification.json` |
| Prepared Xiaohongshu title | `接十个工具，还要写十套胶水？` |

The frame-zero hook is `接一个工具写一遍胶水，接十个呢？`. It stays visible in
the title and remains fully visible at act1 local 0 through the end of the first
cue. Course identity is secondary. The final prompt is
`你接工具最痛的是哪步：发现、调用，还是授权？评论区选一个。`.

The required boundary labels appear verbatim on screen and in narration:

- `demo-server 是本地 stdlib 实现`
- `serverInfo 是自报身份，不能用于安全决策`
- `MCP 标准化通信，不决定模型调哪个工具`

`demo-server` is a local stdlib implementation, `serverInfo` is self-reported
identity, and MCP standardizes communication without choosing which tool the
model calls.

## 2. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-14_OpenMotion_v1.mp4` | Review master, 215.133 s, 6,454 frames |
| `video-productions/output/11-14_OpenMotion_subtitled.mp4` | Captioned delivery, 215.133 s, 6,454 frames |
| `video-productions/handoff/11-14/narration.txt` | 38-line Chinese narration script |
| `video-productions/handoff/11-14/narration-source.vtt` | Unshifted source VTT, 39 cues |
| `video-productions/handoff/11-14/narration.vtt` | VTT shifted by the 3.2 s title prefix |
| `video-productions/handoff/11-14/narration.ass` | 39 burned-caption events |
| `video-productions/handoff/11-14/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-14/demo-output.txt` | Full output of the local MCP demo |
| `video-productions/handoff/11-14/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-14/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-14/contact-sheet.png` | 16-frame master contact sheet |
| `video-productions/handoff/11-14/subtitle-contact.png` | 12-frame captioned contact sheet (1920x810) |
| `video-productions/handoff/11-14/mobile-*.png` | 608x1080 hook, primitives, stateless, demo, and CTA crops |
| `video-productions/tools/test_openmotion_1114.py` | 21 contract tests |

Rendered media, generated `.hyperframes/` artifacts, and `assets/voice.wav` are
ignored by git. Source compositions, script, timing, QC images, tests, and
verification records are intended for the repository.

### Delivery hashes

- Master SHA-256: `9b9f8061cbd526121ad14679e36a86264c8cc20835097166a05f38c111c5cb79`
- Captioned SHA-256: `1e1a6f7fcf81115ae8fde304d7312c18476036e98bc7fcd4bebb64892cc66f0b`
- Frame-zero cover SHA-256: `05e6c54d93a3dd819355b670f4e8e57daf02f2860f38c364771782f469c3c420`
- Xiaohongshu cover SHA-256: `e9004aaac33b57b45328af4e92637dfc42c9661f35c18f8ddef6a8f2f9bee0a2`
- Master contact sheet SHA-256: `d9e1b17bff69c4850907dfd426e3669c43568b3302dc6a2bd4505bf50cd799eb`
- Captioned contact sheet SHA-256: `4531edf4f45f1c1513b0c3cb9f8cd878f38962686ad3b67df89a990f2f9f90d1`
- Voice WAV SHA-256: `691c547e1694508fdcca87d37d3bcedb04e31f5961c5dfbe1eb3e88111d8ce37`

The master is 8,790,857 bytes; the captioned delivery is 8,622,258 bytes.

## 3. Timeline

The title host now runs 0-3.3 seconds, matching act1's 3.300-second start so the
hook is continuous. The source WAV still contains a 3.2-second silent prefix,
and captions keep the 3.2-second offset. Applying that 3.2-second offset again
to the audio would move first speech to approximately 6.4 seconds.

| Global | Local | Section | Main content |
|---|---|---|---|
| 0-3.3 | - | Title | Frame-zero hook, one-tool-one-adapter flow, course title; hook visible continuously through 3.3 s |
| 3.3-58.710 | 0-55.410 | Act 1 | Integration matrix, N × M glue, host/client/server/transport roles, three primitives, local-demo label |
| 58.710-102.819 | 0-44.109 | Act 2 | Stateless `params._meta`, protocol version, client capabilities, `-32602` Invalid Params, `-32022` UnsupportedProtocolVersionError |
| 102.819-166.743 | 0-63.924 | Act 3 | Measured discovery, `ttlMs`/`cacheScope`, `add` and `delete_user [destructive]`, `add(40, 2) -> {"sum": 42}`, `config://app`, `code_review` prompt, in-memory transport caveat |
| 166.743-215.123 | 0-48.380 | Act 4 | Streamable HTTP headers, `-32020` HeaderMismatch, authorization/Origin/output trust boundaries, self-reported identity, CTA |

The authored duration is 215.123 seconds; the rendered duration is 215.133
seconds (0.010 s drift, within the 0.08 s tolerance). Both files decode to
6,454 frames. The voice WAV is 215.144 seconds. First speech is measured at
3.358437 seconds. The first caption starts at 3.300 seconds and the last caption
ends at 215.123 seconds.

The TTS writer split the final CTA sentence into two cues because it contains an
internal question mark, so 38 narration lines produce 39 cues: 1-11, 12-19,
20-30, and 31-39.

## 4. Source facts and factual boundary

The demo was executed with Python 3.14. No provider SDK, network call, or
external LLM API is involved. The demo is a local stdlib implementation using an
in-memory transport.

Measured and asserted values used on screen:

- Discovery: `demo-server`, protocol `2026-07-28`.
- Tools: `add` and `delete_user [destructive]`.
- Call: `add(40, 2) -> {"sum": 42}`.
- Resource: `config://app -> {"env": "prod", "region": "us-east-1"}`.
- Prompt: `code_review` renders the senior Python reviewer template
  (`You are a senior Python reviewer. Review for correctness and style:`).
- Error codes: `-32602` Invalid Params, `-32022`
  UnsupportedProtocolVersionError, `-32020` HeaderMismatch.
- `_meta` keys are the full namespaced contract keys from the demo:
  `io.modelcontextprotocol/protocolVersion`,
  `io.modelcontextprotocol/clientCapabilities`, and
  `io.modelcontextprotocol/clientInfo`.

The act2 code block shows those full keys. The two long keys wrap at the
namespace slash inside the 608 px column so no mid-word break occurs; the
combined text remains the exact full key.

The discovery name and protocol values are qualified at first appearance:
`serverInfo` is self-reported identity and must not drive security decisions.
The demo's success proves message round-trips, not that real tools, data
sources, or a model are connected. MCP standardizes communication; it does not
choose which tool the model calls. The in-memory transport means protocol
headers and error paths still need separate HTTP-layer verification.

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
- The title host and title composition both run to 3.3 s, matching act1's start.
  The hook is 46 px and stays visible continuously across the handoff. RGB
  luminance checks found 9,101 dark pixels in the hook region at 3.15, 3.25,
  3.3, 3.5, and 3.85 s.
- Act2 shows the full namespaced `_meta` keys. The two long keys break at the
  namespace slash inside the 608 px column; no mid-word break is used.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain copy of `assets/voice.wav`; the timeline hash remains the
  unmodified TTS-derived WAV.
- Review fix round 1 rebuilt the master, captioned delivery, and all affected
  QC images. Render job `06164231-8cc8-47e9-94ef-58558cd39082` used
  `drawelement` capture, hardware GPU, 3 workers, 6,454 frames, and 37.1 s.
- The latest HyperFrames check (`2f4c1e7a…`) was run after the fix-round edits
  and reports `ok=true`.
- The subtitle contact sheet is the series shape of 12 frames at 1920x810; the
  mobile demo crop is captured at 138 s, where `{"sum": 42}` is fully revealed.
- Act3 now uses the narration wording `单独验证`; one earlier round had used
  `另行验证`. The narration text and timing were not changed.
- Five `text_below_floor` craft warnings cover inherited 17-19 px auxiliary
  labels: the title node caption, the matrix header, the act2 key-prefix note,
  the act3 self-reported-name caption, and the act4 header key. They are
  auxiliary annotations, not required facts, and are kept as-is.
- White caption fill with a dark outline is unchanged. Caption contrast remains
  deferred as an established series-wide style decision.

## 6. Verification

Fresh verification on 2026-12-03 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 215.133 seconds and 6,454 decoded video frames for both MP4 files.
- No embedded subtitle stream; 39 burned caption events.
- Full decode and start/middle/end seeks (0, 107, 213 s) pass for both files
  with zero stderr.
- Master/captioned audio correlation: 0.9999958226295624.
- Master/source-WAV correlation: 0.9999940361889754.
- Captioned/source-WAV correlation: 0.9999937632727259.
- First speech: 3.358437 seconds in both files.
- Master and captioned: -18.5 LUFS, -4.0 dBTP, 2.1 LU LRA.
- Episode contract tests: 21/21 pass.
- Subtitle regression tests: 32/32 pass.
- Contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- HyperFrames check: `ok=true`, `browserSkipped=false`, zero lint, runtime,
  layout, and contrast errors, 80/80 contrast checks, and 37 non-blocking craft
  warnings. Motion analysis is disabled (`samples=0`); zero motion findings are
  not evidence that motion was checked.
- Contact sheets match exact extracted frames pixel-for-pixel: 16/16 and 12/12.
- Cover matches frame zero byte-for-byte; the Xiaohongshu cover matches the
  documented crop byte-for-byte.
- Hook visibility is continuous: 9,101 dark pixels at 3.15, 3.25, 3.3, 3.5, and
  3.85 s, with no white frame at the title-to-act1 handoff.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 6,454 frames,
37.1 s. Render job: `06164231-8cc8-47e9-94ef-58558cd39082`.

HyperFrames report:
`video-productions/11-14_MCP/.hyperframes/artifacts/checks/2f4c1e7a-b6d8-4fb9-8196-c26807750c3c.json`,
SHA-256 `2165c0d94903dd1781279e2b9ba3663aab1645d946eb54a4acd7feb6ca5592bc`.

### Remaining warnings

- 37 non-blocking craft warnings: 32 `dead_stretch` and 5 `text_below_floor`.
  The five text-floor findings are inherited 17-19 px auxiliary labels (title
  node caption, matrix header, act2 key-prefix note, act3 self-reported-name
  caption, act4 header key), not required facts.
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

- Prepared title: `接十个工具，还要写十套胶水？` (under the 20-unit limit).
- Prepared body: the N × M integration matrix, the three primitives, stateless
  `_meta`, the measured discovery/call/resource/prompt demo, the three protocol
  error codes, transport headers, and the authorization/Origin/output trust
  boundaries.
- Tags: `#AI #大模型 #MCP #LLM工程 #深度学习 #工具调用`.
- Cover: 1080x1440 crop from the frame-zero hook; the platform default
  first-frame cover can also be used.
- No publication was attempted. All publication flags remain false.

## 8. Reproduce

Run from the repository root. The ignored `assets/voice.wav` must exist before
render. The TTS command below synthesizes the narration once; conversion
prepends exactly 3.2 seconds of silence.

```bash
$HOME/.local/bin/edge-tts \
  --file video-productions/handoff/11-14/narration.txt \
  --voice zh-CN-XiaoxiaoNeural --rate=+15% \
  --write-media /tmp/speech-1114.mp3 \
  --write-subtitles video-productions/handoff/11-14/narration-source.vtt

FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
"$FF" -y -i /tmp/speech-1114.mp3 \
  -af "aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=3200|3200" \
  -ar 48000 -ac 2 video-productions/11-14_MCP/assets/voice.wav

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-14_MCP --json --snapshots

node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-14_MCP --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-14_OpenMotion_v1.mp4
```

`narration.vtt` is produced by adding 3.2 seconds to each source cue with a
Python stdlib timestamp shift. Burn captions with the libass FFmpeg build:

```bash
"$FF" -y -i video-productions/11-14_MCP/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1114.wav

python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-14_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1114.wav \
  --subtitles video-productions/handoff/11-14/narration-source.vtt \
  --output video-productions/output/11-14_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-14/narration.ass \
  --offset 3.2 --ffmpeg "$FF" --ffprobe /opt/homebrew/bin/ffprobe
```

`narration-source.vtt` is unshifted and requires `--offset 3.2`.
`narration.vtt` is already shifted and must not receive the offset again.

Generate review images:

```bash
OUT=video-productions/handoff/11-14
"$FF" -y -ss 0 -i video-productions/output/11-14_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"

python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-14_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,3.3,12,37,48,65,75,90,125,136,145,160,175,190,210,214" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-14_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "3.3,12,48,65,75,90,125,138,145,160,190,214" --verify

for spec in "3.3 mobile-hook" "48 mobile-primitives" "75 mobile-stateless" "138 mobile-demo" "210 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-14_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1114.py -v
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
- Before publication, decide whether to address the 37 craft warnings, perform
  complete playback and listening passes, and record content, visual, motion,
  audio, and privacy review.
- Keep the prepared title within the 20-unit limit.

## 10. Review fix round 1

Review found two Important and four Minor issues. All Important issues and the
wording Minor were fixed; the inherited layout items were documented; caption
contrast was deferred.

- Important: act2 now shows the full contract keys
  `io.modelcontextprotocol/protocolVersion`,
  `io.modelcontextprotocol/clientCapabilities`, and
  `io.modelcontextprotocol/clientInfo` inside the code block. The two long keys
  break at the namespace slash so no mid-word break is used. The episode test
  asserts all three full keys.
- Important: the title host and title composition now run to 3.3 s, matching
  act1's start, so the hook no longer disappears for about three frames around
  3.25 s. Audio and captions still use the 3.2 s prefix. The verification now
  samples 3.15, 3.25, 3.3, 3.5, and 3.85 s; all show 9,101 dark hook pixels.
- Minor: act3 screen wording returned to `单独验证`, matching narration line 30.
  No TTS or narration timing change was made.
- Minor: the `.kicker` at `left:100px` is documented as an inherited secondary
  label outside the primary column and was not moved.
- Minor: the five `text_below_floor` warnings are documented as inherited
  17-19 px auxiliary labels, not required facts.
- Minor: white caption fill contrast is unchanged and deferred as the
  established series-wide style decision.

Both MP4s were re-rendered and re-captioned, and all affected QC images were
regenerated. Every hash and measurement in this handoff,
`11-14-verification.json`, and `media-verification.json` reflects the round-1
delivery.
