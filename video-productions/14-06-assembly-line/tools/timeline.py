"""One timeline for picture, sound and subtitles (14-06 工具调用流水线).
Reads voice/out/dur.json and places every narration line at its planned start; writes
  timeline.json  {dur, vo: {id: [t0, t1]}, subs: [{t0, t1, zh, n}]}  (read by the page and mix.py)
  ../14-06-assembly-line.srt  (Chinese subtitles)
Rules: each cue >= 1.8 s and >= its spoken length + 0.6 s, never past the next line.
"""
import json, os
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VO = os.path.join(HERE, 'voice', 'out')
dur = json.load(open(os.path.join(VO, 'dur.json')))
lines = {l['id']: l['text'] for l in json.load(open(os.path.join(HERE, 'voice', 'lines.json')))}
# planned starts (s) and the station number on the ticket (0 = clock)
PLAN = [('v01', 0.8, 0), ('v02', 6.4, 0), ('v03', 12.2, 2), ('v04', 17.0, 2), ('v05', 22.6, 2),
        ('v06', 27.6, 3), ('v07', 32.6, 3), ('v08', 37.2, 4), ('v09', 44.8, 4), ('v10', 50.6, 4),
        ('v11', 56.8, 3), ('v12', 63.6, 0)]
DUR = 72.0
vo, subs = {}, []
for i, (sid, t0, n) in enumerate(PLAN):
    t1 = t0 + dur[sid]
    vo[sid] = [round(t0, 3), round(t1, 3)]
    nxt = PLAN[i + 1][1] if i + 1 < len(PLAN) else DUR
    t1s = min(max(t1 + 0.55, t0 + 1.8), nxt - 0.12)
    subs.append({'t0': round(t0 - 0.12, 3), 't1': round(t1s, 3), 'zh': lines[sid], 'n': n})
for i in range(1, len(subs)):
    assert subs[i]['t0'] >= subs[i - 1]['t1'] - 1e-6, ('overlap', subs[i - 1], subs[i])
for s in subs: assert s['t1'] - s['t0'] >= 1.8 - 1e-6, s
json.dump({'dur': DUR, 'vo': vo, 'subs': subs}, open(os.path.join(HERE, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
def ts(x):
    ms = int(round(x * 1000))
    return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'
with open(os.path.join(HERE, '14-06-assembly-line.srt'), 'w') as f:
    for i, s in enumerate(subs, 1):
        f.write(f"{i}\n{ts(s['t0'])} --> {ts(s['t1'])}\n{s['zh']}\n\n")
print('cues', len(subs), 'last ends', subs[-1]['t1'], 'film', DUR)