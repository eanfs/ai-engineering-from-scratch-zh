"""Sound for 14-05 Self-Refine 与 CRITIC (94 s): Mandarin narration + pen foley + an original score in D major.

Inputs (all in this folder): timeline.json (narration starts and subtitle cues), voice/out/v01..v18.wav (edge-tts),
events.json (one event per stroke + the story cues, exported from index.html).
Output: out/mix.wav (48 kHz stereo). Run from the library root:
  LIB=/path/to/lemo-opuscar .venv/bin/python <project>/mix.py
"""
import json, os, sys
import numpy as np, soundfile as sf, soxr

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or '/Users/lirichen/lemo-opuscar'
sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh

TL = json.load(open(os.path.join(HERE, 'timeline.json')))
EVJ = json.load(open(os.path.join(HERE, 'events.json')))
DUR = float(TL['dur']); N = int(DUR * SR); EV = EVJ['ev']
CUE = {e['name']: e['t'] for e in EV if e['type'] == 'cue'}
rng = np.random.default_rng(1405)
tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12))
db = lambda x: 20 * np.log10(x + 1e-12)


def smooth(x, sec):
    k = max(1, int(sec * SR)); return np.convolve(x, np.ones(k) / k, 'same')


# ---------------- voice ----------------
vo = np.zeros(N); vmask = np.zeros(N)
for L in TL['lines']:
    for p in L['parts']:
        x, sr = sf.read(os.path.join(HERE, 'voice', 'out', p['id'] + '.wav'), dtype='float32')
        if x.ndim > 1: x = x.mean(1)
        if sr != SR: x = soxr.resample(x, sr, SR)
        i = int(p['t'] * SR); n = min(len(x), N - i); vo[i:i + n] += x[:n]; vmask[i:i + n] = 1
vo = hp(vo, 90)
vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
duck = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15)   # 1 while speaking, eased edges


