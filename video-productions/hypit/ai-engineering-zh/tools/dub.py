#!/usr/bin/env python3
"""Dub a silent Hypit episode with TTS narration.

Usage:
    VOLC_TTS_TOKEN=... python3 tools/dub.py <slug> [--speed 1.15]        # 在线豆包（默认）
    COSY_TTS_TOKEN=... python3 tools/dub.py <slug> --backend cosy        # 内网 CosyVoice 3
    python3 tools/dub.py <slug> --backend edge                            # 微软 Edge TTS（无需凭证）
    MINIMAX_TTS_TOKEN=... python3 tools/dub.py <slug> --backend minimax   # MiniMax speech-02-hd

Per lesson line: synthesise one clip (cached in tools/tts-cache/<backend>-<voice>/),
measure real duration, then write:
  - timing-dubbed.json       (same schema as timing-silent.json)
  - assets/narration-dubbed.wav   (5 s opening + lines + gaps + 8 s tail)
  - authors/dubbed.svml      (silent.svml + audio wiring + real at= frames)
  - runs/dubbed.svrun
  - assets/subtitles-dubbed.srt
Timing constants mirror tools/prepare-silent.mjs (fps 24, opening 5, tail 8,
scene gap 0.65); the fixed silent targets are dropped because real speech drives
the timeline now.

SRT 必须落在 assets/，**不能落在 output/**：成片已把字幕烧进画面，而同名的
<slug>-dubbed.srt 会被播放器当外挂字幕自动挂上，结果是双字幕。见 AGENTS.md
的「字幕唯一性」。验收脚本会断言这条。
"""
import hashlib
import json
import os
import re
import subprocess
import sys
import wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from volc_tts import VolcTTS  # noqa: E402
from cosy_tts import CosyTTS  # noqa: E402
from edge_tts import EdgeTTS  # noqa: E402
from minimax_tts import MinimaxTTS  # noqa: E402

ROOT = HERE.parent
RATE, FPS = 24000, 24
OPENING, TAIL, LINE_GAP, SCENE_GAP = 5.0, 8.0, 0.3, 0.65

# 后端差异只在这里：TTS 类、默认音色、缓存目录名、音频容器。
# 其余（计时、WAV 组装、svml、SRT）与后端无关。
BACKENDS = {
    'volc': {'cls': VolcTTS, 'voice': 'zh_female_cancan_mars_bigtts',
             'ext': 'mp3', 'mode': 'dubbed-volc-v1', 'label': '豆包语音'},
    'cosy': {'cls': CosyTTS, 'voice': 'default',
             'ext': 'wav', 'mode': 'dubbed-cosy-v1', 'label': 'CosyVoice 3（自建）'},
    'edge': {'cls': EdgeTTS, 'voice': 'zh-CN-XiaoxiaoNeural',
             'ext': 'mp3', 'mode': 'dubbed-edge-v1', 'label': '微软 Edge TTS'},
    'minimax': {'cls': MinimaxTTS, 'voice': 'Chinese (Mandarin)_News_Anchor',
                'ext': 'mp3', 'mode': 'dubbed-minimax-v1', 'label': 'MiniMax speech-02-hd'},
}


def dur_of(p):
    return float(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]).strip())


def pcm_of(p):
    return subprocess.check_output(
        ['ffmpeg', '-v', 'error', '-i', str(p), '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-'])


def xml(s):
    return (str(s).replace('&', '&amp;').replace('<', '&lt;')
            .replace('>', '&gt;').replace('"', '&quot;'))


CUE_LIMIT = 18


def wrap_cues(text, limit=CUE_LIMIT):
    """把一句旁白切成可读字幕条：数字与拉丁词不拆开，标点不落行首。"""
    units = re.findall(r'[A-Za-z0-9][A-Za-z0-9._%+\-]*|\s+|.', text)
    cues, cur = [], ''
    for unit in units:
        if unit.isspace():
            cur += unit
            continue
        closing = unit in '，。；：！？、'
        if cur and len(cur) + len(unit.strip()) > limit and not closing:
            cues.append(cur.strip())
            cur = unit
        elif closing and len(cur) >= limit + 2:
            cues.append(cur.strip())
            cur = unit
        else:
            cur += unit
    if cur.strip():
        cues.append(cur.strip())
    return [c for c in cues if c] or [text]


