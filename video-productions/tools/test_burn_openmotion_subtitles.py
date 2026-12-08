import tempfile
import unittest
from pathlib import Path

from burn_openmotion_subtitles import (
    Cue,
    build_filter_graph,
    caption_display_width,
    expected_video_duration,
    parse_first_speech,
    parse_subtitles,
    render_ass,
    resolve_ffprobe,
    wrap_caption,
    validate_audio_lead,
    validate_caption_lead,
    validate_probe,
)


class SubtitleParsingTests(unittest.TestCase):
    def test_parses_srt_content_even_when_file_extension_is_vtt(self):
        text = (
            "1\n"
            "00:00:00,100 --> 00:00:02,060\n"
            "给我写一封营销邮件。\n"
        )

        cues = parse_subtitles(text)

        self.assertEqual(cues, [Cue("1", 0.1, 2.06, "给我写一封营销邮件。")])

    def test_parses_webvtt_dot_timestamps_and_multiline_text(self):
        text = (
            "WEBVTT\n\n"
            "intro\n"
            "00:00:03.200 --> 00:00:05.000\n"
            "第一行\n"
            "第二行\n"
        )

        cues = parse_subtitles(text)

        self.assertEqual(cues, [Cue("intro", 3.2, 5.0, "第一行\n第二行")])

    def test_rejects_cue_ending_before_it_starts(self):
        with self.assertRaisesRegex(ValueError, "end must be after start"):
            parse_subtitles("1\n00:00:02,000 --> 00:00:01,000\ntext\n")

    def test_parses_crlf_srt_without_merging_cues(self):
        text = (
            "1\r\n00:00:00,100 --> 00:00:02,060\r\n第一句\r\n\r\n"
            "2\r\n00:00:02,010 --> 00:00:04,739\r\n第二句\r\n"
        )

        cues = parse_subtitles(text)

        self.assertEqual(
            cues,
            [Cue("1", 0.1, 2.06, "第一句"), Cue("2", 2.01, 4.739, "第二句")],
        )

    def test_parses_cr_only_webvtt(self):
        text = "WEBVTT\r\r00:00.100 --> 00:00:02.060\r第一句\r"

        self.assertEqual(parse_subtitles(text), [Cue("1", 0.1, 2.06, "第一句")])

    def test_accepts_webvtt_timestamps_without_hours(self):
        text = "WEBVTT\n\n00:01.250 --> 00:03.500\n短时间戳\n"

        self.assertEqual(parse_subtitles(text), [Cue("1", 1.25, 3.5, "短时间戳")])

    def test_rejects_empty_caption_text(self):
        with self.assertRaisesRegex(ValueError, "text must not be empty"):
            parse_subtitles("1\n00:00:00,000 --> 00:00:01,000\n\n")

    def test_rejects_input_without_cues(self):
        with self.assertRaisesRegex(ValueError, "no subtitle cues"):
            parse_subtitles("WEBVTT\n\nNOTE no cues here\n")


class FilterGraphTests(unittest.TestCase):
    def test_quotes_ass_paths_containing_filter_special_characters(self):
        graph = build_filter_graph("dir/a:b,c[d];e f.ass", 148.0)

        self.assertIn("ass='dir/a\\:b\\,c\\[d\\]\\;e f.ass'", graph)
        self.assertIn("atrim=duration=148.0", graph)

    def test_rejects_negative_caption_offset(self):
        with self.assertRaisesRegex(ValueError, "offset must not be negative"):
            render_ass([Cue("1", 0.0, 1.0, "字幕")], offset=-0.1)


class CaptionLeadTests(unittest.TestCase):
    def test_accepts_first_caption_aligned_with_first_speech(self):
        validate_caption_lead(3.3, first_speech=3.374812)

    def test_rejects_an_already_shifted_subtitle_file(self):
        with self.assertRaisesRegex(ValueError, "caption lead mismatch"):
            validate_caption_lead(6.5, first_speech=3.374812)


class AudioLeadTests(unittest.TestCase):
    def test_extracts_first_speech_from_silencedetect_output(self):
        output = (
            "[silencedetect] silence_start: 0\n"
            "[silencedetect] silence_end: 3.372042 | silence_duration: 3.372042\n"
        )

        self.assertEqual(parse_first_speech(output), 3.372042)

    def test_accepts_tts_lead_close_to_title_offset(self):
        validate_audio_lead(3.372, offset=3.2, tolerance=0.35)

    def test_rejects_audio_without_the_expected_title_silence(self):
        with self.assertRaisesRegex(ValueError, "audio lead"):
            validate_audio_lead(0.17, offset=3.2, tolerance=0.35)


