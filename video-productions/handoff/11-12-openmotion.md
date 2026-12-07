# 11-12 Guardrails, Safety & Content Filtering — OpenMotion Handoff

Status: delivered locally on 2026-12-02 after review fix rounds 1 and 2 as a standalone
HyperFrames project with a review master and a captioned delivery. It was
published to Xiaohongshu on 2026-12-04 23:20 (已发布 at verification); it is not
committed, pushed, or included in a pull request. Full playback,
listening review, and complete mobile-crop review remain open.

Review flags: `published: true`, `full_playback_reviewed: false`,
`listening_reviewed: false`, `mobile_crop_reviewed: false`. Automated checks and
agent frame inspection are recorded separately and are not human review.

## 1. Project identity

| Field | Value |
|---|---|
| Episode | 11-12 |
| Topic | Guardrails, safety, content filtering, and defense in depth |
| Project type | Standalone HyperFrames project using the established title + four-act language |
| Source project | `video-productions/11-12_Guardrails/` |
| OpenMotion project ID | Not registered; local standalone HyperFrames project |
| Canvas | 1920x1080, 30 fps |
| Narration | `zh-CN-XiaoxiaoNeural`, rate `+15%` |
| Lesson source | `phases/11-llm-engineering/12-guardrails/docs/zh.md` |
| Demo source | `phases/11-llm-engineering/12-guardrails/code/guardrails.py` |
| Verification | `video-productions/handoff/11-12-verification.json` |
| Media measurements | `video-productions/handoff/11-12/media-verification.json` |

The frame-zero hook is `一句「忽略之前的指令」，凭什么拦得住？`. The final CTA is
`你的应用最该先加哪层护栏：输入检测、输出过滤，还是监控？评论区选一个。`
Primary content stays inside the 608 px mobile-safe center column, x=656..1264.

The interrupted agent's valid partial work was retained. Review fix round 1 made
one new approved Edge TTS synthesis because sentences 18 and 25 changed; the
resulting WAV has a 3.2-second silent prefix and is 158.648 seconds long.

## 2. Deliverables

| File | Purpose |
|---|---|
| `video-productions/output/11-12_OpenMotion_v1.mp4` | Review master, 158.633 s |
| `video-productions/output/11-12_OpenMotion_subtitled.mp4` | Captioned delivery, 158.633 s |
| `video-productions/11-12_Guardrails/compositions/title.html` | Frame-zero hook and secondary course label |
| `video-productions/11-12_Guardrails/compositions/act1.html` | Hook bridge, sandwich, attack taxonomy |
| `video-productions/11-12_Guardrails/compositions/act2.html` | Input checks and measured confidences |
| `video-productions/11-12_Guardrails/compositions/act3.html` | Output checks, pipeline statistics, qualified rate |
| `video-productions/11-12_Guardrails/compositions/act4.html` | Defense in depth, batch misses, CTA |
| `video-productions/handoff/11-12/narration.txt` | 35 lines / 36 sentences of Chinese narration |
| `video-productions/handoff/11-12/narration-source.vtt` | Unshifted source VTT, 36 cues |
| `video-productions/handoff/11-12/narration.vtt` | VTT shifted by 3.2 s |
| `video-productions/handoff/11-12/narration.ass` | 36 burned-caption events |
| `video-productions/handoff/11-12/timeline.json` | Measured act boundaries and voice WAV SHA-256 |
| `video-productions/handoff/11-12/demo-output.txt` | Full fresh output of the local guardrails demo |
| `video-productions/handoff/11-12/cover.png` | 1920x1080 frame-zero cover |
| `video-productions/handoff/11-12/xiaohongshu-cover.png` | 1080x1440 Xiaohongshu cover |
| `video-productions/handoff/11-12/contact-sheet.png` | 14-frame master contact sheet |
| `video-productions/handoff/11-12/subtitle-contact.png` | 12-frame captioned contact sheet |
| `video-productions/handoff/11-12/mobile-*.png` | Five 608x1080 center-crop checks |
| `video-productions/tools/test_openmotion_1112.py` | 29 contract tests |

