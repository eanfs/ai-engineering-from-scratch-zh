"""Export accepted Hypit speech outputs, measure and assemble the revised film."""
from concurrent.futures import ThreadPoolExecutor
import json
import math
from pathlib import Path
import re
import subprocess
import sys
import wave

ROOT = Path(__file__).parent
BUILD = sys.argv[1]
CLI = '/Users/lirichen/Work/GithubRepo/hypit/bin/hypit.mjs'
SCENES = json.loads((ROOT / 'lesson.json').read_text())
ASSETS = ROOT / 'assets/qwen'
ASSETS.mkdir(exist_ok=True)


def export(item):
    scene, beat = item
    output = f'voice-{scene["id"]}-{beat}.audio'
    path = ASSETS / f'{scene["id"]}-{beat}.wav'
    receipt = path.with_suffix('.build')
    if not path.exists() or not receipt.exists() or receipt.read_text() != BUILD:
        subprocess.run(['node', CLI, 'get', BUILD, '--output', output, '--to', str(path)], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
        receipt.write_text(BUILD)
    with wave.open(str(path), 'rb') as wav:
        if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) != (1, 2, 24000):
            raise ValueError(f'Unexpected audio format: {path}')
        if wav.getnframes() == 0:
            raise ValueError(f'Empty audio: {path}')
    return path


with ThreadPoolExecutor(max_workers=3) as pool:
    list(pool.map(export, [(scene, beat) for scene in SCENES for beat in range(3)]))

rate = 24000
cursor = 0
chunks = []
events = []
for i, scene in enumerate(SCENES):
    scene['start'] = cursor / rate
    scene['events'] = []
    for beat, line in enumerate(scene['lines']):
        path = ASSETS / f'{scene["id"]}-{beat}.wav'
        with wave.open(str(path), 'rb') as wav:
            frames = wav.getnframes()
            audio = wav.readframes(frames)
        event = {'id': f'{scene["id"]}-{beat}', 'scene': i, 'beat': beat, 'start': cursor/rate, 'end': (cursor+frames)/rate, 'text': line}
        events.append(event)
        scene['events'].append(event)
        chunks.append(audio)
        cursor += frames
        silence = round(rate * (1.1 if beat == 2 else .55))
        chunks.append(bytes(silence*2))
        cursor += silence
    scene['end'] = cursor / rate
duration = math.ceil(cursor / rate * 24) / 24
chunks.append(bytes((round(duration*rate)-cursor)*2))
with wave.open(str(ROOT/'assets/narration-qwen.wav'), 'wb') as wav:
    wav.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
    wav.writeframes(b''.join(chunks))
timing = {'duration': duration, 'voice_build': BUILD, 'voice': 'Serena', 'model': 'Qwen3-TTS-1.7B-CustomVoice', 'scenes': SCENES, 'events': events}
(ROOT/'timing-qwen.json').write_text(json.dumps(timing, ensure_ascii=False, indent=2)+'\n')


def stamp(seconds):
    ms = round(seconds * 1000)
    return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'


(ROOT/'assets/subtitles-qwen.srt').write_text('\n\n'.join(f'{i+1}\n{stamp(e["start"])} --> {stamp(e["end"])}\n{e["text"]}' for i,e in enumerate(events))+'\n')
source = (ROOT/'authors/main.svml').read_text().replace('../assets/narration.wav', '../assets/narration-qwen.wav')
source = re.sub(r'(<time:Timeline[^>]* end=")\d+f', lambda m: m[1]+str(round(duration*24))+'f', source)
for event in events:
    pattern = r'(<board:Event id="'+re.escape(event['id'])+r'"[^>]* at=")\d+f'
    source, count = re.subn(pattern, lambda m: m[1]+str(round(event['start']*24))+'f', source)
    if count != 1:
        raise ValueError(f'Expected one authored event for {event["id"]}')
(ROOT/'authors/main-qwen.svml').write_text(source)
(ROOT/'runs/final-qwen.svrun').write_text('<?svml using="@hypit/run-markup@1"?>\n<svrun version="1"><author source="../authors/main-qwen.svml"/><target output="final.video"/></svrun>\n')
(ROOT/'TIMELINE-QWEN.md').write_text('# Qwen Serena 时间线\n\n'+'\n'.join(f'{s["start"]:.3f}–{s["end"]:.3f} 秒：{s["title"]}' for s in SCENES)+'\n\n36 段远程合成 WAV 实测定位句首事件；24 fps 四舍五入。字幕覆盖每段音频，非词级强制对齐。\n')
print(json.dumps({'segments': len(events), 'duration': duration, 'frames': round(duration*24), 'voice_build': BUILD}, ensure_ascii=False))