# ---------------- pen foley (driven by the strokes on screen) ----------------
def activity(kind):
    a = np.zeros(N); pw = np.zeros(N)
    for e in EV:
        if e['type'] != kind: continue
        i0 = int(e['t'] * SR); i1 = min(N, int((e['t'] + max(e['d'], 0.03)) * SR))
        if i1 <= i0: continue
        n = i1 - i0; env = np.ones(n); r = min(n // 3, int(0.012 * SR))
        if r > 0: env[:r] = np.linspace(0, 1, r); env[-r:] = np.linspace(1, 0, r)
        a[i0:i1] += env; pw[i0:i1] += env * e.get('pan', 0)
    pan = np.where(a > 1e-6, pw / np.maximum(a, 1e-6), 0)
    return smooth(1 - np.exp(-a * 0.9), 0.02), smooth(pan, 0.02)


def scratch_noise(lo, hi, grain_hz, depth, seed):
    r = np.random.default_rng(seed); x = bp(r.standard_normal(N), lo, hi, 2)
    g = lp(np.abs(r.standard_normal(N)), grain_hz, 1); g = g / (np.percentile(g, 95) + 1e-9)
    return x * ((1 - depth) + depth * g)


def wobble(rate, seed):
    r = np.random.default_rng(seed)
    ph = np.cumsum(rate * (1 + 0.35 * lp(r.standard_normal(N), 3, 1) * 8) / SR) * 2 * np.pi
    return 0.55 + 0.45 * np.abs(np.sin(ph))


def pan_st(x, pan):
    th = (pan + 1) * np.pi / 4; return np.stack([x * np.cos(th), x * np.sin(th)], 1)


foley = np.zeros((N, 2))
for kind, (lo, hi, gh, dep, rate, pw, g, sd) in {
        'pen': (2400, 6500, 900, 0.85, 6, 1.0, 0.14, 1),
        'write': (2000, 6000, 700, 0.9, 11, 1.5, 0.17, 3),
        'marker': (700, 3200, 300, 0.6, 14, 2.0, 0.14, 5)}.items():
    lv, pn = activity(kind)
    foley += pan_st(scratch_noise(lo, hi, gh, dep, sd) * wobble(rate, sd + 1) ** pw * lv, pn * 0.6) * g
# nib touches where a stroke or a letter starts
for e in EV:
    if e['type'] in ('pen', 'write') and e['d'] >= 0.12:
        add(foley, hp(click(pitch=0.55 + rng.random() * 0.2, v=1.0), 1500) * 0.04, e['t'], 1.0, e.get('pan', 0) * 0.6)
foley *= (1 - 0.5 * duck)[:, None]                                   # pens step back under the voice
room = lp(rng.standard_normal(N), 500, 2) * 0.004
foley += np.stack([room, np.roll(room, 997)], 1)

# the rubber stamp lands (block 5)
d = 0.22; t_ = np.arange(int(d * SR)) / SR
thump = (np.sin(2 * np.pi * 82 * t_ * (1 - 1.6 * t_)) * np.exp(-t_ / 0.045) * 0.75
         + lp(rng.standard_normal(len(t_)), 900, 2) * np.exp(-t_ / 0.02) * 0.35)
add(foley, thump * 0.30, 64.02, 1.0, -0.05)

# camera moves made of paper and air (one per whip; a longer one for the final dive into the tag)
whips = [(3.68, 0.7, 0.07, 0.15), (8.32, 0.65, 0.055, 0.1), (16.48, 0.68, 0.055, -0.05), (25.42, 0.68, 0.055, 0.05),
         (36.52, 0.68, 0.055, -0.1), (47.52, 0.68, 0.055, 0.1), (56.42, 0.68, 0.055, -0.05), (72.38, 0.68, 0.055, 0.05)]
for tw, dw, g, pan in whips:
    add(foley, lp(whoosh(dw, 1.0), 2800) * g, tw, 1.0, pan)
add(foley, lp(whoosh(1.5, 1.0), 2200) * 0.09, CUE['dive'], 1.0, 0.0)          # the dive into the micro note
# the last nib rests after "verifier: ok"
add(foley, hp(click(pitch=0.6, v=1.0), 1500) * 0.05, CUE['micro'] + 1.46, 1.0, 0.0)

# ---------------- score: D major, 104 bpm, one chord per beat group, texture follows the page ----------------
B = 60.0 / 104
# chord tone sets [bass, low-mid, mid, upper, top]
D_ = [50, 57, 62, 66, 69]      # D  A  D  F# A
Bm = [47, 54, 59, 62, 66]      # B  F# B  D  F#
G_ = [43, 50, 55, 59, 62]      # G  D  G  B  D
A_ = [45, 52, 57, 61, 64]      # A  E  A  C# E
Em = [40, 47, 52, 55, 59]      # E  B  E  G  B

ev = []
def note(t, inst, pitch, dur, vel, pan, gain):
    ev.append((t, inst, pitch, dur, vel, pan, gain))


def groove(a, b, ns, tex='ostinato', volt=1.0):
    """One chord section: pulsing kalimba ostinato, marimba comping, pizzicato bass on 1 and 3."""
    nb = int(np.floor((b - a) / B + 1e-6))
    note(a, 'cellos_pizz', ns[0], 0.7, 0.5 * volt, -0.1, 0.8)
    for k in range(nb):
        t = a + k * B
        if k % 2 == 1:
            note(t, 'cellos_pizz', ns[0] + 7 if ns[0] + 7 < 54 else ns[0], 0.6, 0.34 * volt, -0.05, 0.55)
    hi = lambda p: p + 12 if p + 12 < 86 else p
    if tex == 'stuck':                       # block 4 left: the same four notes going round and round
        pat = [ns[3] + 12 if ns[3] + 12 < 86 else ns[3], ns[4], ns[3], ns[4], ns[3] + 12 if ns[3] + 12 < 86 else ns[3], ns[4], ns[3], ns[4]]
    else:
        pat = [hi(ns[3]), ns[4], hi(ns[3]), ns[4], hi(ns[2]), ns[4], ns[3], hi(ns[2])]
    for i in range(nb * 2):
        t = a + i * B / 2
        if t > b - 0.02: break
        v = 0.2 + 0.06 * (i % 4 == 0)
        if tex == 'soft': v *= 0.78
        note(t, 'kalimba', pat[i % 8], 0.5, v * volt, -0.28 + 0.16 * (i % 2), 0.55)
    for k in range(nb):
        t = a + k * B
        if t > b - 0.02: break
        if tex == 'soft':
            if k % 4 == 0:
                note(t, 'marimba', ns[1] + 12, 0.5, 0.2 * volt, 0.2, 0.42)
                note(t, 'marimba', ns[3], 0.5, 0.17 * volt, 0.24, 0.38)
        elif k % 2 == 0:
            note(t, 'marimba', ns[1] + 12 if ns[1] + 12 < 72 else ns[1], 0.4, 0.24 * volt, 0.2, 0.45)
            note(t, 'marimba', ns[3], 0.4, 0.2 * volt, 0.25, 0.4)
        else:
            note(t, 'marimba', ns[2] + 12 if ns[2] + 12 < 72 else ns[2], 0.4, 0.2 * volt, 0.18, 0.4)
    if tex in ('pad', 'bright', 'soft'):
        for j, p in enumerate([ns[2] + 12, ns[3] + 12, ns[4] + 12]):
            note(a + 0.05 * j, 'vibraphone', p, max(0.6, b - a - 0.1), 0.26 * volt, 0.25 - 0.12 * j, 0.5)


# 1. banner + title: a sparse kalimba arpeggio announces the question (music enters with the banner, 4.2 s)
a = CUE['music']
note(a, 'cellos_pizz', 50, 0.8, 0.5, -0.1, 0.8)
for i, p in enumerate([81, 78, 74, 81, 78, 86, 81]):
    note(a + 0.3 + i * B / 2, 'kalimba', p, 0.6, 0.26 - 0.012 * i, -0.25 + 0.08 * (i % 2), 0.6)
note(a + 0.3, 'marimba', 62, 0.5, 0.2, 0.22, 0.42)
note(a + 0.3 + B, 'marimba', 69, 0.5, 0.2, 0.24, 0.42)
note(a + 0.1, 'vibraphone', 74, 3.2, 0.24, 0.25, 0.5)

# 2-9. the six blocks of the page, each with its own chord colour
groove(CUE['s1'], CUE['s1'] + 4.1, D_, 'ostinato')
groove(CUE['s1'] + 4.1, CUE['s2'], Bm, 'ostinato')
groove(CUE['s2'], CUE['s2'] + 4.5, G_, 'soft')
groove(CUE['s2'] + 4.5, CUE['s3'], Em, 'soft')
groove(CUE['s3'], CUE['s3'] + 5.45, Bm, 'ostinato')
groove(CUE['s3'] + 5.45, CUE['s4'], A_, 'ostinato')
groove(CUE['s4'], CUE['s4'] + 5.5, G_, 'stuck')
groove(CUE['s4'] + 5.5, CUE['s4r'], Em, 'stuck', 0.92)
groove(CUE['s4r'], CUE['s4r'] + 4.45, Bm, 'ostinato', 1.05)
groove(CUE['s4r'] + 4.45, CUE['s5'], A_, 'ostinato', 1.05)
groove(CUE['s5'], CUE['s5'] + 6.0, D_, 'ostinato')
groove(CUE['s5'] + 6.0, CUE['s5'] + 11.0, Bm, 'soft')
groove(CUE['s5'] + 11.0, CUE['s6'], G_, 'ostinato')
groove(CUE['s6'], CUE['s6'] + 5.0, G_, 'pad')
groove(CUE['s6'] + 5.0, CUE['s6'] + 9.7, A_, 'pad')
groove(CUE['s6'] + 9.7, CUE['take'], Bm, 'bright', 0.95)
groove(CUE['take'], CUE['dive'], D_, 'bright', 1.08)

# small pings on the page's turning points (rounds caught, the check mark, the price tag)
for tp, p, v in [(CUE['s2'] + 0.15, 81, 0.2), (CUE['s3'] + 0.15, 74, 0.2), (CUE['s4'] + 0.15, 78, 0.2),
                 (48.85, 83, 0.26), (50.0, 86, 0.24), (51.7, 88, 0.3), (52.15, 90, 0.26), (52.55, 93, 0.22),
                 (CUE['s5'] + 0.15, 86, 0.2), (CUE['s6'] + 0.15, 86, 0.22), (CUE['take'] + 0.05, 90, 0.34),
                 (CUE['take'] + 0.75, 93, 0.28)]:
    note(tp, 'glockenspiel', p, 1.0, v, 0.3, 0.45)

# the dive: the music thins to a held bowed chord
for j, p in enumerate([74, 78, 81]):
    ev.append(dict(t=CUE['dive'] + 0.08 + 0.08 * j, inst='vibraphone_bowed', pitch=p, dur=2.2, vel=0.42, pan=-0.3 + 0.3 * j, gain=0.5, attack=0.45))
note(CUE['dive'], 'cellos_pizz', 50, 0.9, 0.42, -0.05, 0.8)

# the micro note: three quiet kalimba notes as the letters go down, then the closing chord
for i, p in enumerate([81, 86, 90]):
    note(CUE['micro'] + 0.06 + i * 0.46, 'kalimba', p, 0.9, 0.26, -0.2 + 0.2 * i, 0.6)
DONE = CUE['done']
for i, p in enumerate([62, 66, 69, 74, 78, 81]):
    note(DONE + i * 0.035, 'harp', p, 2.2, 0.58, -0.3 + 0.12 * i, 0.9)
note(DONE, 'vibraphone', 69, 2.2, 0.46, 0.0, 0.6)
note(DONE, 'vibraphone', 74, 2.2, 0.42, 0.1, 0.5)
note(DONE + 0.02, 'glockenspiel', 93, 1.8, 0.5, 0.2, 0.5)
note(DONE, 'cellos_pizz', 50, 1.5, 0.58, 0.0, 0.85)
note(DONE + 0.01, 'kalimba', 86, 1.2, 0.3, -0.2, 0.6)

S.seed(1405)
music = S.render(ev, dur=DUR + 3, master=False)[:N]
music = S.room(music, size=0.4, mix=0.2)
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1)   # ~ -4 dB where the voice lives
music *= (1 - 0.45 * duck)[:, None]                                                            # and ducks while she speaks
fade = np.clip((DUR - tt) / 0.9, 0, 1); music *= fade[:, None]

# ---------------- balance: voice ~10 dB above the music (RMS) ----------------
spk = vmask > 0
m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk])
vg = (m_rms * 10 ** (10 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'voice vs music (RMS while speaking): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB;'
      f' voice vs pens: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1)
mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
used = ['cellos_pizz', 'marimba', 'kalimba', 'glockenspiel', 'harp', 'vibraphone', 'vibraphone_bowed']
cr = S.credits(used)
open(os.path.join(HERE, 'out', 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
