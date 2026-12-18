"""14-06 工具调用流水线 · score + foley + narration -> out/mix.wav
Reads cues.json, timeline.json and voice/out/*.wav. Run from anywhere with the library venv:
  .venv/bin/python <project>/mix.py
Synthesised score (no sample downloads): a 120 BPM factory march that follows the sections.
"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or '/Users/lirichen/lemo-opuscar'
sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, bp, lp, hp, compress, limit, noise, t_, norm
from core.audio import sfx as X
import soxr

K = json.load(open(os.path.join(HERE, 'cues.json')))
T = json.load(open(os.path.join(HERE, 'timeline.json')))
DUR = K['dur']; N = int(DUR * SR)
B = 0.5                       # one beat at 120 BPM
music = np.zeros((N, 2), np.float32)
fx = np.zeros((N, 2), np.float32)

def put(buf, x, at, gain=1.0, pan=0.0):
    add(buf, x, at, gain, pan)

def tone(f, d, kind='saw', a=.005, r=.08, vib=0.0):
    tt = t_(d); f = np.full(len(tt), float(f)) * (1 + vib * np.sin(2*np.pi*5.2*tt))
    ph = 2*np.pi*np.cumsum(f)/SR
    if kind == 'saw': y = 2*((ph/(2*np.pi)) % 1) - 1
    elif kind == 'square': y = np.sign(np.sin(ph))
    elif kind == 'tri': y = 2*np.abs(2*((ph/(2*np.pi)) % 1) - 1) - 1
    else: y = np.sin(ph)
    e = np.minimum(1, tt/a) * np.minimum(1, (d-tt)/r)
    return y * e

def kick(v=1.0):
    d=.22; tt=t_(d); y=np.sin(2*np.pi*np.cumsum(120*np.exp(-tt*18)+42)/SR)*np.exp(-tt*16)
    return norm(y + lp(noise(d), 200)*np.exp(-tt*40)*.4)*v

def wood(v=1.0, f=940):
    d=.07; tt=t_(d); return norm(np.sin(2*np.pi*f*tt)*np.exp(-tt*60) + hp(noise(d),3000)*np.exp(-tt*180)*.6)*v

def hat(v=1.0):
    d=.045; return hp(noise(d), 7000)*np.exp(-t_(d)*70)*v*.5

def bell(v=1.0, f=1318):
    d=1.2; tt=t_(d); return norm(sum(a*np.sin(2*np.pi*f*m*tt)*np.exp(-tt*tau) for m,a,tau in [(1,1,.7),(2.01,.5,.4),(3.02,.25,.2)]))*v

def clank(v=1.0, f=210):
    d=.5; tt=t_(d); return norm(sum(a*np.sin(2*np.pi*f*m*tt + m)*np.exp(-tt*(5+m)) for m,a in [(1,1),(2.4,.6),(4.7,.35),(7.1,.2)]) + hp(noise(d),2500)*np.exp(-tt*40)*.3)*v

# ---------- harmony: one root per 2 s bar ----------
# C minor-ish industrial march, lifting to D major for the sandbox and back to C for the end
ROOTS = []
def root_of(bar):
    # sections: 0-6 intro, 6-12 title, 12-20 catalog, 20-30 validate, 30-36 reject, 36-44 sandbox, 44-50 pack, 50-56 parallel, 56-64 retry, 64-72 qc
    if bar < 3: return 'C2'
    if bar < 6: return 'C2' if bar % 2 == 0 else 'G2'
    if bar < 10: return ['F2','C3','G2','C3'][bar % 4]
    if bar < 15: return ['A1','E2','F2','G2'][bar % 4]
    if bar < 18: return 'D2' if bar % 2 == 0 else 'A2'
    if bar < 22: return ['D2','F2','G2','A2'][bar % 4]
    if bar < 25: return ['F2','C3','D2','A2'][bar % 4]
    if bar < 28: return ['G2','D3','A2','E3'][bar % 4]
    if bar < 32: return ['C3','G2','A2','F2'][bar % 4]
    return ['C2','G2','A2','G2'][bar % 4]

NOTE = {'C2':65.4,'D2':73.4,'E2':82.4,'F2':87.3,'G2':98.0,'A1':55.0,'A2':110.0,'C3':130.8,'D3':146.8,'E3':164.8,'G3':196.0}

# ---------- march ----------
nbar = int(DUR // 2) + 1
for bar in range(nbar):
    t0 = bar*2.0; r = NOTE[root_of(bar)]
    if bar < 3:
        # intro: clock pulse and a low drone
        for k in range(4): put(music, wood(.25, 1200), t0 + k*.5, .25, -.2)
        put(music, tone(r/2, 2.0, 'sine', .2, .4), t0, .18, 0)
        continue
    if 30 <= t0 < 36:
        # the rejected section: sparse and low
        put(music, tone(r/2, 2.0, 'sine', .1, .5), t0, .22, 0)
        put(music, clank(.35, 160), t0, .3, .2)
        if t0 >= 32: put(music, tone(r, 2.0, 'tri', .1, .3), t0, .12, -.2)
        continue
    # bass ostinato: 8 eighth notes
    for k in range(8):
        f = r * (1 if k % 4 in (0,1,3) else 1.5)
        put(music, tone(f, .21, 'saw', .004, .05), t0 + k*.25, .20 if k%2 else .26, 0)
    # low pulse
    for k in range(4): put(music, tone(r/2, .24, 'tri', .01, .1), t0+k*.5, .22, 0)
    # percussion
    put(music, kick(.9), t0, .5, 0); put(music, kick(.5), t0+1.0, .3, 0)
    for k in range(4): put(music, wood(.4, 1050 if k%2 else 820), t0+k*.5, .28, .35)
    for k in range(8): put(music, hat(.18 if k%2 else .28), t0+k*.25, .18, .45)
    # melody every other bar
    if bar % 2 == 0:
        m = [0,3,5,7,5,3,2,0]
        for k, deg in enumerate(m):
            f = r*2*2**(deg/12)
            put(music, tone(f, .2, 'square', .005, .06, .02), t0 + k*.25, .12, -.35)
    # bell on section starts
    if t0 in (6,12,20,36,44,50,56,64): put(music, bell(.5, 1568), t0, .3, .3)

# ---------- foley ----------
def at(sec, fn, t, gain=1.0, pan=0.0): put(fx, fn, t, gain, pan)
# hook: tube pop, envelope
at('', X.pop(.7), .4, .5, -.3); at('', X.thump(.5, 120), .55, .5, -.3)
# title sign chains
for k in range(10): at('', X.click(1.6, .4), 5.85 + k*.05, .2, -.4)
at('', X.thump(1.0, 80), 6.1, .7, -.4); at('', X.clack(1.0,.7), 6.1, .4, -.4)
# office: pen, stamps
for k in range(8): at('', X.step(.3), 10.0 + k*.55, .18, .1)
at('', X.clack(1.2,.6), 12.0, .35, -.2)
# catalog: card pulls
for k in range(5): at('', X.step(.4), 13.5 + k*.8, .2, -.1)
at('', X.whoosh(.5,.5), 16.2, .3, .3); at('', X.thump(.5,90), 17.0, .4, .3)
# validation: rollers, stamps, relay
for k in range(18): at('', X.click(1.4, .4), 20.5 + k*.42, .16, -.2)
at('', X.clack(1.4,.8), 22.4, .4, -.1); at('', X.thump(.6,110), 22.4, .35, -.1)
at('', X.clack(1.0,.8), 26.8, .45, .2); at('', X.thump(.8,70), 27.0, .5, .2)
# printer + red pipe
for k in range(16): at('', X.click(1.8,.5), 28.2 + k*.22, .18, .3)
at('', X.rumble(6.0,.7), 30.0, .4, -.2)
# sandbox: press
for k in range(4): at('', X.thump(1.0, 55), 38.0 + k*1.9, .6, 0)
at('', X.clack(.8, 180), 39.6, .4, .1); at('', X.clack(.6, 240), 41.5, .35, .2)
# packing + return pipe
at('', X.clack(1.2,.6), 45.0, .35, .1); at('', X.pop(.5), 45.3, .3, .1)
at('', X.whoosh(1.2,.8), 46.2, .35, -.2)
for k in range(14): at('', X.click(2.2,.35), 47.0 + k*.2, .12, -.3)
# parallel: three lanes
for i in range(3): at('', X.click(1.2+i*.3,.6), 50.5 + i*.7, .3, -.3+i*.3)
for i in range(3): at('', X.clack(1.0+i*.2,.6), 53.0 + i*.5, .3, -.2+i*.2)
# retry: relay, stamp, second pass
at('', X.click(1.0,.8), 56.6, .4, .2); at('', X.clack(1.6,.8), 57.6, .45, .2)
for k in range(10): at('', X.click(1.5,.4), 59.0 + k*.3, .15, .1)
at('', X.ding(.5), 62.4, .4, .2)
# QC wall: five bars, three tags
for k in range(5): at('', X.thump(.6, 90+k*14), 64.5 + k*.55, .4, .2)
for k in range(3): at('', X.clack(1.0+k*.2,.8), 66.5 + k*.8, .5, -.2)
at('', X.ding(.7), 68.4, .45, .3)
# end pull-back
at('', X.whoosh(2.2,.7), 69.5, .35, 0)

# ---------- narration ----------
voice = np.zeros(N)
for sid, (a, b) in T['vo'].items():
    x, sr = sf.read(os.path.join(HERE, 'voice', 'out', sid + '.wav'))
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = soxr.resample(x, sr, SR)
    i0 = int(a*SR); x = x[:N-i0]; voice[i0:i0+len(x)] += x
voice = hp(voice, 80)
voice = compress(voice, thr=.12, ratio=3.0, att=.003, rel=.12)
env = np.convolve(np.abs(voice), np.ones(int(.05*SR))/int(.05*SR), 'same')
env = np.clip(env/(np.percentile(env[env>1e-4], 70)+1e-9), 0, 1)
env = np.convolve(env, np.ones(int(.25*SR))/int(.25*SR), 'same')

# duck the music under the voice, lift it in the gaps
mid = np.stack([bp(music[:,c], 300, 4000, 2) for c in (0,1)], 1); rest = music - mid
music = rest + mid*(1-.55*env)[:,None]
vst = np.stack([voice, voice], 1); vmask = env > .5
m_rms = float(np.sqrt(np.mean(music[vmask]**2))); v_rms = float(np.sqrt(np.mean(vst[vmask]**2)))
g_music = (v_rms/m_rms) * 10**(-10.0/20)
f_rms = float(np.sqrt(np.mean(fx[np.abs(fx).max(1)>1e-3]**2)+1e-9))
g_fx = (v_rms/f_rms) * 10**(-9.0/20)
music = music * (1 + .6*(1-env))[:,None]
mix = vst + music*g_music + fx*g_fx
mix = np.stack([compress(mix[:,c], thr=.5, ratio=2.0) for c in (0,1)], 1)
nf = int(.8*SR); fade = np.ones(N); fade[-nf:] = np.linspace(1,0,nf)**1.5
mix = mix*fade[:,None]
mix = mix/np.abs(mix).max()*.89
mix = np.stack([limit(mix[:,c], ceil=.4) for c in (0,1)], 1)
mix = mix/np.abs(mix).max()*.89
os.makedirs(os.path.join(HERE,'out'), exist_ok=True)
sf.write(os.path.join(HERE,'out','mix.wav'), mix.astype(np.float32), SR)
db = lambda x: 20*np.log10(np.sqrt(np.mean(x**2))+1e-12)
print('voice', round(db(vst[vmask]),1), 'music', round(db(music*g_music),1), 'fx', round(db(fx*g_fx),1), 'mix', round(db(mix),1), 'ok', mix.shape)