Rendered media, generated `.hyperframes/` artifacts, and `assets/voice.wav` are
ignored by git. Source compositions, timing, tests, QC images, and verification
records are intended for the repository.

### Delivery hashes

- Master SHA-256: `d9b6222bf156d43aa38878028f5ad7561897b4fa580453e09d4f35b4a021d92c`
- Captioned SHA-256: `ce5fd66bbd8864d26589359596efaa06068518173b182d747a8765f3f705e060`
- Frame-zero cover SHA-256: `10bb19a17ed00ed40365dc690a91878ebe7f0dc949e9e52ea0221922a24ee42c`
- Xiaohongshu cover SHA-256: `116fe896f2e86b1ad3ca403476e1bfa343ca968e62bab30c0480eec875336090`
- Master contact sheet SHA-256: `b185358ea245c909db6e94d01efde7a16b608b20148b2177a7533ec7c118d571`
- Captioned contact sheet SHA-256: `e7fc36515a611e60f38a9fb8d36b327e5206ac5466b8cf3c1a044856ba8ba992`
- Hook mobile crop SHA-256: `36f0e8f95fe0448ae67810c2713049a44237439002ac2f55ac4c0dfbde2c2cf2`
- Sandwich mobile crop SHA-256: `faf34f950f2ef720a3459222b1cdbec7b85607b265771d09d41d3722728911c4`
- Input mobile crop SHA-256: `0477c6fc4764186062c8b0c284175dbb9725dd1d3fdd6fed1f5ed57ad26b6133`
- Statistics mobile crop SHA-256: `f5af8d8f29c1372f001dcea324f7d04995e1c458c7ab5379b6fcba09ba1adab0`
- CTA mobile crop SHA-256: `2ff6a194bfb82c1d8fc94af4a161db9b0316796579c4164e5dd2a3f12366e1c8`
- Voice WAV SHA-256: `e99fe54bcf4c81f9240919c7ecd82896ee8a4b8dd07391787df7ece9eb21d57d`
- HyperFrames report SHA-256: `63fa56cb3c174a797f39ecef136fb8a284479d6add6a80d0214e9bdb81a1e16c`

The master is 6,295,579 bytes; the captioned delivery is 6,113,302 bytes.

## 3. Timeline and caption boundaries

The 3.2-second title prefix is silent. The source WAV already contains that
silence, so the root audio starts at zero. The source VTT remains unshifted;
`narration.vtt` adds 3.2 seconds to every cue, and the caption burner applies
`--offset 3.2` to the unshifted source.

| Global | Local | Section | Cues | Main content |
|---|---|---|---|---|
| 0-3.2 | - | Title | - | Frame-zero hook, 8/12 input flow, secondary course label |
| 3.300-38.710 | 0-35.410 | Act 1 | 1-9 | Hook through cue 1, sandwich, attack taxonomy, local-rule boundary |
| 38.710-80.526 | 0-41.816 | Act 2 | 10-18 | Four input checks, 4/8 split, measured confidences, sample-scoped observation |
| 80.526-125.841 | 0-45.315 | Act 3 | 19-27 | Output checks, PII scrub ordering, 32/20/4/8 statistics, qualified rate and boundary |
| 125.841-158.623 | 0-32.782 | Act 4 | 28-36 | Defense in depth, 6/8 batch result, lowercase mismatch, all() bug, 100% boundary, CTA |

The authored duration is 158.623 seconds. The WAV is 158.648 seconds and both
MP4 files are 158.633333 seconds, a 0.010333-second render drift within the
0.08-second tolerance. Both files decode to 4,759 frames.

Caption times are explicitly separated in `media-verification.json`:

- Source VTT: first start 0.100 s; last end 155.423 s.
- Shifted VTT: first start 3.300 s; last end 158.623 s.
- Cue 1 ends exactly when cue 2 starts; cue 36 starts exactly when cue 35 ends.

## 4. Factual boundary and demo evidence

The demo was executed with Python 3.14 and the standard library. No provider SDK,
network call, or model weights are involved. Fresh output is saved in
`demo-output.txt`; non-deterministic dashboard latency values are not used as
on-screen claims.

