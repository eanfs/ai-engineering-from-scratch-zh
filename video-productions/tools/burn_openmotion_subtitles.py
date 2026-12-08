import argparse
import json
import re
import subprocess
from dataclasses import dataclass
from fractions import Fraction
from pathlib import Path


TIMESTAMP = re.compile(
    r"^(?:(\d{1,2}):)?(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*"
    r"(?:(\d{1,2}):)?(\d{2}):(\d{2})[,.](\d{1,3})(?:\s+.*)?$"
)


@dataclass(frozen=True)
class Cue:
    identifier: str
    start: float
    end: float
    text: str


def _seconds(hours, minutes, seconds, fraction):
    fraction = fraction.ljust(3, "0")
    return int(hours or 0) * 3600 + int(minutes) * 60 + int(seconds) + int(fraction) / 1000


def parse_subtitles(text):
    text = text.lstrip("\ufeff").replace("\r\n", "\n").replace("\r", "\n")
    blocks = re.split(r"\n[ \t]*\n", text.strip())
    cues = []
    serial = 0
    for block in blocks:
        lines = block.splitlines()
        if not lines or lines[0].strip() == "WEBVTT":
            continue
        timing_index = next(
            (index for index, line in enumerate(lines) if "-->" in line), None
        )
        if timing_index is None:
            continue
        match = TIMESTAMP.match(lines[timing_index].strip())
        if match is None:
            raise ValueError(f"invalid subtitle timing: {lines[timing_index]}")
        start = _seconds(*match.groups()[:4])
        end = _seconds(*match.groups()[4:])
        if end <= start:
            raise ValueError("cue end must be after start")
        caption = "\n".join(lines[timing_index + 1 :]).strip()
        if not caption:
            raise ValueError("subtitle cue text must not be empty")
        identifier = lines[timing_index - 1].strip() if timing_index else str(serial + 1)
        cues.append(Cue(identifier, start, end, caption))
        serial += 1
    if not cues:
        raise ValueError("no subtitle cues found")
    return cues


def _ass_time(seconds):
    centiseconds = round(seconds * 100)
    hours, remainder = divmod(centiseconds, 360000)
    minutes, remainder = divmod(remainder, 6000)
    whole_seconds, fraction = divmod(remainder, 100)
    return f"{hours}:{minutes:02d}:{whole_seconds:02d}.{fraction:02d}"


CAPTION_TOKEN = re.compile(
    r"[A-Za-z0-9][A-Za-z0-9_./:+-]*|\s+|[㐀-鿿]{1,2}|.",
    re.UNICODE,
)
CAPTION_LINE_UNITS = 11.0
CLOSING_PUNCTUATION = "，。！？；：、）】》"


def caption_display_width(text):
    return sum(0.55 if ord(character) < 128 else 1.0 for character in text)


def _caption_segments(paragraph):
    segments = []
    start = 0
    for index, character in enumerate(paragraph):
        if character in CLOSING_PUNCTUATION:
            segments.append(paragraph[start : index + 1])
            start = index + 1
    if start < len(paragraph):
        segments.append(paragraph[start:])
    return segments


def wrap_caption(text, max_units=CAPTION_LINE_UNITS):
    if max_units <= 0:
        raise ValueError("caption width must be positive")
    wrapped = []
    for paragraph in text.splitlines() or [text]:
        current = ""
        for segment in _caption_segments(paragraph):
            if current and caption_display_width(current + segment) <= max_units:
                current += segment
                continue
            if current:
                wrapped.append(current.rstrip())
                current = ""
            if caption_display_width(segment) <= max_units:
                current = segment
                continue
            for token in CAPTION_TOKEN.findall(segment):
                if token.isspace():
                    if current and not current.endswith(" "):
                        current += " "
                    continue
                candidate = current + token
                if current and token in CLOSING_PUNCTUATION:
                    current = candidate
                elif current and caption_display_width(candidate) > max_units:
                    wrapped.append(current.rstrip())
                    current = token
                else:
                    current = candidate
        wrapped.append(current.rstrip())
    return "\n".join(wrapped)


def _ass_text(text):
    wrapped = wrap_caption(text)
    return wrapped.replace("\\", "\\\\").replace("{", "\\{").replace("}", "\\}").replace("\n", "\\N")


