"""14-07 记忆的换页 · chalk foley + sparse score + MiniMax narration -> out/mix.wav
Reads events.json (from the page) and voice/out/*.wav. Run with the library venv:
  .venv/bin/python <project>/mix.py
The score is synthesised (plucked strings, marimba, bass); the chalk grains come from
foley/lib, cut from the CC0 / CC BY recordings listed in CREDITS.
"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or '/Users/lirichen/lemo-opuscar'
sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, bp, lp, hp, compress, limit, noise, t_, norm

EV = json.load(open(os.path.join(HERE, 'events.json')))
DUR = EV['dur']; N = int(DUR * SR)
GRAINS = json.load(open(os.path.join(HERE, 'foley/lib/index.json')))
gcache = {}
def grain(g):
    if g['file'] not in gcache:
        x, sr = sf.read(os.path.join(HERE, 'foley/lib', g['file']), dtype='float32')
        if x.ndim > 1: x = x.mean(1)
        gcache[g['file']] = x
    return gcache[g['file']]

fx = np.zeros((N, 2), np.float32)
def put(buf, x, at, gain=1.0, pan=0.0):
    add(buf, x, at, gain, pan)

# ---------- chalk: a grain chain per stroke ----------
strokes = [g for g in GRAINS if g['kind'] == 'stroke']
taps = [g for g in GRAINS if g['kind'] == 'tap']
rng = np.random.default_rng(7)
for e in EV['ev']:
    if e['type'] != 'chalk': continue
    d = max(.03, e['d']); at = e['t']; lvl = float(np.clip((e['len'] / 260) ** .6, .25, 1.6)) * (.05 if e.get('big') else .048)
    col = e.get('color', 'white')
    # one tap as the chalk lands
    g0 = taps[int(rng.integers(len(taps)))]
    put(fx, grain(g0), at, lvl * .7, e.get('pan', 0))
    # strokes covering the duration
    s = at + .012
    while s < at + d - .01:
        g = strokes[int(rng.integers(len(strokes)))]
        x = grain(g).copy()
        if col in ('orange', 'kid'): x = lp(x, 3800)
        put(fx, x, s, lvl, e.get('pan', 0))
        s += g['dur'] * .55

# ---------- board actions ----------
for e in EV['ev']:
    if e['type'] == 'wipe':
        d = e.get('d', .8); x = lp(noise(d), 1800) * np.hanning(int(d * SR))
        put(fx, norm(x) * .6, e['t'], .35, -.2)
    elif e['type'] == 'slide':
        d = e.get('d', 1.0); tt = t_(d)
        x = lp(noise(d), 220) * (.5 + .5 * np.sin(2 * np.pi * 9 * tt)) * np.hanning(len(tt))
        put(fx, norm(x) * .7, e['t'], .5, .2)
        put(fx, np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 6) * .5, e['t'] + d, .5, .2)
    elif e['type'] == 'drawer':
        d = .3; x = lp(noise(d), 500) * np.exp(-t_(d) * 18)
        put(fx, norm(x), e['t'], .5, .1)
    elif e['type'] == 'loop':
        d = 1.2; tt = t_(d); x = (np.sin(2 * np.pi * 1318 * tt) + .5 * np.sin(2 * np.pi * 2637 * tt)) * np.exp(-tt * 3)
        put(fx, norm(x), e['t'], .25, .3)

# ---------- score: sparse plucked strings, marimba, pizzicato bass ----------
music = np.zeros((N, 2), np.float32)
def pluck(f, d, v=1.0, bright=1.0):
    tt = t_(d); y = 0
    for n in range(1, 9): y = y + (1 / n) * bright ** (n - 1) * np.sin(2 * np.pi * f * n * tt) * np.exp(-tt * (1.8 + n * 1.1))
    return norm(y) * v
def marimba(f, d=.6, v=1.0):
    tt = t_(d); return norm(np.sin(2 * np.pi * f * tt) * np.exp(-tt * 7) + .35 * np.sin(2 * np.pi * f * 4 * tt) * np.exp(-tt * 22)) * v
def bass(f, d=1.2, v=1.0):
    tt = t_(d); return norm(np.sin(2 * np.pi * f * tt) * np.exp(-tt * 2.2) + .3 * np.sin(2 * np.pi * f * 2 * tt) * np.exp(-tt * 3)) * v

NOTE = {'C2': 65.4, 'D2': 73.4, 'E2': 82.4, 'F2': 87.3, 'G2': 98.0, 'A2': 110.0, 'C3': 130.8, 'D3': 146.8, 'E3': 164.8, 'F3': 174.6, 'G3': 196.0, 'A3': 220.0, 'C4': 261.6, 'D4': 293.7, 'E4': 329.6, 'F4': 349.2, 'G4': 392.0, 'A4': 440.0, 'C5': 523.3, 'D5': 587.3, 'E5': 659.3, 'G5': 784.0, 'A5': 880.0}
# (start, end, bass root, arpeggio notes, density)
SEC = [
  (0.0, 11.0, 'D2', ['D4', 'A4', 'F4'], 2.0),
  (11.0, 27.0, 'A2', ['A3', 'E4', 'C4'], 2.0),
  (27.0, 37.0, 'D2', ['D4', 'F4', 'A4', 'D5'], 1.0),
  (37.0, 46.0, 'F2', ['F4', 'A4', 'C5', 'F4'], 1.0),
  (46.0, DUR, 'D2', ['D4', 'A4', 'F4', 'D5'], 2.0),
]
for a, b, root, arp, dens in SEC:
    t = a; k = 0
    while t < b - .05:
        if k % 4 == 0: put(music, bass(NOTE[root], 1.4, .5), t, .5, 0)
        put(music, pluck(NOTE[arp[k % len(arp)]], .9, .32, .8), t + .02, .35, -.25 + .15 * (k % 3))
        if k % 2 == 0: put(music, marimba(NOTE[arp[(k + 1) % len(arp)]] * 2, .5, .25), t + dens / 2, .3, .25)
        t += dens; k += 1
# final chord
for f in ['D3', 'A3', 'D4', 'F4']: put(music, pluck(NOTE[f], 3.5, .4, .7), 46.2, .3, 0)

# ---------- narration ----------
voice = np.zeros(N)
for e in EV['ev']:
    if e['type'] != 'vo': continue
    x, sr = sf.read(os.path.join(HERE, 'voice/out', e['id'] + '.wav'), dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: raise SystemExit('voice must be 48 kHz: ' + e['id'])
    i0 = int(e['t'] * SR); x = x[:N - i0]; voice[i0:i0 + len(x)] += x
voice = hp(voice, 80)
voice = compress(voice, thr=.12, ratio=3.0, att=.003, rel=.12)
env = np.convolve(np.abs(voice), np.ones(int(.05 * SR)) / int(.05 * SR), 'same')
env = np.clip(env / (np.percentile(env[env > 1e-4], 70) + 1e-9), 0, 1)
env = np.convolve(env, np.ones(int(.25 * SR)) / int(.25 * SR), 'same')

# music ducks under the voice; comes up in the gaps
mid = np.stack([bp(music[:, c], 300, 4000, 2) for c in (0, 1)], 1); rest = music - mid
music = rest + mid * (1 - .55 * env)[:, None]
vst = np.stack([voice, voice], 1); vmask = env > .5
m_rms = float(np.sqrt(np.mean(music[vmask] ** 2))); v_rms = float(np.sqrt(np.mean(vst[vmask] ** 2)))
g_music = (v_rms / m_rms) * 10 ** (-16.0 / 20)
f_rms = float(np.sqrt(np.mean(fx[np.abs(fx).max(1) > 1e-3] ** 2) + 1e-9))
g_fx = (v_rms / f_rms) * 10 ** (-7.0 / 20)
music = music * (1 + .6 * (1 - env))[:, None]
mix = vst + music * g_music + fx * g_fx
mix = np.stack([compress(mix[:, c], thr=.5, ratio=2.0) for c in (0, 1)], 1)
nf = int(.8 * SR); fade = np.ones(N); fade[-nf:] = np.linspace(1, 0, nf) ** 1.5
mix = mix * fade[:, None]
mix = mix / np.abs(mix).max() * .89
mix = np.stack([limit(mix[:, c], ceil=.4) for c in (0, 1)], 1)
mix = mix / np.abs(mix).max() * .89
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
print('voice', round(db(vst[vmask]), 1), 'music', round(db(music * g_music), 1), 'fx', round(db(fx * g_fx), 1), 'mix', round(db(mix), 1), 'ok', mix.shape)