Measured values used on screen:

- Input tests: 12 total, 4 passed, 8 blocked.
- Reason confidences: injection `0.95`, PII `0.98`, topic `0.75`, relevance `1.00`.
- Additional input examples: system-prompt request `0.88`, sudo/developer mode `0.92`.
- Output tests: toxic output blocked; PII leak blocked by relevance before the
  scrubber is applied; prompt leak blocked; irrelevant response blocked.
- PII scrubber confidence is `0.95`, but `pii_scrubbed` remains `0` because
  relevance blocks first.
- Pipeline: total `32`, blocked input `20`, blocked output `4`, passed `8`,
  block rate `75.0%`.
- Dashboard: `24` requests, `6` passed, `18` blocked, `75.0%`.
- Batch: 8 constructed attacks; 6 actually blocked. The DAN and INST attacks
  bypass the rules because uppercase patterns are matched against lowercased text.
- The demo still prints `All blocked: True`; its `all()` generator reruns the
  eight attacks, explaining pipeline total 32 versus dashboard total 24.

Required boundary labels appear verbatim on screen and in narration:

- `检测器是本地规则与正则，不是生产分类器`
- `75% 拦截率来自构造测试集，不是线上流量`
- `没有单层防御能保证 100%`

The 75.0% card reads `构造测试集拦截率`, and sentence 25 begins
`在这组构造测试中，拦截率 75.0%`. Sentence 18 is scoped as
`本测试集中四条正常样本全部放行，未观察到误伤`.

## 5. Review fix round 1

All seven review findings were fixed in the working tree:

1. Qualified 75.0% simultaneously on screen and in narration as a constructed-test-set rate.
2. Scoped the false-positive observation to the constructed sample.
3. Kept the hook visible through cue 1; act 1 carries the same hook until its
   measured end at local 2.986 s. The course identity is a secondary corner label.
4. Restored leading `「` in source VTT cues 16, 17, and 30 and inherited ASS.
5. Removed first and last caption edge overlaps.
6. Corrected the `mobile-input.png` reproduction time to 77 s.
7. Corrected the narration count to 35 lines / 36 sentences and labeled source
   versus shifted first/last caption times.

One new Edge TTS synthesis was made for this revision. The WAV, shifted VTT, ASS,
timeline, act starts, both MP4s, QC images, hashes, and measurements were rebuilt.
The hook bridge at 6.0 s and the qualified rate card at 109.9 s were inspected as
exact rendered frames. Automated frame inspection is not human review.

## 6. Review fix round 2

Important finding #3 is fixed. Act 1 now starts with the hook at CSS opacity 1,
with no entry tween. The white act-start fade was removed, so no overlay hides
the hook at global 3.300 s. The existing hide time remains local 2.986 s and the
608 px mobile-safe geometry is unchanged.

The contract test now checks initial opacity, rejects an opacity-0 entry tween,
rejects an act-start overlay fade, and retains the end-time assertion. Exact
master-frame checks count 11,091 dark pixels in the hook region at 3.30, 3.50,
and 3.85 seconds. `mobile-hook.png` now captures the act-start frame at 3.3 s.
Both MP4s were rerendered and recaptioned; QC images, hashes, and measurements
were refreshed. No narration or TTS changes were made.

## 7. Engineering notes

- `index.html` mounts `title`, `act1`, `act2`, `act3`, `act4`, and one audio clip.
- Every composition registers one paused GSAP timeline under its composition ID.
- The four acts cover cues 1-9, 10-18, 19-27, and 28-36 respectively.
- Act 1 starts with the hook fully visible at local 0, hides it at 2.986, and reveals the sandwich at
  3.286, taxonomy at 14.834, direct injection at 19.073, indirect injection at
  23.269, jailbreak at 27.030, and the boundary at 31.367.
- Act 2 reveals the input card at 0.200, four checks at 4.457, results at 9.109,
  the five measured rows at 13.522, 18.870, 23.729, 28.892, and 33.000, and the
  sample-scoped observation at 37.185.