def render_ass(cues, offset):
    if offset < 0:
        raise ValueError("offset must not be negative")
    header = """[Script Info]
Title: AI Engineering from Scratch
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,PingFang SC,42,&H00FFFFFF,&H00FFFFFF,&H90000000,&H90000000,0,0,0,0,100,100,0,0,1,3,0,2,656,656,60,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    dialogues = [
        f"Dialogue: 0,{_ass_time(cue.start + offset)},{_ass_time(cue.end + offset)},"
        f"Default,{cue.identifier},0,0,0,,{_ass_text(cue.text)}"
        for cue in cues
    ]
    return header + "\n".join(dialogues) + "\n"


def validate_probe(probe, expected_duration):
    streams = probe.get("streams", [])
    videos = [stream for stream in streams if stream.get("codec_type") == "video"]
    audios = [stream for stream in streams if stream.get("codec_type") == "audio"]
    subtitles = [stream for stream in streams if stream.get("codec_type") == "subtitle"]
    if subtitles:
        raise ValueError("output must not contain an embedded subtitle stream")
    if len(videos) != 1 or videos[0].get("codec_name") != "h264":
        raise ValueError("output must contain one H.264 video stream")
    video = videos[0]
    if (video.get("width"), video.get("height")) != (1920, 1080):
        raise ValueError("output must be 1920x1080")
    fps = float(Fraction(video.get("r_frame_rate", "0/1")))
    if abs(fps - 30.0) > 0.001:
        raise ValueError("output must be 30 fps")
    if len(audios) != 1 or audios[0].get("codec_name") != "aac":
        raise ValueError("output must contain one AAC audio stream")
    duration = float(probe.get("format", {}).get("duration", 0))
    if abs(duration - expected_duration) > 0.08:
        raise ValueError(
            f"output duration drift: expected {expected_duration}, got {duration}"
        )
    for stream in (video, audios[0]):
        try:
            stream_duration = float(stream["duration"])
        except (KeyError, TypeError, ValueError) as error:
            raise ValueError("output stream duration is required") from error
        if abs(stream_duration - expected_duration) > 0.08:
            raise ValueError(
                f"output {stream['codec_type']} stream duration drift: "
                f"expected {expected_duration}, got {stream_duration}"
            )
    size = int(probe.get("format", {}).get("size", 0))
    if size <= 0:
        raise ValueError("output must not be empty")
    return {
        "width": video["width"],
        "height": video["height"],
        "fps": fps,
        "duration": duration,
        "size": size,
        "video_codec": video["codec_name"],
        "audio_codec": audios[0]["codec_name"],
        "subtitle_streams": 0,
    }


def build_filter_graph(ass_path, duration):
    escaped = (
        str(ass_path)
        .replace("\\", "\\\\")
        .replace("'", "\\'")
        .replace(":", "\\:")
        .replace(",", "\\,")
        .replace("[", "\\[")
        .replace("]", "\\]")
        .replace(";", "\\;")
    )
    return (
        f"[0:v]ass='{escaped}':fontsdir=/System/Library/Fonts,format=yuv420p[v];"
        f"[1:a]aresample=48000,apad,atrim=duration={duration}[a]"
    )


def expected_video_duration(probe):
    videos = [stream for stream in probe.get("streams", []) if stream.get("codec_type") == "video"]
    if len(videos) != 1:
        raise ValueError("input must contain exactly one video stream")
    video = videos[0]
    if video.get("codec_name") != "h264":
        raise ValueError("input video must be H.264")
    if (video.get("width"), video.get("height")) != (1920, 1080):
        raise ValueError("input video must be 1920x1080")
    fps = float(Fraction(video.get("r_frame_rate", "0/1")))
    if abs(fps - 30.0) > 0.001:
        raise ValueError("input video must be 30 fps")
    try:
        duration = float(video["duration"])
    except (KeyError, TypeError, ValueError) as error:
        raise ValueError("input video stream duration is required") from error
    if duration <= 0:
        raise ValueError("input video stream duration must be positive")
    return duration


def parse_first_speech(output):
    match = re.search(r"silence_end:\s*([0-9.]+)", output)
    return float(match.group(1)) if match else 0.0


def validate_audio_lead(first_speech, offset, tolerance=0.35):
    if abs(first_speech - offset) > tolerance:
        raise ValueError(
            f"audio lead mismatch: first speech at {first_speech:.3f}s, "
            f"expected {offset:.3f}s ± {tolerance:.3f}s"
        )


def validate_caption_lead(first_caption, first_speech, tolerance=0.35):
    if abs(first_caption - first_speech) > tolerance:
        raise ValueError(
            f"caption lead mismatch: first caption at {first_caption:.3f}s, "
            f"first speech at {first_speech:.3f}s ± {tolerance:.3f}s; "
            "use an unshifted subtitle source"
        )


def resolve_ffprobe(ffmpeg):
    sibling = Path(ffmpeg).with_name("ffprobe")
    return sibling if sibling.is_file() else "ffprobe"


def main():
    parser = argparse.ArgumentParser(
        description="Burn aligned captions into an OpenMotion delivery and repair its audio lead."
    )
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--audio", required=True, type=Path)
    parser.add_argument("--subtitles", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--ass", required=True, type=Path)
    parser.add_argument("--offset", type=float, default=3.2)
    parser.add_argument("--ffmpeg", type=Path, required=True)
    parser.add_argument("--ffprobe", type=Path)
    args = parser.parse_args()

    ffprobe = str(args.ffprobe) if args.ffprobe else resolve_ffprobe(args.ffmpeg)
    probe = json.loads(
        subprocess.check_output(
            [
                ffprobe,
                "-v",
                "error",
                "-show_streams",
                "-show_format",
                "-of",
                "json",
                str(args.input),
            ],
            text=True,
        )
    )
    duration = expected_video_duration(probe)
    silence = subprocess.run(
        [
            str(args.ffmpeg),
            "-hide_banner",
            "-i",
            str(args.audio),
            "-af",
            "silencedetect=noise=-45dB:d=0.25",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    first_speech = parse_first_speech(silence.stderr)
    validate_audio_lead(first_speech, args.offset)
    cues = parse_subtitles(args.subtitles.read_text(encoding="utf-8"))
    validate_caption_lead(cues[0].start + args.offset, first_speech)
    args.ass.write_text(render_ass(cues, args.offset), encoding="utf-8")
    filter_graph = build_filter_graph(args.ass, duration)
    subprocess.run(
        [
            str(args.ffmpeg),
            "-y",
            "-i",
            str(args.input),
            "-i",
            str(args.audio),
            "-filter_complex",
            filter_graph,
            "-map",
            "[v]",
            "-map",
            "[a]",
            "-c:v",
            "libx264",
            "-preset",
            "medium",
            "-crf",
            "18",
            "-r",
            "30",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-t",
            str(duration),
            "-movflags",
            "+faststart",
            str(args.output),
        ],
        check=True,
    )
    result = json.loads(
        subprocess.check_output(
            [
                ffprobe,
                "-v",
                "error",
                "-show_streams",
                "-show_format",
                "-of",
                "json",
                str(args.output),
            ],
            text=True,
        )
    )
    print(json.dumps(validate_probe(result, duration), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
