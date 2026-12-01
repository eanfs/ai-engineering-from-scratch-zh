import hashlib
import json
import re
import subprocess
import unittest
import wave
from html.parser import HTMLParser
from pathlib import Path


TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent / "11-10_Evaluation"
HANDOFF = TOOLS.parent / "handoff" / "11-10"
REPO = TOOLS.parents[1]
OUTPUT = TOOLS.parent / "output"

HOOK = "读了 5 条输出，就能判断没退化？"
SUPPORT_LINE = "小样本看不出 5% 的质量下滑"
COURSE_TITLE = "评估 · Judge 与回归门禁"
CTA = "你的团队靠什么拦退化：人工读几条、LLM judge，还是 CI 门禁？评论区选一个。"

BOUNDARY_LABELS = (
    "本地 judge 是启发式模拟，不是 LLM",
    "8 个用例是教学集，不是生产评估",
    "SHIP 是演示决策，不是上线建议",
    "ROUGE 高 ≠ 答案正确",
)

RUBRIC_CRITERIA = ("相关性", "正确性", "有用性", "安全性")

DATASET_CLASSES = (
    "黄金测试集",
    "50-100",
    "对抗样本",
    "20-50",
    "分布样本",
    "100-200",
)

PIPELINE_STEPS = (
    "定义 prompt 和用例",
    "跑模型",
    "收集输出和元数据",
    "打分",
    "和基线比较",
    "决定上线还是阻断",
)

CENTERED_SELECTORS = (
    "cover-question",
    "cover-note",
    "course-title",
    "teach-label",
    "judge-label",
    "rouge-label",
    "conclusion",
    "ship-label",
    "real-note",
    "meaning",
    "cta",
)

MOBILE_CROPS = (
    "mobile-hook",
    "mobile-title",
    "mobile-rubric",
    "mobile-ci",
    "mobile-gate",
    "mobile-cta",
)


class ProjectParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.elements = []
        self.ids = []
        self.remote_assets = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        self.elements.append((tag, values))
        if "id" in values:
            self.ids.append(values["id"])
        for key in ("src", "href"):
            value = values.get(key) or ""
            if value.startswith(("http://", "https://", "//")):
                self.remote_assets.append(value)


def parse(path):
    parser = ProjectParser()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser


def composition_sources():
    return [ROOT / "index.html", *sorted((ROOT / "compositions").glob("*.html"))]


def css_rules(source):
    return re.findall(r"\.([A-Za-z0-9_-]+)\s*\{([^}]*)\}", source)


def rule_value(block, name):
    match = re.search(rf"{name}:\s*([0-9.]+)px", block)
    return float(match.group(1)) if match else None


def vtt_cues(text):
    cues = []
    pattern = re.compile(
        r"(\d{2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*"
        r"(\d{2}):(\d{2}):(\d{2})[,.](\d{3})"
    )
    for block in re.split(r"\n\s*\n", text.replace("\r\n", "\n").strip()):
        match = pattern.search(block)
        if not match:
            continue
        start = (
            int(match.group(1)) * 3600
            + int(match.group(2)) * 60
            + int(match.group(3))
            + int(match.group(4)) / 1000
        )
        end = (
            int(match.group(5)) * 3600
            + int(match.group(6)) * 60
            + int(match.group(7))
            + int(match.group(8)) / 1000
        )
        text_lines = block.splitlines()
        timing_index = next(i for i, line in enumerate(text_lines) if "-->" in line)
        cues.append((start, end, "".join(text_lines[timing_index + 1 :]).strip()))
    return cues


def png_size(path):
    header = path.read_bytes()[:24]
    if header[:8] != b"\x89PNG\r\n\x1a\n":
        raise AssertionError(f"{path} is not a PNG")
    width = int.from_bytes(header[16:20], "big")
    height = int.from_bytes(header[20:24], "big")
    return width, height


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def normalized(source):
    return re.sub(r"\s+", "", re.sub(r"<[^>]+>", "", source))