class AssRenderingTests(unittest.TestCase):
    def test_applies_title_offset_and_uses_ass_centisecond_times(self):
        ass = render_ass([Cue("1", 0.1, 2.06, "字幕")], offset=3.2)

        self.assertIn("Dialogue: 0,0:00:03.30,0:00:05.26,Default", ass)

    def test_escapes_override_braces_and_preserves_line_breaks(self):
        ass = render_ass([Cue("1", 0.0, 1.0, "{literal}\nsecond")], offset=0.0)

        self.assertIn(r"\{literal\}\Nsecond", ass)

    def test_manually_wraps_long_caption_to_mobile_safe_width(self):
        caption = "系统提示、工具定义、检索文档、对话历史、当前问题，都要占位置。"

        wrapped = wrap_caption(caption)

        self.assertEqual(
            wrapped,
            "系统提示、工具定义、\n检索文档、对话历史、\n当前问题，都要占位置。",
        )
        for line in wrapped.splitlines():
            self.assertLessEqual(caption_display_width(line), 13.5)
        ass = render_ass([Cue("5", 17.341, 23.482, caption)], offset=0.0)
        self.assertIn(r"系统提示、工具定义、\N检索文档、对话历史、\N当前问题，都要占位置。", ass)

    def test_never_starts_a_wrapped_line_with_chinese_punctuation(self):
        caption = "每个块再用 TF-IDF 转成向量，本课五篇文档最终得到二百七十维词表向量。"

        wrapped = wrap_caption(caption)

        self.assertFalse(any(line[0] in "，。！？；：、）】》" for line in wrapped.splitlines()))
        for line in wrapped.splitlines():
            self.assertLessEqual(caption_display_width(line), 12.0)
        self.assertEqual("".join(wrapped.split()), "".join(caption.split()))

    def test_uses_1080p_safe_area_and_readable_caption_style(self):
        ass = render_ass([Cue("1", 0.0, 1.0, "字幕")], offset=0.0)
        lines = ass.splitlines()
        style_format = next(line for line in lines if line.startswith("Format: Name,"))
        style = next(line for line in lines if line.startswith("Style: Default,"))
        fields = {
            key.strip(): value.strip()
            for key, value in zip(
                style_format.removeprefix("Format: ").split(","),
                style.removeprefix("Style: ").split(","),
            )
        }

        self.assertIn("PlayResX: 1920", ass)
        self.assertIn("PlayResY: 1080", ass)
        self.assertIn("WrapStyle: 0", ass)
        self.assertEqual(fields["Fontname"], "PingFang SC")
        self.assertEqual(fields["Fontsize"], "42")
        self.assertEqual(fields["Alignment"], "2")
        self.assertEqual(fields["MarginV"], "60")
        self.assertEqual(int(fields["MarginL"]), 656)
        self.assertEqual(int(fields["MarginR"]), 656)
        self.assertEqual(1920 - int(fields["MarginL"]) - int(fields["MarginR"]), 608)


class MediaValidationTests(unittest.TestCase):
    def valid_probe(self):
        return {
            "streams": [
                {
                    "codec_type": "video",
                    "codec_name": "h264",
                    "width": 1920,
                    "height": 1080,
                    "r_frame_rate": "30/1",
                    "duration": "148.000000",
                },
                {
                    "codec_type": "audio",
                    "codec_name": "aac",
                    "duration": "148.000000",
                },
            ],
            "format": {"duration": "148.000000", "size": "5609371"},
        }

    def test_uses_video_stream_duration_instead_of_container_duration(self):
        probe = self.valid_probe()
        probe["format"]["duration"] = "151.200000"

        self.assertEqual(expected_video_duration(probe), 148.0)

    def test_rejects_video_stream_that_ends_before_container(self):
        probe = self.valid_probe()
        probe["streams"][0]["duration"] = "144.800000"

        with self.assertRaisesRegex(ValueError, "video stream duration"):
            validate_probe(probe, expected_duration=148.0)

    def test_rejects_wrong_resolution(self):
        probe = self.valid_probe()
        probe["streams"][0]["width"] = 1280

        with self.assertRaisesRegex(ValueError, "1920x1080"):
            validate_probe(probe, expected_duration=148.0)

    def test_rejects_wrong_frame_rate(self):
        probe = self.valid_probe()
        probe["streams"][0]["r_frame_rate"] = "25/1"

        with self.assertRaisesRegex(ValueError, "30 fps"):
            validate_probe(probe, expected_duration=148.0)

    def test_rejects_non_h264_video(self):
        probe = self.valid_probe()
        probe["streams"][0]["codec_name"] = "hevc"

        with self.assertRaisesRegex(ValueError, "H.264"):
            validate_probe(probe, expected_duration=148.0)

    def test_accepts_duration_at_the_two_frame_boundary(self):
        probe = self.valid_probe()
        probe["format"]["duration"] = "148.066667"
        probe["streams"][0]["duration"] = "148.066667"
        probe["streams"][1]["duration"] = "148.066667"

        validate_probe(probe, expected_duration=148.0)

    def test_accepts_expected_delivery_streams_and_duration(self):
        result = validate_probe(self.valid_probe(), expected_duration=148.0)

        self.assertEqual(result["width"], 1920)
        self.assertEqual(result["height"], 1080)
        self.assertEqual(result["fps"], 30.0)
        self.assertEqual(result["duration"], 148.0)
        self.assertEqual(result["subtitle_streams"], 0)

    def test_rejects_embedded_subtitle_stream(self):
        probe = self.valid_probe()
        probe["streams"].append({"codec_type": "subtitle", "codec_name": "ass"})

        with self.assertRaisesRegex(ValueError, "embedded subtitle"):
            validate_probe(probe, expected_duration=148.0)

    def test_rejects_duration_drift_beyond_two_frames(self):
        with self.assertRaisesRegex(ValueError, "duration drift"):
            validate_probe(self.valid_probe(), expected_duration=148.1)

    def test_rejects_missing_audio(self):
        probe = self.valid_probe()
        probe["streams"] = probe["streams"][:1]

        with self.assertRaisesRegex(ValueError, "AAC audio"):
            validate_probe(probe, expected_duration=148.0)


class ToolResolutionTests(unittest.TestCase):
    def test_prefers_sibling_ffprobe_when_present(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            ffmpeg = root / "ffmpeg"
            ffprobe = root / "ffprobe"
            ffmpeg.touch()
            ffprobe.touch()

            self.assertEqual(resolve_ffprobe(ffmpeg), ffprobe)

    def test_falls_back_to_path_when_sibling_ffprobe_is_missing(self):
        with tempfile.TemporaryDirectory() as directory:
            ffmpeg = Path(directory) / "ffmpeg"
            ffmpeg.touch()

            self.assertEqual(resolve_ffprobe(ffmpeg), "ffprobe")


if __name__ == "__main__":
    unittest.main()
