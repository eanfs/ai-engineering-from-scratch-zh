"""Validate exported video and sample each scene from the actual MP4.

    python3 tools/validate-delivery.py <slug> [silent-v1|silent-v2|dubbed]

配音版以真实旁白驱动时间轴，读 timing-dubbed.json；静音版读 timing-silent.json。
"""
import json
import pathlib
import subprocess
import sys
import re

root = pathlib.Path(__file__).resolve().parents[1]
slug = sys.argv[1]
assert re.fullmatch(r'\d{2}-\d{2}', slug)
episode = root / 'episodes' / slug
version = sys.argv[2] if len(sys.argv) > 2 else 'silent-v1'
assert version in ('silent-v1', 'silent-v2', 'dubbed'), f'unknown version {version!r}'
dubbed = version == 'dubbed'
video = episode / 'output' / f'{slug}-{version}.mp4'
timing = json.loads((episode / ('timing-dubbed.json' if dubbed else 'timing-silent.json')).read_text())
evidence = episode / 'evidence'
frames = evidence / 'final-frames'
frames.mkdir(exist_ok=True)
probe = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(video)]))
stream = next(s for s in probe['streams'] if s['codec_type'] == 'video')
assert (stream['width'], stream['height'], stream['r_frame_rate']) == (1280, 720, '24/1')
assert abs(float(probe['format']['duration']) - timing['duration']) < .1
if dubbed:
    # 配音版额外核对旁白母带：它和时间轴必须同源，否则声画会整体错位。
    narration = episode / 'assets' / 'narration-dubbed.wav'
    assert narration.exists(), '配音版缺少 assets/narration-dubbed.wav'
    narr_dur = float(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(narration)]).strip())
    assert abs(narr_dur - timing['duration']) < .1, \
        f'旁白 {narr_dur:.3f}s 与时间轴 {timing["duration"]:.3f}s 不一致'
assert int(stream['nb_frames']) == timing['duration'] * 24
subprocess.run(['ffmpeg', '-v', 'error', '-i', str(video), '-f', 'null', '-'], check=True, capture_output=True)
# 字幕唯一性：成片已经把字幕烧进画面，任何第二层字幕都会叠成双字幕。
# 播放器按同名规则自动加载同目录的 <video>.srt，所以既查内嵌轨，也查同目录外挂文件。
# SRT 归 assets/，见 tools/prepare-silent.mjs 的注释。
subtitle_streams = [s for s in probe['streams'] if s['codec_type'] == 'subtitle']
assert not subtitle_streams, f'MP4 内嵌字幕轨，会与烧录字幕叠成双字幕: {subtitle_streams}'
siblings = sorted(p.name for p in video.parent.iterdir() if p.suffix.lower() in ('.srt', '.ass', '.ssa', '.vtt'))
assert not siblings, f'成片同目录存在外挂字幕，播放器会自动加载造成双字幕: {siblings}'
times = [2.5] + [s['events'][2]['start'] + 2 for s in timing['scenes']] + [timing['duration'] - 2]
for i, at in enumerate(times):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(at), '-i', str(video), '-frames:v', '1', str(frames / f'{i:02d}.png')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '1', '-i', str(frames / '%02d.png'), '-vf', f'scale=480:270,tile=3x{(len(times)+2)//3}:margin=10:padding=10:color=0xf0f0e8', '-frames:v', '1', str(evidence / 'final-contact-sheet.jpg')], check=True)
report = {'video': str(video.relative_to(root)), 'durationSeconds': float(probe['format']['duration']), 'width': stream['width'], 'height': stream['height'], 'fps': stream['r_frame_rate'], 'frames': int(stream['nb_frames']), 'codec': stream['codec_name'], 'decode': 'passed', 'sampleTimes': times, 'audioStreams': sum(s['codec_type'] == 'audio' for s in probe['streams']), 'subtitleStreams': 0, 'siblingSubtitles': [], 'narration': dubbed, 'timing': ('real narration timeline' if dubbed else 'provisional reading schedule'), 'bytes': video.stat().st_size}
(evidence / 'media-validation.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
print(json.dumps(report, ensure_ascii=False))