# som do #89: whoosh + 'plop' da cartola, passarinhos e taco no críquete, murmúrio de plateia, 3 estalos de madeira crescentes, 'ding' do duelo, moedas, silêncio antes de 'hat' → plop (loop)
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/hattrick/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
q = lambda s: round(s * 24) + 2
def plop(): n = int(SR * 0.25); t = np.arange(n) / SR; return np.sin(2 * np.pi * (180 - 300 * t) * t) * np.exp(-t * 18) * 0.8
def crack(g=1.0): n = int(SR * 0.12); return hp(rng.standard_normal(n), 1500) * env(n, 0.001, 0.05) * g
def ding(f0=1320, d=0.7): n = int(SR * d); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f0 * t) + 0.4 * np.sin(2 * np.pi * f0 * 2.01 * t)) * np.exp(-t * 5) * 0.5
def chirp(): n = int(SR * 0.12); t = np.arange(n) / SR; return np.sin(2 * np.pi * (3200 + 1500 * np.sin(2 * np.pi * 30 * t)) * t) * env(n, 0.01, 0.05) * 0.2
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, whoosh(0.5, 300, 1600), 12, 0.3); put(fx, plop(), 24, 0.4)
put(fx, whoosh(0.6, 300, 2000), st[1], 0.3)
for f in range(q(5.35), st[4], 19): put(fx, chirp(), f, 0.3)
put(fx, crack(0.6), q(5.35) + 6, 0.3)
put(fx, crowd((st[5] - st[2]) / 24, kind="amb", att=0.4), st[2], 0.12)
for k, t in enumerate([11.38, 12.27, 13.12]): put(fx, crack(0.6 + 0.25 * k), q(t) + 8, 0.45)
put(fx, crowd(1.2, kind="amb", att=0.1), q(13.12) + 10, 0.2)
put(fx, ding(), st[6] + 4, 0.25)
for f in range(st[7] + 2, st[7] + 40, 7): put(fx, ding(2600 + (f % 3) * 200, 0.25), f, 0.15)
put(fx, plop(), st[8] + 12, 0.4)
narr("/work/animador/lote3/narr/narr_hattrick.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/hattrick/som.wav", silence=[TL["silence"]], loopN=1)