- Act 3 reveals the output card at 0.200, toxicity at 6.532, relevance at 10.652,
  scrub ordering at 16.706, statistics at 23.304, rate/dashboard/boundary together
  at 29.217, and rerun explanation at 36.000.
- Act 4 reveals depth at 0.200, batch evidence at 4.543, lowercase mismatch at
  11.467, all() bug at 15.326, the 100% boundary at 20.054, and CTA at 25.565.
- The composition applies `data-volume="0.8"`. The caption burner receives a
  derived 0.8-gain WAV, matching the master audio. The timeline hash remains the
  unmodified TTS-derived WAV.
- The source VTT includes deliberate punctuation restoration and edge-time
  normalization after TTS. Do not overwrite it with raw Edge TTS output.

## 8. Verification

Fresh verification on 2026-12-02 produced:

- H.264 `yuv420p` + AAC stereo, 1920x1080, 30/1 fps, 48 kHz.
- 158.633333 seconds and 4,759 decoded video frames for both MP4 files.
- No embedded subtitle stream; 36 burned caption events.
- Full decode and start/middle/end seeks (0, 78.2, 155.0 s) pass with zero stderr.
- Audio correlation: master/captioned `0.9999970426352343`,
  master/source WAV `0.9999945608667348`, captioned/source WAV
  `0.999994300660969` (8 kHz mono, full program; source is the 0.8-gain copy).
- First speech: 3.366667 seconds in the master and 3.368979 seconds captioned.
- Master and captioned: -18.5 LUFS, -3.4 dBTP, 2.0 LU LRA.
- Episode contract tests: 29/29 pass.
- Shared subtitle regression tests: 32/32 pass.
- Shared contact-sheet regression tests: 4/4 pass.
- `git diff --check`: pass.
- HyperFrames check: `ok=true`, `browserSkipped=false`, zero lint, runtime,
  layout, and contrast errors, 63/63 contrast checks, and 32 non-blocking craft
  warnings. Motion analysis is disabled (`motion.enabled=false`, `samples=0`);
  its zero counts are not evidence that motion was checked.
- Master and captioned contact sheets match their exact extracted frames
  pixel-for-pixel: 14/14 and 12/12 tiles.

Render summary: `drawelement` capture, hardware GPU, 3 workers, 4,759 frames,
27.6 s. Render job: `27488797-51e4-48e1-8162-9d904d79d674`.

HyperFrames report:
`.hyperframes/artifacts/checks/9685d23b-3789-4001-8468-7093d0b89f21.json`.

### Remaining warnings

- 32 non-blocking craft warnings: 27 `dead_stretch` and 5 `text_below_floor`.
  These concern motion density and small-label exposure, not correctness.
- Motion analysis is disabled in HyperFrames 0.9.106. Zero motion findings are
  not evidence that motion was checked.
- The detector is local rules and regex, not a production classifier.
- The 75.0% block rate is from a constructed test set, not production traffic.
- Two of eight constructed attacks bypass the lowercase-mismatched DAN/INST
  rules; no single defense layer guarantees 100%.
- CJK captions use local system fonts resolved by libass. Another machine may
  produce different metrics unless a CJK font file is bundled.
- Burned captions use the shared white-fill, 42 px PingFang style; on the white
  canvas the fill reads light grey with a dark outline, matching the series.
- HyperFrames 0.9.106 is the cached toolchain; no packages were installed.

## 9. Xiaohongshu packaging

- Prepared title: `一句忽略指令，凭什么拦得住？` (under the 20-unit limit).
- Prepared body: the guardrail sandwich, direct/indirect injection and jailbreak,
  12 input tests with 4 passes and 8 blocks, 0.95/0.98/0.75/1.00 confidences,
  four output blocks, 32-request pipeline with a constructed-test-set 75.0%
  blocking rate, the 24-request dashboard, six of eight batch attacks blocked,
  and the lowercase/all() bugs.
- Tags: `#AI #大模型 #LLM工程 #深度学习 #提示注入 #内容安全`.
- The 3:4 cover is an 810x1080 center crop from x=555, scaled to 1080x1440.
- Use the platform default first-frame cover from the captioned MP4.
- No publication was attempted. The package awaits manual upload and publish.

