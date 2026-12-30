"""Cue musik+SFX 'Warung yang Tidak Pernah Sepi' cara repo motion-hororku.
Drone rendah tanpa string/siulan tinggi, denting piring warung, jangkrik berhenti
mendadak, langkah, derit bangku, api, klimaks sepi + nada rendah.
Menulis work/music.wav dan work/sfx.wav (48 kHz stereo)."""
import json, re, numpy as np, wave, os
SR = 48000
s = open('episode/timing.js', encoding='utf-8').read()
L = json.loads(re.search(r'LINES = (\[.*\]);', s, re.S).group(1))
TOTAL = int(re.search(r'TOTAL = (\d+)', s).group(1))
N = int(TOTAL / 30 * SR) + SR
T = lambda fr: fr / 30.0
ls = lambda i: T(L[i]['s']); le = lambda i: T(L[i]['e'])
rng = np.random.default_rng(23)
music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
def env(n, a, r):
    e = np.ones(n); a = int(a * SR); r = int(r * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e
def lp(x, k):
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc += k * (x[i] - acc); y[i] = acc
    return y
def put(buf, t, x, gain=1.0, pan=0.0):
    i = max(0, int(t * SR)); x = x[:max(0, len(buf) - i)]
    if len(x) == 0: return
    if x.ndim == 1: x = np.stack([x * (1 - pan) ** .5, x * (1 + pan) ** .5], 1) / 1.41
    buf[i:i + len(x)] += x * gain
def noise(d): return rng.standard_normal(int(d * SR))
def tt(d): return np.arange(int(d * SR)) / SR
def hit(t, freq=38, gain=1.0, dur=2.6):
    d = tt(dur); put(music, t, np.sin(2 * np.pi * freq * d) * np.exp(-d * 1.3), gain)

t = np.arange(N) / SR
lfo = 0.5 + 0.5 * np.sin(2 * np.pi * 0.06 * t)
drone = (np.sin(2 * np.pi * 55 * t) + 0.6 * np.sin(2 * np.pi * 55.4 * t + 1)
         + 0.35 * np.sin(2 * np.pi * 82.4 * t) * lfo + 0.2 * np.sin(2 * np.pi * 110.3 * t))
# ketegangan naik per babak: scene8 (L22), scene10 (L28), scene13 (L37)
tension = 0.25 + 0.25*np.clip((t-ls(10))/30,0,1) + 0.3*np.clip((t-ls(22))/20,0,1) + 0.2*np.clip((t-ls(37))/10,0,1)
bed = drone * 0.42 * tension
gate = np.clip(t / 2.5, 0, 1)
# klimaks sepi: dialog perempuan L36, akhir L46
for a, b in [(ls(36)-.3, le(36)+.5), (ls(44)-.2, le(44)+.4), (ls(46)+2.0, TOTAL/30)]:
    gate *= 1 - 0.94 * (np.clip((t-a)/.3,0,1) * np.clip((b-t)/.6,0,1))
# pagi pos ronda + senja tutup lebih ringan
gate *= 1 - 0.55 * (np.clip((t-ls(15))/.8,0,1) * np.clip((le(17)-t)/.8,0,1))
gate *= 1 - 0.6 * (np.clip((t-ls(40))/.8,0,1) * np.clip((le(42)-t)/.8,0,1))
bed *= gate
music[:,0] = bed; music[:,1] = np.roll(bed, 240)
for i, fr, g in [(1,36,.9),(4,34,.9),(10,36,.9),(13,34,.8),(19,36,.85),(22,32,1.15),(25,35,.9),
                 (28,33,1.0),(33,36,.85),(35,34,.95),(36,30,1.1),(37,32,1.15),(43,34,.9),(44,31,1.05),(46,29,1.15)]:
    hit(ls(i)-.03, fr, g, 3.4 if i in (22,36,46) else 2.6)

# angin malam
wind = lp(noise(TOTAL/30+1), 0.004) * 5
wind *= 0.6 + 0.4*np.sin(2*np.pi*0.045*np.arange(len(wind))/SR)
put(sfx, 0, wind * env(len(wind), .8, 1.5), .7)
# jangkrik, berhenti mendadak di scene5 & scene12
def crickets(a, b, g=.05):
    d = tt(b-a)
    c1 = np.sin(2*np.pi*4300*d)*(np.sin(2*np.pi*27*d)>0.3)*(np.sin(2*np.pi*1.05*d)>-0.2)*g
    c2 = np.sin(2*np.pi*3900*d)*(np.sin(2*np.pi*22*d+1)>0.4)*(np.sin(2*np.pi*0.8*d+2)>0)*g*.85
    put(sfx, a, np.stack([c1,c2],1), 1)
crickets(.1, ls(13)); crickets(le(14), ls(33), .035); crickets(ls(43), ls(44), .04)
# denting piring warung ramai (scene 1,2,4,7,8 sebelum diam)
def clink(tm, g=.5, pan=0.0):
    d = tt(.35); fr = 2400 + rng.random()*1600
    x = (np.sin(2*np.pi*fr*d) + .6*np.sin(2*np.pi*fr*1.51*d)) * np.exp(-d*16) * .35
    put(sfx, tm, x, g, pan)
for a, b, dens in [(0, ls(5), 2.2), (ls(5), le(5), 3.0), (ls(10), le(12), 2.0),
                   (ls(18), le(21), 2.2), (ls(22), ls(22)+16, 2.4)]:
    tm = a
    while tm < b:
        clink(tm, .35+rng.random()*.4, rng.uniform(-.6,.6)); tm += rng.exponential(1/dens)
# piring jatuh pecah scene8 akhir narasi
tm = ls(22) + (le(22)-ls(22))*.74
for k in range(9): clink(tm + k*.07, .9-k*.07, -.3+k*.06)
d = tt(.25); put(sfx, tm, lp(noise(.25),.2)*np.exp(-d*18)*2.0, .8, -.2)
# suara piring ruang belakang scene5 (dari celah pintu)
for k in range(6): clink(ls(13)+2.5+k*2.7, .55, .45)
# langkah
def step(tm, g=1.0, pan=0.0):
    d = tt(.12); x = lp(noise(.12),.08)*np.exp(-d*35)*3 + np.sin(2*np.pi*70*d)*np.exp(-d*40)*.6
    put(sfx, tm, x, g, pan)
for k in range(8): step(ls(5)+1+k*.5, .4, -.3+.6*(k%2))          # jalan kampung
for k in range(7): step(ls(28)+.5+k*.55, .45, -.25+.5*(k%2))     # masuk ruang belakang
for k in range(8): step(ls(33)+.3+k*.5, .45, -.3+.6*(k%2))       # Bu Imas datang
for k in range(9): step(ls(40)+4+k*.55, .4, .3-.6*(k%2))         # Rian pulang
# derit bangku/pintu
def creak(a, b, g=.1, pan=.3):
    d = tt(b-a); x = np.sin(2*np.pi*(85+45*np.sin(2*np.pi*0.32*d))*d)*(np.sin(2*np.pi*2.1*d)>0.2)*g
    put(sfx, a, x*env(len(d),.4,.6), 1, pan)
creak(ls(13)+1, le(13), .09, .4); creak(ls(28), ls(28)+3, .12, -.2)
creak(ls(35), le(35), .11, .35)  # perempuan berdiri, bangku bergeser
creak(ls(37), le(37)+1, .13, 0)
# api scene13
a, b = ls(37), le(39)+1.5
x = (noise(b-a) - lp(noise(b-a), .12)) * .16 * env(int((b-a)*SR), .5, 1.2)
put(sfx, a, x, 1, 0)
for k in range(46):
    tm = a + rng.random()*(b-a); d = tt(.06)
    put(sfx, tm, lp(noise(.06),.3)*np.exp(-d*55)*1.7, .8, rng.uniform(-.5,.5))
# desis lampu + napas bisik klimaks
dur = TOTAL/30
hiss = (noise(dur) - lp(noise(dur), .3)) * .04 * env(int(dur*SR), .3, .8)
put(sfx, 0, hiss, 1, -.2)
for a, b in [(ls(36), le(36)), (ls(44), le(44)), (ls(46), le(46))]:
    x = (noise(b-a+.5) - lp(noise(b-a+.5), .2)) * .085 * env(int((b-a+.5)*SR), .3, .4)
    put(sfx, a-.2, x, 1, .5)
def write(path, x):
    x = np.clip(x, -1, 1); w = wave.open(path, 'wb')
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
os.makedirs('work', exist_ok=True)
write('work/music.wav', music/(np.abs(music).max()+1e-9)*.9)
write('work/sfx.wav', sfx/(np.abs(sfx).max()+1e-9)*.9)
print('stems written', TOTAL/30, 's')
