# som do #95: clique da caneta + whoosh no gancho, apito e risadas de crianças, bip de régua, relógio, clique, papel, turbina, batida + coro crescendo, impacto, loop no clique
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/messi95/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
def click(g=0.8): n = int(SR * 0.04); return hp(rng.standard_normal(n), 2500) * env(n, 0.001, 0.015) * g
def beep(f0=1000, d=0.09): n = int(SR * d); t = np.arange(n) / SR; return np.sin(2 * np.pi * f0 * t) * env(n, 0.005, 0.03) * 0.5
def paper(): n = int(SR * 0.35); return bp(rng.standard_normal(n), 1500, 6000) * env(n, 0.02, 0.15) * 0.5
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, click(), 12, 0.5); put(fx, whoosh(0.35, 400, 2000), 24, 0.25)
put(fx, whistle(0.5), st[1] + 4, 0.1); put(fx, crowd((st[2] - st[1]) / 24, kind="amb", att=0.3), st[1], 0.1)
put(fx, beep(1400), st[2] + 10, 0.3)
for f in range(st[3], st[4], 12): put(fx, tick(), f, 0.15)
put(fx, click(), st[4] + 40, 0.5)
put(fx, paper(), st[5] + 6, 0.35); put(fx, paper(), st[5] + 46, 0.3)
put(fx, whoosh(1.4, 120, 600), st[6], 0.3)
put(fx, click(), st[7] + 4, 0.5)
for f in range(st[7] + 20, st[9], 12): put(fx, kick(60, 0.3), f, 0.18)
put(fx, crowd((st[9] - st[8]) / 24, kind="amb", att=0.6), st[8], 0.2)
put(fx, pluck(220, 0.2), st[9] + 10, 0.25)
put(fx, thud(60), st[11] + 30, 0.35)
put(fx, click(), END - 14, 0.45)
narr("/work/animador/lote3/narr/narr_messi95.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/messi95/som.wav", silence=[TL["silence"]], loopN=1)