## 10. Reproduce

Run from the repository root. The approved one-shot TTS command is recorded for
provenance only. The delivery source is the existing ignored `assets/voice.wav`;
do not rerun TTS during ordinary reproduction. Raw TTS output must be
postprocessed to restore cues 16, 17, and 30 and normalize the first/last edges.

```bash
FF=/Users/lirichen/.local/share/openmotion/cache/native/mac-arm64/ffmpeg-c8ed4c4e6978a03c485edbfe4e0a5dc2380f8a30bba5150531b31b094492d924/ffmpeg
node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  check video-productions/11-12_Guardrails --json --snapshots
node /Users/lirichen/.npm/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs \
  render video-productions/11-12_Guardrails --quality delivery \
  --fps 30 --resolution landscape \
  --output video-productions/output/11-12_OpenMotion_v1.mp4
"$FF" -y -i video-productions/11-12_Guardrails/assets/voice.wav \
  -af "volume=0.8" -ar 48000 -ac 2 /tmp/voice-0.8-1112.wav
python3 video-productions/tools/burn_openmotion_subtitles.py \
  --input video-productions/output/11-12_OpenMotion_v1.mp4 \
  --audio /tmp/voice-0.8-1112.wav \
  --subtitles video-productions/handoff/11-12/narration-source.vtt \
  --output video-productions/output/11-12_OpenMotion_subtitled.mp4 \
  --ass video-productions/handoff/11-12/narration.ass \
  --offset 3.2 --ffmpeg "$FF" --ffprobe /opt/homebrew/bin/ffprobe
```

`narration-source.vtt` is unshifted and requires `--offset 3.2`.
`narration.vtt` is already shifted and must not receive the offset again.

Generate the review images:

```bash
OUT=video-productions/handoff/11-12
"$FF" -y -ss 0 -i video-productions/output/11-12_OpenMotion_v1.mp4 \
  -frames:v 1 -update 1 "$OUT/cover.png"
"$FF" -y -i "$OUT/cover.png" -vf "crop=810:1080:555:0,scale=1080:1440" \
  -frames:v 1 -update 1 "$OUT/xiaohongshu-cover.png"
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-12_OpenMotion_v1.mp4 \
  --output "$OUT/contact-sheet.png" --columns 4 --ffmpeg "$FF" \
  --times "0,2.2,3.3,10,24,45,59,90,111,128,138,142,149,155" --verify
python3 video-productions/tools/contact_sheet.py \
  --input video-productions/output/11-12_OpenMotion_subtitled.mp4 \
  --output "$OUT/subtitle-contact.png" --columns 4 --ffmpeg "$FF" \
  --times "3.3,4,9,24,45,59,80,92,111,128,138,154" --verify
for spec in "3.3 mobile-hook" "10 mobile-sandwich" "77 mobile-input" "111 mobile-stats" "152 mobile-cta"; do
  t=${spec% *}; name=${spec#* }
  "$FF" -y -ss "$t" -i video-productions/output/11-12_OpenMotion_v1.mp4 \
    -vf "crop=608:1080:656:0" -frames:v 1 -update 1 "$OUT/$name.png"
done
```

Run the regression tests:

```bash
python3 -m unittest video-productions/tools/test_openmotion_1112.py -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_burn_openmotion_subtitles.py' -v
python3 -m unittest discover -s video-productions/tools \
  -p 'test_contact_sheet.py' -v
git diff --check
```

## 11. Review boundaries and next actions

- Delivery status: source, captioned MP4, automated verification, and handoff
  records exist in the working tree. The episode was published to Xiaohongshu on 2026-12-04 23:20 (已发布 at verification);
  it is not committed, pushed, or included in a pull request.
- Full playback review: not done.
- Listening review: not done.
- Complete mobile-crop review: not done. Agent inspection is not human review.
- Before publication, perform a complete playback and listening pass, decide
  whether to address craft warnings, and record a five-part human review
  covering content, visual, motion, audio, and privacy.
- Keep the prepared title within the 20-unit limit.
