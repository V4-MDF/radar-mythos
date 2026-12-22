# som do #144: swoosh + apito (gancho e loop), "bzzt" de erro, "boing" cômico, tique de relógio, estouro → silêncio, 0,5 s de silêncio, batida + rede, apito do início
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/rules5/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
def bzzt(): n = int(SR * 0.35); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 110 * t)) * 0.12 * env(n, 0.01, 0.1)
def boing(): n = int(SR * 0.5); t = np.arange(n) / SR; return np.sin(2 * np.pi * (220 + 120 * np.sin(2 * np.pi * 8 * t) * np.exp(-t * 5)) * t) * 0.3 * env(n, 0.01, 0.3)
def ding(): return pluck(1320, 0.8) * 0.8
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 5: a += 12
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, whoosh(0.5, 300, 2200), 0, 0.3); put(fx, whistle(0.4), 8, 0.2)
for i in range(1, 6): put(fx, kick(50, 0.4), st[i], 0.3)
k5 = (st[2] - st[1]) * 55 // 100; put(fx, net(), st[1] + 20, 0.3); put(fx, bzzt(), st[1] + k5, 0.4)
k4 = (st[3] - st[2]) * 55 // 100; put(fx, net(), st[2] + 20, 0.3); put(fx, boing(), st[2] + k4, 0.4)
for k in range(st[3], st[4], 12): put(fx, tick(), k, 0.3)
put(fx, net(), st[4] + 28, 0.3); put(fx, crowd(0.8, kind="cheer", att=0.02), st[4] + 28, 0.3); put(fx, bzzt(), st[4] + (st[5] - st[4]) * 60 // 100, 0.35)
put(fx, kick(60, 0.4), st[5] + 26, 0.35); put(fx, net(), st[5] + 48, 0.35); put(fx, crowd(1.4, kind="cheer", att=0.05), st[5] + 48, 0.35)
put(fx, ding(), TL["HOLDS"][0][0], 0.3)
for i in range(5): put(fx, tick(), st[6] + i * 4, 0.3)
put(fx, whistle(0.4), END - 20, 0.2)
narr("/work/animador/lote3/narr/narr_rules5.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/rules5/som.wav", silence=[TL["silence"]], loopN=1)
