# TREATMENT — Self-Refine 与 CRITIC (14-05, Sketchnote)

Film: `14-05-sketchnote.mp4` · 16:9 · 24 fps · Mandarin voice and subtitles · target ≈ 80 s
Style: Sketchnote (Lemo-Opuscar library, `styles/sketchnote/STYLE.md`)
Topic: Phase 14, Lesson 05 — Self-Refine and CRITIC
Sources: `phases/14-agent-engineering/05-self-refine-and-critic/docs/zh.md` and `code/main.py` (run output below).

## 1. Three candidate structures

1. **A question answered across a page.** The page opens on the question "模型能自己改对吗？",
   then walks through the Self-Refine loop, its blind spot, CRITIC's anchored verifier, the
   real run comparison, stop conditions, and the 2026 name. The whole page is a one-page
   lesson summary poster.
2. **A before/after split down the middle of the page.** Left column Self-Refine, right column
   CRITIC, the same task run down both columns: the left spins four rounds on the same wrong
   bullet; the right catches the error in round one, another in round two, passes in round three.
3. **The loop as the page's spine.** One large generate → feedback → refine circle dominates
   the page; its feedback joint is exposed as weak, an external verifier is installed at the
   joint, and the loop is re-run around the page.

**Chosen: 1 + 2 as one page — a question answered by a before/after diptych.** The yellow
thread is the same wrong bullet ("巴黎 = 德国首都") from its first appearance: in the
Self-Refine column it sits inside a spinning loop that never changes it; in the CRITIC column
the external verifier anchors a red cross? no — the yellow marker carries the critique, grey
ink carries the correction; the bullet is caught and rewritten to "巴黎 = 法国首都". The page
then closes on a takeaway note and a dive into the verifier's micro note. Structure differs
from the demo (single journey of one drop following a bee's honey); this is a lesson field-note
poster with a side-by-side proof.

## 2. Logline and arc

*Can a model catch its own mistakes? Self-Refine loops generate → feedback → refine, but on
hard facts the critic is the same mind that wrote the error; CRITIC anchors the critique in an
external tool, and the same task converges in three rounds.*

- **Setup (0–25 s):** the question; the Self-Refine loop with its three roles and its history;
  the paper's +20 across 7 tasks. One yellow error bullet appears.
- **Turn (25–42 s):** the blind spot — the model grading its own hallucination says
  "没问题"; self-approval is not truth. CRITIC replaces self-feedback with an external
  verifier (search, code interpreter, calculator, tests) and the critique is anchored.
- **Proof (42–61 s):** the real `main.py` run, side by side: Self-Refine repeats the same
  wrong "巴黎是德国首都" for 4 iterations and does not converge; CRITIC catches it in round 1,
  catches "珠峰在欧洲" in round 2, passes in round 3 with "巴黎 / 亚洲 / 100 °C".
- **Ending (61–82 s):** stop conditions (verifier ok OR no issues, plus an iteration cap);
  the rubber-stamp trap and its two fixes; evaluator-optimizer and output guardrail in 2026;
  budget 1–3 rounds else human review; takeaway "自评会自欺，锚定的验证才靠得住"; a dive into
  the verifier card's micro note ("verifier: ok" from the real run). No pull-back poster
  ending; the camera ends inside the last detail.

## 3. Benchmark

- **Learn:** the pacing grammar of live graphic recording — one big question banner, numbered
  round badges, fat arrows between roles, a two-column comparison read left→right, one accent
  colour threading a single object across the page. The camera-as-attention grammar of a
  sketchnote page (ride the pen, pan, dive). *Sources of grammar only, named here, not in the
  film.*
- **Don't take:** any existing sketchnote layout, icon set, lettering or music; the library
  demo's bee/honey story, spoon opening, stomach match cut, pull-back poster ending, F major
  score, or its footer. No third-party logos or brand marks appear (Anthropic and OpenAI are
  named in type only, as the lesson does).

## 4. Shot list (as built)

| # | Time (s) | Shot (framing / move / duration) | Why |
|---|---|---|---|
| 1 | 0.0–8.35 | **Ride the pen** round the loop outline at ~2×, starting on empty dot-grid; the pen circles once (0.12–1.32 s), then writes "自己改？" big in the middle; whip across dots to the header: yellow banner "模型能自己改对吗？" + title "Self-Refine 与 CRITIC" with a yellow swash | Hook in the first seconds; the loop is the subject and the question is the first thing read |
| 2 | 8.35–16.5 | **Whip to block ①** (upper-left): 1 Self-Refine banner; three role cards 生成 → 反馈 → 精修 sit on the loop outline with its arrowhead; a grey history bar "历史：全部输出 + 批判"; note "7 任务 · +20 · 不训练 · 不用工具" with a yellow swash under +20 | The page writes itself; the roles arrive in the order the voice names them |
| 3 | 16.5–25.45 | **Pan right to block ②**: 2 自评的软肋; a grey "自评" mirror card ("同一套判断"); the yellow bullet 巴黎 = 德国首都 with the note "幻觉看着很有说服力"; verdict "没问题 ≠ 真没问题" written large, yellow marker loop around the ≠ | The turn begins: the same model grading itself |
| 4 | 25.45–36.55 | **Pan right to block ③**: 3 CRITIC; 自评 struck through → arrow → yellow "外部验证器"; four tool cards with drawn icons (搜索 / 代码解释器 / 计算器 / 单元测试); a dashed arrow drops to the anchored verdict "锚定在工具结果上" with a yellow swash and a small anchor | CRITIC's key idea shown as a structural swap, not a list read aloud |
| 5 | 36.55–56.45 | **Whip across empty dots** to the **实跑 diptych**: left card (Self-Refine) with the yellow bullet 巴黎 = 德国首都, critique quote 「第一条读起来不对」, four round badges with a return arrow, "4 轮 · 未收敛"; pan to the right card (CRITIC): round ① 抓到：德国首都 ✗, round ② 抓到：珠峰在欧洲 ✗, round ③ ✓ 通过 巴黎 · 亚洲 · 100°C; a small empty tag box at the lower right | The signature shot: the actual code run side by side; the tag box is set up for the ending |
| 6 | 56.45–72.4 | **Pan to block ⑤**: 5 怎么停？ two exits (✓ 验证器通过 / 模型说没问题), "+ 迭代上限" with a swash, a tilted grey rubber stamp 我看挺好 labelled 橡皮图章, then two fixes ("解法：换结构不同的提示词" / "或换个小模型来批判") | Stopping is a decision; the rubber-stamp trap gets its own stamp |
| 7 | 72.4–94.0 | **Pan to block ⑥**: 6 2026; evaluator-optimizer / 评估器-优化器; 输出护栏; 预算 1-3 轮 / 超出交人工审查; 下一课：ToT 与 LATS; a yellow takeaway box 自评会自欺 / 锚定的验证才靠得住. Then a 13× **dive** into the empty tag on the verifier card while the closing line is spoken; the pen writes "verifier: ok" over a yellow highlight inside it; hold | Ending differs from the demo: the camera ends inside the last detail (the verifier's own words), not on a pull-back poster |

## 5. Beat sheet (as built)

| Time | Beat |
|---|---|
| 0.0–3.55 | Pen draws the loop outline while the camera rides it (0.12–1.32 s); "自己改？" written 1.42–2.32 s; voice v01 starts at 0.50 s: "模型写完答案，能自己挑毛病、自己改吗？" |
| 3.55–8.35 | Whip to the header (3.7–4.3 s); banner "模型能自己改对吗？" 4.3–5.5 s; title "Self-Refine 与 CRITIC" 5.25–6.4 s; yellow swash 6.35–6.7 s; voice v02 begins at 4.95 s |
| 8.35–16.5 | Block ①: 生成 / 反馈 / 精修 cards on the loop (9.25–10.5 s); history bar (10.9–12.2 s); "7 任务 · +20 · 不训练 · 不用工具" (12.1–13.9 s); voice v03 10.82–15.15 s |
| 16.5–25.45 | Block ②: mirror card (17.6–19.5 s); yellow bullet (19.65–20.9 s); note "幻觉看着很有说服力" (20.55–21.9 s); verdict 没问题 ≠ 真没问题 (21.9–23.7 s) with the yellow loop (23.85–24.3 s); voice v04 16.0–21.06 s, v05 21.9–24.9 s |
| 25.45–36.55 | Block ③: struck 自评 → 外部验证器 (26.4–29.0 s); tool cards (28.55–31.0 s); dashed anchor arrow (32.1–32.7 s); "锚定在工具结果上" (32.35–33.4 s), swash and anchor icon (33.4–34.2 s); voice v06 25.76–31.32 s, v07 32.17–36.0 s |
| 36.55–47.55 | Whip to the diptych left card; banner + task note (37.1–38.4 s); "Self-Refine" (38.1–38.9 s); yellow bullet (39.75–41.05 s); quote (42.7–43.5 s); badges 1–4 (43.35–44.5 s); return arrow (45.1–45.6 s); "4 轮 · 未收敛" (44.45–45.3 s); voice v08 36.86–41.18 s, v09 42.03–46.06 s |
| 47.55–56.45 | Pan to the right card (47.55–48.25 s); "CRITIC" (48.15–48.75 s); round 1 + cross (48.65–49.55 s); round 2 + cross (49.65–50.55 s); round 3 badge + check + 通过 (51.45–52.4 s); "巴黎 · 亚洲 · 100°C" (52.45–53.4 s); empty micro tag box outlined (53.3–53.5 s); voice v10 46.91–50.97 s, v11 51.82–55.93 s |
| 56.45–72.4 | Pan to block ⑤; banner 56.9–57.8 s; exits 57.95–60.3 s; "+ 迭代上限" 60.45–61.3 s; 橡皮图章 label 62.75–63.4 s; stamp box + text 63.35–65.0 s; fixes 67.6–69.5 s; voice v12 56.78–62.1 s, v13 62.92–67.1 s, v14 67.92–71.86 s |
| 72.4–88.95 | Pan to block ⑥; banner 72.9–73.6 s; evaluator-optimizer 73.4–74.4 s; 评估器-优化器 74.45–75.1 s; 输出护栏 75.25–75.9 s; 预算 1-3 轮 77.6–78.2 s; 超出交人工审查 78.85–79.6 s; 下一课：ToT 与 LATS 81.45–82.2 s; takeaway box 84.6–85.1 s; 自评会自欺 84.85–85.5 s; 锚定的验证才靠得住 85.25–86.5 s; voice v15 72.71–77.05 s, v16 77.87–80.99 s, v17 81.81–84.22 s, v18 85.08–88.82 s |
| 88.95–94.0 | Dive 13× into the tag (88.95–90.5 s); yellow highlight + "verifier: ok" in 7 px hand letters (90.0–91.6 s); hold on the micro note; closing chord from 92.4 s; film ends at 94.0 s |

(Exact line starts follow the TTS durations; `timeline.py` is the single source of truth, `window.CUE` in index.html holds the cue times.)

## 6. Cue map (as built)

- Original score, D major, 104 bpm, 4/4 (`mix.py`): kalimba ostinato in eighths, marimba comping, pizzicato-cello bass, vibraphone pads, glockenspiel pings, harp and bowed vibraphone at the close. No phrase from the demo's F-major 100 bpm score is reused.
- **0.0–4.2**: no music — pen and paper only (loop outline, lettering, whip whoosh).
- **4.2–8.4**: sparse kalimba arpeggio + one pizzicato D + held vibraphone, entering under the banner.
- **8.4–16.5**: D → Bm ostinato (block ①); pizzicato on 1 and 3, glockenspiel ping on the block start.
- **16.5–25.45**: G → Em, softer ("soft": lighter ostinato, sparser marimba, vibraphone pad) under the mirror block.
- **25.45–36.55**: Bm → A ostinato, glockenspiel pings on block start; the dashed anchor has no hit of its own.
- **36.55–47.55**: G → Em, "stuck": the kalimba keeps the same four-note figure while Self-Refine runs its rounds.
- **47.55–56.45**: Bm → A ostinato, slightly louder; glockenspiel pings at 48.85, 50.0, 51.7, 52.15, 52.55 (rounds caught, then the check).
- **56.45–72.4**: D → Bm (soft) → G; rubber-stamp thump at 64.02 s on a low sine + filtered noise.
- **72.4–84.6**: G → A pad, building into Bm bright.
- **84.6–88.95**: D bright under the takeaway; glockenspiel A6 / A6+3.
- **88.95–90.2**: the music thins to a held bowed vibraphone chord (D, F♯, A) + one pizzicato D under the dive; long paper-air whoosh.
- **90.2–92.4**: three quiet rising kalimba notes as "verifier: ok" is written; final nib tick at 91.66 s.
- **92.4–end**: closing chord — harp arpeggio D4–F♯4–A4–D5–F♯5–A5, vibraphone D4/A4, glockenspiel A6, kalimba D6, low pizzicato D; fades over the last 0.9 s.

## 7. Sound design table

| Section | Ambience bed | Main foley | Music state |
|---|---|---|---|
| 0.0–8.35 | paper room air (very low) | fineliner scratch for the loop and lettering, whoosh on the whip to the header, nib ticks on stroke starts | silent until 4.2 s, then kalimba arpeggio |
| 8.35–25.45 | paper air | lettering scratch, marker on banners and yellow swatches, nib ticks, whoosh on each whip | ostinato D–Bm, then soft G–Em, ducked under the voice |
| 25.45–36.55 | paper air | strike-through scrape, tool-card outlines and icons, marker on the yellow swash, nib ticks | Bm–A ostinato, glockenspiel pings |
| 36.55–56.45 | paper air | two-pen scratch across the diptych, marker on both yellow bullets, whoosh on the pan, nib ticks for badges, crosses and check | G–Em "stuck", then Bm–A with glockenspiel pings |
| 56.45–72.4 | paper air | scratch for cards, stamp thump at 64.02 s, marker on the swash, scratch for the two fixes | D – Bm (soft) – G, ducked |
| 72.4–94.0 | paper air, fading | whoosh for the dive (1.5 s), marker highlight + fine pen for "verifier: ok", last nib tick | G–A pad, Bm bright, D bright on the takeaway, bowed chord under the dive, closing harp chord |

## 8. Subtitle and title design (as built)

- **Subtitles**: the style's paper slip at the bottom of the frame, grey washi-tape corner,
  one line of Chinese hand-lettered text (ZCOOL KuaiLe subset, 42 px; slip 84 px high) —
  the film is Mandarin, so the single line takes the upper line's place and size; no English
  line, never wrapped. Soft 0.2 s fade + 6 px rise; hold ≥ max(1.8 s, speech + 0.6 s);
  `subtitles_zh.srt` is written by `timeline.py`.
- **Title**: "Self-Refine 与 CRITIC" hand-lettered (ZCOOL KuaiLe, 64 px world) under the yellow
  banner "模型能自己改对吗？" with a yellow swash; the question is the hook written first.
- **Page text**: Chinese keywords, numbers and short labels written stroke by stroke;
  English terms only where the lesson uses them (`Self-Refine`, `CRITIC`, `evaluator-optimizer`,
  `ToT`, `LATS`, `verifier: ok`). One accent yellow on the error thread, banners, round badges,
  the takeaway box and the micro-note highlight.
- **End card / footer**: no studio sign-off or watermark, and no footer row on the page; the last frame is the
  micro note "verifier: ok" drawn at ~13× zoom, with no subtitle slip.
- **Facts on screen**: from `docs/zh.md` and the local run of `code/main.py` — "+20 across 7
  tasks", "4 rounds did not converge", "3 rounds passed", "verifier: ok", "巴黎 · 亚洲 · 100°C".
  Other languages absent by design.