def main(slug, speed, backend='volc', loudnorm=None):
    cfg = BACKENDS[backend]
    episode = ROOT / 'episodes' / slug
    lesson = json.loads((episode / 'lesson.json').read_text(encoding='utf8'))
    voice = os.environ.get(f'{backend.upper()}_TTS_VOICE') or cfg['voice']
    tts = cfg['cls'](voice=voice, speed=speed)
    if backend == 'cosy':
        # 自建服务最常见的失败是"根本没起来"。先探一次，给出可执行的结论，
        # 而不是让 39 句各自重试三轮再抛 Connection refused。
        health = tts.health()
        if not health['ok']:
            sys.exit(f"CosyVoice 不可用：{health.get('hint') or health['body']}")
    # 缓存按后端隔离：同一个 slug 换后端重跑时不会误命中另一个后端的片段。
    cache = HERE / 'tts-cache' / f"{backend}-{voice}-s{speed}"
    cache.mkdir(parents=True, exist_ok=True)

    clips, durs = {}, {}
    for sc in lesson:
        for beat, ln in enumerate(sc['lines']):
            h = hashlib.sha1((backend + '|' + voice + '|' + str(speed) + '|' + ln).encode()).hexdigest()[:16]
            clip = cache / (h + '.' + cfg['ext'])
            if not clip.exists():
                for attempt in range(3):
                    try:
                        tts.synthesize(ln, clip)
                        break
                    except Exception as e:
                        if attempt == 2:
                            raise
                        print('retry after TTS error:', e, flush=True)
            clips[(sc['id'], beat)] = clip
            durs[(sc['id'], beat)] = dur_of(clip)
            print(f"{sc['id']}-{beat}: {durs[(sc['id'], beat)]:.2f}s", flush=True)

    cursor, events, scenes = OPENING, [], []
    for i, sc in enumerate(lesson):
        start = cursor
        local = []
        for beat, ln in enumerate(sc['lines']):
            d = durs[(sc['id'], beat)]
            ev = {'id': f"{sc['id']}-{beat}", 'scene': i, 'beat': beat, 'text': ln,
                  'start': round(cursor, 3), 'end': round(cursor + d, 3)}
            events.append(ev); local.append(ev)
            cursor += d + (LINE_GAP if beat < len(sc['lines']) - 1 else 0)
        scenes.append({**sc, 'start': round(start, 3), 'end': round(cursor, 3), 'events': local})
        if i < len(lesson) - 1:
            cursor += SCENE_GAP
    total = cursor + TAIL
    frames = round(total * FPS)
    total = frames / FPS

    (episode / 'timing-dubbed.json').write_text(json.dumps({
        'slug': slug, 'mode': cfg['mode'], 'provisional': False, 'fps': FPS,
        'duration': total, 'openingSeconds': OPENING, 'tailSeconds': TAIL,
        'timingBasis': f"{cfg['label']}实测时长（voice={voice}, speed={speed}）；事件与字幕与旁白同一时间轴。",
        'voice': voice, 'speed': speed, 'scenes': scenes, 'events': events,
    }, ensure_ascii=False, indent=2) + '\n', encoding='utf8')

    silence = lambda secs: bytes(int(round(secs * RATE)) * 2)
    parts = [silence(OPENING)]
    for i, sc in enumerate(lesson):
        for beat, ln in enumerate(sc['lines']):
            parts.append(pcm_of(clips[(sc['id'], beat)]))
            if beat < len(sc['lines']) - 1:
                parts.append(silence(LINE_GAP))
        if i < len(lesson) - 1:
            parts.append(silence(SCENE_GAP))
    parts.append(silence(TAIL))
    samples = frames * RATE // FPS  # 24000 Hz / 24 fps = 1000 samples per frame
    pcm = b''.join(parts)[:samples * 2].ljust(samples * 2, b'\0')
    with wave.open(str(episode / 'assets' / 'narration-dubbed.wav'), 'wb') as w:
        w.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        w.writeframes(pcm)
    if loudnorm:
        # 可选响度归一化：TTS 输出电平随音色波动（同一稿子女声 -19.7、男声 -23.6）。
        # 只改电平不改时长，播出时长与 timing 保持一致。
        raw = episode / 'assets' / 'narration-dubbed.wav'
        tmp = episode / 'assets' / '_loudnorm.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw),
                        '-af', f'loudnorm=I={loudnorm}:TP=-1.5:LRA=11',
                        '-ar', str(RATE), '-ac', '1', str(tmp)], check=True)
        with wave.open(str(tmp), 'rb') as r:
            data = r.readframes(samples)
        if len(data) < samples * 2:
            data = data.ljust(samples * 2, b'\x00')
        with wave.open(str(raw), 'wb') as w:
            w.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
            w.writeframes(data)
        tmp.unlink(missing_ok=True)
        print(f'loudnorm I={loudnorm} applied', flush=True)

    deck_title = subprocess.check_output(
        ['node', '--input-type=module', '-e',
         f"import {{deck}} from '{episode / 'deck.ts'}'; process.stdout.write(deck.title)"],
        cwd=ROOT, text=True)
    event_lines = chr(10).join(
        '<board:Event id="%s" scene="%s" beat="%d" at="%df" text="%s"/>' % (
            e['id'], lesson[e['scene']]['id'], e['beat'], round(e['start'] * FPS), xml(e['text']))
        for e in events)
    source = """<?svml using="@hypit/markup@1"?>
<svml>
<import as="time" from="@hypit/timeline-author@1"/>
<import as="spatial" from="@hypit/spatial@1"/>
<import as="fonts" from="@hypit/fonts-open@1"/>
<import as="media" from="@hypit/media@1"/>
<import as="pipeline" from="@hypit/media-pipeline@1"/>
<import as="audio" from="@hypit/audio-track@1"/>
<import as="film" from="@hypit/film@1"/>
<import as="render" from="@hypit/render-hyperframes@1"/>
<import as="board" from="@production/ep-@SLUG@@1"/>
<import as="look" source="./look.svs"/>
<time:Clock id="clock" frame-rate="@FPS@"/>
<time:Timeline id="program" clock={clock} end="@FRAMES@f"/>
<spatial:Canvas id="canvas" width="1280" height="720"/>
<fonts:Stack id="font" family="patrick-hand" weight="400" style="normal"><fonts:Fallback family="zcool-kuaile" weight="400" style="normal"/><fonts:Fallback family="noto-sans-sc" weight="400" style="normal"/></fonts:Stack>
<media:Audio id="narration" src="../assets/narration-dubbed.wav"/>
<pipeline:Normalize id="voice" source={narration} video="none" audio="default" span-authority="audio" clock={clock}/>
<audio:Track id="voice-track" timeline={program.timeline}><audio:Item source={voice.media} during="program" playback="once"/></audio:Track>
<board:Scene id="whiteboard" timeline={program.timeline} canvas={canvas} font={font} title="@TITLE@" during="program">
@EVENTS@
</board:Scene>
<film:Film id="main" canvas={canvas} timeline={program.timeline} appearance={look.film.main}><film:Track source={whiteboard.track}/><film:Track source={voice-track.audio}/></film:Film>
<render:Video id="final" composition={main.composition} timeline={program.timeline}/>
</svml>
"""
    for k, v in {'@SLUG@': slug, '@FPS@': str(FPS), '@FRAMES@': str(frames),
                 '@TITLE@': xml(deck_title), '@EVENTS@': event_lines}.items():
        source = source.replace(k, v)
    (episode / 'authors' / 'dubbed.svml').write_text(source, encoding='utf8')
    (episode / 'runs' / 'dubbed.svrun').write_text(
        '<?svml using="@hypit/run-markup@1"?>\n<svrun version="1"><author source="../authors/dubbed.svml"/>'
        '<target output="final.video"/></svrun>\n', encoding='utf8')

    def stamp(v):
        ms = round(v * 1000)
        return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
    srt, seq = [], 0
    for e in events:
        cues = wrap_cues(e['text'])
        cue_chars = sum(len(c) for c in cues) or 1
        t0 = e['start']
        span = e['end'] - e['start']
        for c in cues:
            seq += 1
            t1 = t0 + span * len(c) / cue_chars
            srt.append(f'{seq}\n{stamp(t0)} --> {stamp(t1)}\n{c}\n')
            t0 = t1
    (episode / 'assets' / 'subtitles-dubbed.srt').write_text('\n'.join(srt), encoding='utf8')
    print(json.dumps({'slug': slug, 'duration': total, 'frames': frames,
                      'events': len(events), 'voice': voice, 'speed': speed}))


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit('usage: python3 tools/dub.py <slug> [--speed 1.15] [--backend volc|cosy|edge|minimax]')
    slug = sys.argv[1]
    speed = float(sys.argv[sys.argv.index('--speed') + 1]) if '--speed' in sys.argv else 1.15
    backend = sys.argv[sys.argv.index('--backend') + 1] if '--backend' in sys.argv else 'volc'
    loudnorm = float(sys.argv[sys.argv.index('--loudnorm') + 1]) if '--loudnorm' in sys.argv else None
    if backend not in BACKENDS:
        sys.exit(f'unknown backend {backend!r}; expected one of {sorted(BACKENDS)}')
    main(slug, speed, backend, loudnorm)