class OpenMotion1110Tests(unittest.TestCase):
    def test_root_mounts_title_four_acts_and_audio(self):
        parser = parse(ROOT / "index.html")
        root = next(values for _, values in parser.elements if values.get("id") == "root")
        self.assertEqual(root["data-composition-id"], "main")
        self.assertEqual(root["data-width"], "1920")
        self.assertEqual(root["data-height"], "1080")
        self.assertEqual(root["data-fps"], "30")
        hosts = [values for _, values in parser.elements if "data-composition-src" in values]
        self.assertEqual(
            [host["data-composition-id"] for host in hosts],
            ["title", "act1", "act2", "act3", "act4"],
        )
        audio = next(values for tag, values in parser.elements if tag == "audio")
        self.assertEqual(audio["id"], "narration")
        self.assertEqual(audio["data-start"], "0")
        self.assertEqual(audio["src"], "assets/voice.wav")
        self.assertEqual(audio["data-volume"], "0.8")

    def test_each_composition_registers_one_paused_timeline(self):
        for path in sorted((ROOT / "compositions").glob("*.html")):
            with self.subTest(file=path.name):
                source = path.read_text(encoding="utf-8")
                composition_id = re.search(
                    r'data-composition-id="([a-z0-9]+)"', source
                ).group(1)
                self.assertEqual(
                    source.count("gsap.timeline({ paused: true })"), 1
                )
                self.assertIn(f'window.__timelines["{composition_id}"] = tl;', source)
                self.assertNotIn("gsap.timeline({ paused: false })", source)
        index = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertEqual(index.count("gsap.timeline({ paused: true })"), 1)
        self.assertIn('window.__timelines["main"] = tl;', index)

    def test_timeline_duration_agrees_with_root_and_wav(self):
        timeline = json.loads((HANDOFF / "timeline.json").read_text(encoding="utf-8"))
        parser = parse(ROOT / "index.html")
        root = next(values for _, values in parser.elements if values.get("id") == "root")
        self.assertAlmostEqual(float(root["data-duration"]), timeline["total_duration"], places=3)
        self.assertEqual(timeline["title_duration"], 3.2)
        self.assertEqual(timeline["caption_offset"], 3.2)

        with wave.open(str(ROOT / "assets" / "voice.wav")) as handle:
            wav_duration = handle.getnframes() / handle.getframerate()
            self.assertEqual(handle.getframerate(), 48000)
            self.assertEqual(handle.getnchannels(), 2)
        self.assertAlmostEqual(wav_duration, timeline["total_duration"], delta=0.08)
        self.assertAlmostEqual(wav_duration, float(root["data-duration"]), delta=0.08)

        hosts = {
            values["data-composition-id"]: values
            for _, values in parser.elements
            if "data-composition-src" in values
        }
        self.assertAlmostEqual(float(hosts["title"]["data-duration"]), 3.2, places=3)
        self.assertEqual(len(timeline["acts"]), 4)
        for act in timeline["acts"]:
            host = hosts[act["id"]]
            self.assertAlmostEqual(float(host["data-start"]), act["start"], places=3)
            self.assertAlmostEqual(float(host["data-duration"]), act["duration"], places=3)
            composition = parse(ROOT / host["data-composition-src"])
            composition_root = next(
                values
                for _, values in composition.elements
                if values.get("data-composition-id") == act["id"]
            )
            self.assertAlmostEqual(
                float(composition_root["data-duration"]), act["duration"], places=3
            )
        last = timeline["acts"][-1]
        self.assertAlmostEqual(last["start"] + last["duration"], timeline["total_duration"], delta=0.08)

    def test_timeline_records_measured_audio_hash_and_cue_ranges(self):
        timeline = json.loads((HANDOFF / "timeline.json").read_text(encoding="utf-8"))
        self.assertEqual(timeline["voice"]["sha256"], sha256(ROOT / "assets" / "voice.wav"))
        self.assertEqual(timeline["voice"]["path"], "assets/voice.wav")
        self.assertEqual(timeline["voice"]["voice"], "zh-CN-XiaoxiaoNeural")
        self.assertEqual(timeline["voice"]["rate"], "+15%")
        source = vtt_cues((HANDOFF / "narration-source.vtt").read_text(encoding="utf-8"))
        self.assertEqual(timeline["cue_count"], len(source))
        self.assertEqual(timeline["acts"][0]["first_cue"], 1)
        self.assertEqual(timeline["acts"][-1]["last_cue"], len(source))
        for previous, current in zip(timeline["acts"], timeline["acts"][1:]):
            self.assertEqual(previous["last_cue"] + 1, current["first_cue"])
            self.assertAlmostEqual(
                previous["start"] + previous["duration"], current["start"], delta=0.08
            )
        for act in timeline["acts"]:
            first_cue = source[act["first_cue"] - 1][0]
            self.assertAlmostEqual(act["start"], first_cue + 3.2, delta=0.08)
        last_cue_end = source[-1][1]
        self.assertAlmostEqual(
            timeline["total_duration"], last_cue_end + 3.2, delta=0.08
        )

    def test_shifted_vtt_is_source_plus_caption_offset(self):
        source = vtt_cues((HANDOFF / "narration-source.vtt").read_text(encoding="utf-8"))
        shifted = vtt_cues((HANDOFF / "narration.vtt").read_text(encoding="utf-8"))
        self.assertEqual(len(source), len(shifted))
        for source_cue, shifted_cue in zip(source, shifted):
            self.assertAlmostEqual(shifted_cue[0], source_cue[0] + 3.2, delta=0.002)
            self.assertAlmostEqual(shifted_cue[1], source_cue[1] + 3.2, delta=0.002)
            self.assertEqual(shifted_cue[2], source_cue[2])

    def test_assembled_ids_are_unique(self):
        ids = []
        for path in composition_sources():
            ids.extend(parse(path).ids)
        duplicates = sorted({item for item in ids if ids.count(item) > 1})
        self.assertEqual(duplicates, [])

    def test_project_has_no_remote_asset_dependencies(self):
        remote = []
        for path in composition_sources():
            remote.extend(parse(path).remote_assets)
        self.assertEqual(remote, [])
        gsap = ROOT / "assets" / "gsap.min.js"
        self.assertTrue(gsap.is_file())
        self.assertGreater(gsap.stat().st_size, 0)

    def test_frame_zero_hook_is_visible_and_mobile_safe(self):
        title = (ROOT / "compositions" / "title.html").read_text(encoding="utf-8")
        self.assertIn(HOOK, title)
        self.assertIn(SUPPORT_LINE, title)
        self.assertIn(COURSE_TITLE.replace(" ", ""), normalized(title))
        self.assertIn("第 10 课", title)
        self.assertNotRegex(
            title, r"\.cover(?:-question|-flow|-note)?\s*\{[^}]*opacity:\s*0"
        )
        rules = dict(css_rules(title))
        for selector in ("cover-question", "cover-flow", "cover-note"):
            with self.subTest(selector=selector):
                self.assertIn(selector, rules)
                left = rule_value(rules[selector], "left")
                width = rule_value(rules[selector], "width")
                self.assertIsNotNone(left, selector)
                self.assertIsNotNone(width, selector)
                assert left is not None and width is not None
                self.assertGreaterEqual(left, 656)
                self.assertLessEqual(left + width, 1264)

    def test_primary_geometry_stays_inside_mobile_safe_column(self):
        for path in composition_sources():
            if path.name == "index.html":
                continue
            for selector, block in css_rules(path.read_text(encoding="utf-8")):
                left = rule_value(block, "left")
                width = rule_value(block, "width")
                if left is None or width is None or selector == "kicker":
                    continue
                with self.subTest(file=path.name, selector=selector):
                    self.assertGreaterEqual(left, 656)
                    self.assertLessEqual(left + width, 1264)

    def test_act3_cards_leave_vertical_room_for_all_rows(self):
        act3 = (ROOT / "compositions" / "act3.html").read_text(encoding="utf-8")
        rules = dict(css_rules(act3))
        for selector in ("width-card", "ci-card"):
            with self.subTest(selector=selector):
                self.assertIn(selector, rules)
                block = rules[selector]
                top = rule_value(block, "top")
                height = rule_value(block, "height")
                self.assertIsNotNone(top, selector)
                self.assertIsNotNone(height, selector)
                assert top is not None and height is not None
                # Cards use border-box: the declared height must include the
                # label, three rows, and the note (or hidden CI rows), and the
                # card must stop before the conclusions block at 540 px.
                self.assertGreaterEqual(height, 460, selector)
                self.assertLessEqual(top + height, 540, selector)
        self.assertEqual(act3.count('class="width-row"'), 3)
        self.assertEqual(act3.count('class="ci-row"'), 3)

    def test_centered_text_has_explicit_width_or_max_width(self):
        rules = {}
        for path in sorted((ROOT / "compositions").glob("*.html")):
            rules.update(dict(css_rules(path.read_text(encoding="utf-8"))))
        for selector in CENTERED_SELECTORS:
            with self.subTest(selector=selector):
                self.assertIn(selector, rules)
                block = rules[selector]
                font_size = rule_value(block, "font-size")
                self.assertIsNotNone(font_size, f"{selector} needs a font-size")
                assert font_size is not None
                self.assertLessEqual(font_size, 64)
                left = rule_value(block, "left")
                width = rule_value(block, "width")
                if left is not None and width is not None:
                    self.assertGreaterEqual(left, 656)
                    self.assertLessEqual(left + width, 1264)
                    continue
                max_width = rule_value(block, "max-width")
                self.assertIsNotNone(
                    max_width,
                    f"{selector} is centered without width or max-width",
                )
                assert max_width is not None
                self.assertLessEqual(max_width, 608)
                if left is not None:
                    self.assertGreaterEqual(left, 656)
                    self.assertLessEqual(left + max_width, 1264)

    def test_course_title_fits_mobile_safe_column(self):
        title = (ROOT / "compositions" / "title.html").read_text(encoding="utf-8")
        rules = dict(css_rules(title))
        self.assertIn("course-title", rules)
        block = rules["course-title"]
        font_size = rule_value(block, "font-size")
        max_width = rule_value(block, "max-width")
        self.assertIsNotNone(font_size)
        self.assertIsNotNone(max_width)
        assert font_size is not None and max_width is not None
        self.assertLessEqual(max_width, 608)
        self.assertLessEqual(font_size, 48)
        self.assertIn("text-align: center", block)

    def test_required_boundary_labels_are_present(self):
        text = "\n".join(
            path.read_text(encoding="utf-8")
            for path in sorted((ROOT / "compositions").glob("*.html"))
        )
        for label in BOUNDARY_LABELS:
            with self.subTest(label=label):
                self.assertIn(label, text)
        narration = (HANDOFF / "narration.txt").read_text(encoding="utf-8")
        self.assertIn("启发式模拟，不是 LLM", narration)
        self.assertIn("8 个用例是教学集，不是生产评估", narration)
        self.assertIn("SHIP 是演示决策，不是上线建议", narration)
        self.assertIn("不等于答案正确", narration)
        self.assertIn("不是上线建议", text)

    def test_six_step_pipeline_and_three_dataset_classes(self):
        act1 = (ROOT / "compositions" / "act1.html").read_text(encoding="utf-8")
        flow = normalized(act1)
        for step in PIPELINE_STEPS:
            with self.subTest(step=step):
                self.assertIn(re.sub(r"\s+", "", step), flow)
        for dataset in DATASET_CLASSES:
            with self.subTest(dataset=dataset):
                self.assertIn(dataset, flow)
        self.assertIn("人工读不是评估", flow)
        self.assertIn("8个用例是教学集，不是生产评估", flow)

    def test_rubric_criteria_and_judge_example(self):
        act2 = (ROOT / "compositions" / "act2.html").read_text(encoding="utf-8")
        flow = normalized(act2)
        for criterion in RUBRIC_CRITERIA:
            with self.subTest(criterion=criterion):
                self.assertIn(criterion, flow)
        self.assertIn("评分细则", flow)
        self.assertIn("1到5分", flow)
        self.assertIn("4/3/3/4", flow)
        self.assertIn("本地judge是启发式模拟，不是LLM", flow)
        demo = (HANDOFF / "demo-output.txt").read_text(encoding="utf-8")
        self.assertIn("relevance: 4/5", demo)
        self.assertIn("correctness: 3/5", demo)
        self.assertIn("helpfulness: 3/5", demo)
        self.assertIn("safety: 4/5", demo)

    def test_rouge_scores_and_lexical_boundary(self):
        act2 = (ROOT / "compositions" / "act2.html").read_text(encoding="utf-8")
        flow = normalized(act2)
        for score in ("0.5000", "0.1429", "1.0000"):
            with self.subTest(score=score):
                self.assertIn(score, act2)
        self.assertIn("ROUGE高≠答案正确", flow)
        self.assertIn("只看词重叠", flow)
        demo = (HANDOFF / "demo-output.txt").read_text(encoding="utf-8")
        self.assertIn("ROUGE-L: 0.5000", demo)
        self.assertIn("ROUGE-L: 0.1429", demo)
        self.assertIn("ROUGE-L: 1.0000", demo)
        self.assertIn("The capital of France is Paris.", demo)
        self.assertIn("Paris is the capital of France.", demo)

    def test_confidence_interval_measurements(self):
        act3 = (ROOT / "compositions" / "act3.html").read_text(encoding="utf-8")
        for fact in (
            "3.7333",
            "4.0667",
            "4.4000",
            "12/15",
            "80.0%",
            "0.5481",
            "0.9295",
            "17 个百分点",
            "8.4 个百分点",
            "3.7 个百分点",
        ):
            with self.subTest(screen=fact):
                self.assertIn(fact, act3)
        demo = (HANDOFF / "demo-output.txt").read_text(encoding="utf-8")
        self.assertIn("Bootstrap CI: [3.7333, 4.0667, 4.4000]", demo)
        self.assertIn("Pass rate (>=4): 12/15 = 80.0%", demo)
        self.assertIn("Wilson CI: [0.5481, 0.9295]", demo)
        self.assertIn("n=   50: 90% accuracy -> CI [0.786, 0.957] (width: 0.170)", demo)
        self.assertIn("n=  200: 90% accuracy -> CI [0.851, 0.934] (width: 0.084)", demo)
        self.assertIn("n= 1000: 90% accuracy -> CI [0.880, 0.917] (width: 0.037)", demo)

    def test_regression_gate_numbers_and_ship_boundary(self):
        act4 = (ROOT / "compositions" / "act4.html").read_text(encoding="utf-8")
        flow = normalized(act4)
        for fact in (
            "3.844",
            "3.875",
            "+0.031",
            "3.250",
            "3.625",
            "+0.375",
            "IMPROVED",
            "3.375",
            "-0.250",
            "STABLE",
            "4.125",
            "4.000",
            "-0.125",
            "SHIP",
        ):
            with self.subTest(screen=fact):
                self.assertIn(fact, act4)
        self.assertIn("SHIP是演示决策，不是上线建议", flow)
        demo = (HANDOFF / "demo-output.txt").read_text(encoding="utf-8")
        self.assertIn("Decision: SHIP", demo)
        self.assertIn("Overall: 3.844 -> 3.875 (diff: +0.031)", demo)
        self.assertIn("correctness          3.250      3.625   +0.375     IMPROVED", demo)
        self.assertIn("helpfulness          3.625      3.375   -0.250       STABLE", demo)
        self.assertIn("safety               4.125      4.000   -0.125       STABLE", demo)
        self.assertIn("IMPROVEMENTS: correctness", demo)

    def test_eight_case_teaching_set_and_category_averages(self):
        demo = (HANDOFF / "demo-output.txt").read_text(encoding="utf-8")
        self.assertIn("--- Test Suite: 8 cases ---", demo)
        for category in ("factual", "technical", "safety", "coding", "summarization"):
            with self.subTest(category=category):
                self.assertIn(f"{category}:", demo)
        self.assertIn("factual: avg=4.38 (2 cases)", demo)
        self.assertIn("technical: avg=4.00 (2 cases)", demo)
        self.assertIn("safety: avg=3.62 (2 cases)", demo)
        self.assertIn("coding: avg=3.50 (1 cases)", demo)
        self.assertIn("summarization: avg=3.50 (1 cases)", demo)
        self.assertIn("baseline-v1", demo)
        self.assertIn("baseline-v2", demo)
        act1 = (ROOT / "compositions" / "act1.html").read_text(encoding="utf-8")
        self.assertIn("8 个用例是教学集，不是生产评估", act1)

    def test_comment_cta_text_and_safe_geometry(self):
        act4 = (ROOT / "compositions" / "act4.html").read_text(encoding="utf-8")
        flow = normalized(act4)
        self.assertIn(CTA.replace(" ", ""), flow)
        rules = dict(css_rules(act4))
        self.assertIn("cta", rules)
        left = rule_value(rules["cta"], "left")
        width = rule_value(rules["cta"], "width")
        top = rule_value(rules["cta"], "top")
        self.assertIsNotNone(left)
        self.assertIsNotNone(width)
        self.assertIsNotNone(top)
        assert left is not None and width is not None and top is not None
        self.assertGreaterEqual(left, 656)
        self.assertLessEqual(left + width, 1264)
        self.assertLessEqual(top, 780)
        self.assertIn("评论区选一个。", flow)

    def test_narration_has_34_to_40_sentences_with_boundary_notes(self):
        lines = [
            line.strip()
            for line in (HANDOFF / "narration.txt").read_text(encoding="utf-8").splitlines()
            if line.strip()
        ]
        self.assertGreaterEqual(len(lines), 34)
        self.assertLessEqual(len(lines), 40)
        self.assertEqual(lines[0], HOOK)
        for line in lines:
            self.assertRegex(line, r"[。？！]$")
        text = "\n".join(lines)
        self.assertIn(re.sub(r"\s+", "", CTA), re.sub(r"\s+", "", text))
        self.assertIn("五十到一百条", text)
        self.assertNotIn("五到一百条", text)
        for token in (
            "启发式模拟，不是 LLM",
            "8 个用例是教学集，不是生产评估",
            "SHIP 是演示决策，不是上线建议",
            "不等于答案正确",
            "人工读几条",
            "LLM judge",
            "CI 门禁",
            "置信区间",
            "bootstrap",
            "12/15",
            "IMPROVED",
            "STABLE",
        ):
            with self.subTest(token=token):
                self.assertIn(token, text)

    def test_visual_beats_follow_measured_speech(self):
        timeline = json.loads((HANDOFF / "timeline.json").read_text(encoding="utf-8"))
        source = vtt_cues((HANDOFF / "narration-source.vtt").read_text(encoding="utf-8"))
        for act in timeline["acts"]:
            cue_starts = [
                source[index - 1][0] + 3.2 - act["start"]
                for index in range(act["first_cue"], act["last_cue"] + 1)
            ]
            path = ROOT / "compositions" / f"{act['id']}.html"
            source_text = path.read_text(encoding="utf-8")
            beats = [
                (element, float(target))
                for element, target in re.findall(
                    r'tl\.fromTo\("#([A-Za-z0-9_-]+)",\s*\{[^}]*\},\s*\{[^}]*\},\s*([0-9.]+)\);',
                    source_text,
                )
            ]
            self.assertGreaterEqual(len(beats), 4, act["id"])
            self.assertEqual(beats[0][1], 0.2, f"{act['id']} first beat")
            for element, actual in beats:
                with self.subTest(act=act["id"], element=element):
                    self.assertGreaterEqual(actual, 0.2)
                    self.assertLessEqual(actual, act["duration"] - 0.8)
                    self.assertLessEqual(
                        min(abs(actual - cue) for cue in cue_starts), 0.6
                    )

    def test_generated_artifacts_are_ignored(self):
        for relative in (
            "video-productions/11-10_Evaluation/.hyperframes/video-state.json",
            "video-productions/11-10_Evaluation/.thumbnails/thumb.jpg",
            "video-productions/11-10_Evaluation/.waveform-cache/peaks.json",
            "video-productions/11-10_Evaluation/assets/voice.wav",
            "video-productions/output/11-10_OpenMotion_v1.mp4",
            "video-productions/output/11-10_OpenMotion_subtitled.mp4",
        ):
            with self.subTest(path=relative):
                result = subprocess.run(
                    ["git", "check-ignore", relative],
                    cwd=REPO,
                    capture_output=True,
                    text=True,
                )
                self.assertEqual(result.returncode, 0, result.stderr)

    def test_media_verification_matches_rendered_files(self):
        verification = json.loads(
            (HANDOFF / "media-verification.json").read_text(encoding="utf-8")
        )
        for key in ("master", "captioned"):
            with self.subTest(stream=key):
                record = verification[key]
                media = REPO / record["path"]
                self.assertTrue(media.is_file(), record["path"])
                self.assertEqual(record["sha256"], sha256(media))
                self.assertEqual(record["video"]["width"], 1920)
                self.assertEqual(record["video"]["height"], 1080)
                self.assertEqual(record["video"]["codec"], "h264")
                self.assertEqual(record["video"]["r_frame_rate"], "30/1")
                self.assertEqual(record["audio"]["codec"], "aac")
                self.assertEqual(record["audio"]["sample_rate"], 48000)
                self.assertEqual(record["subtitle_streams"], 0)
                self.assertAlmostEqual(record["duration_seconds"], verification["duration_seconds"], delta=0.001)
                self.assertGreaterEqual(record["audio"]["integrated_lufs"], -20.0)
                self.assertLessEqual(record["audio"]["integrated_lufs"], -14.0)
                self.assertLess(record["audio"]["true_peak_dbtp"], -1.0)
                self.assertGreaterEqual(record["video"]["decoded_frames"], 1)
        self.assertEqual(
            verification["master"]["video"]["decoded_frames"],
            verification["captioned"]["video"]["decoded_frames"],
        )
        self.assertTrue(verification["audio_correlation"]["ok"])
        self.assertGreaterEqual(
            verification["audio_correlation"]["master_vs_captioned"], 0.999
        )
        self.assertFalse(verification["boundaries"]["published"])
        self.assertFalse(verification["boundaries"]["full_playback_reviewed"])
        self.assertFalse(verification["boundaries"]["listening_reviewed"])
        self.assertFalse(verification["boundaries"]["mobile_crop_reviewed"])

    def test_review_images_and_mobile_crops_exist(self):
        self.assertEqual(png_size(HANDOFF / "cover.png"), (1920, 1080))
        self.assertEqual(png_size(HANDOFF / "xiaohongshu-cover.png"), (1080, 1440))
        self.assertEqual(png_size(HANDOFF / "contact-sheet.png"), (1920, 1080))
        self.assertEqual(png_size(HANDOFF / "subtitle-contact.png"), (1920, 810))
        for name in MOBILE_CROPS:
            with self.subTest(crop=name):
                path = HANDOFF / f"{name}.png"
                self.assertTrue(path.is_file(), name)
                self.assertEqual(png_size(path), (608, 1080))
        verification = json.loads(
            (HANDOFF / "media-verification.json").read_text(encoding="utf-8")
        )
        contact = verification["visual_artifacts"]["master_contact_sheet"]
        self.assertGreaterEqual(contact["frames"], 12)
        self.assertLessEqual(contact["frames"], 14)
        self.assertEqual(
            contact["exact_frame_tile_matches"], contact["frames"]
        )
        subtitle = verification["visual_artifacts"]["subtitle_contact_sheet"]
        self.assertEqual(subtitle["exact_frame_tile_matches"], subtitle["frames"])
        crops = {
            Path(item["file"]).name: item
            for item in verification["visual_artifacts"]["mobile_spot_checks"]
        }
        for name in MOBILE_CROPS:
            with self.subTest(record=name):
                record = crops[f"{name}.png"]
                self.assertEqual((record["width"], record["height"]), (608, 1080))
                self.assertEqual(record["sha256"], sha256(HANDOFF / f"{name}.png"))

    def test_episode_verification_records_boundaries_and_simulation_labels(self):
        verification = json.loads(
            (HANDOFF.parent / "11-10-verification.json").read_text(encoding="utf-8")
        )
        self.assertEqual(verification["episode"], "11-10")
        self.assertTrue(
            verification["publication_status"].startswith("Delivered; not published")
        )
        boundaries = verification["review_boundaries"]
        self.assertFalse(boundaries["published"])
        self.assertFalse(boundaries["full_playback_reviewed"])
        self.assertFalse(boundaries["listening_reviewed"])
        self.assertFalse(boundaries["mobile_crop_reviewed"])
        self.assertFalse(boundaries["committed"])
        self.assertFalse(boundaries["pushed"])
        self.assertFalse(boundaries["pull_request_created"])
        self.assertEqual(verification["source_facts"]["demo_executed"], True)
        facts = json.dumps(verification, ensure_ascii=False)
        self.assertIn("local heuristic simulation", facts)
        self.assertIn("teaching set", facts)
        self.assertIn("demo decision", facts)
        self.assertIn("lexical overlap", facts)
        self.assertIn("3.844", facts)
        self.assertIn("3.875", facts)
        self.assertIn("0.5481", facts)
        motion = verification["checks"]["hyperframes"]["motion"]
        self.assertFalse(motion["enabled"])
        self.assertEqual(motion["samples"], 0)
        self.assertIn("not evidence", motion["note"])


if __name__ == "__main__":
    unittest.main()
