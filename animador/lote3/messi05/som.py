# som do #60: tique de relógio + apito distante (gancho e loop), torcida, ovação curta, tecido esticando, swoosh + queda, tambor de suspense,
# 0,5 s de silêncio, apito longo, trilha triste
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/messi05/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def cloth(d=0.4): n = int(SR * d); return bp(rng.standard_normal(n), 400, 2500) * env(n, 0.15, 0.1) * 0.5
P = [[61.7, 92.5, 123.5], [73.4, 110.0, 146.8], [65.4, 98.0, 130.8], [55.0, 82.4, 110.0]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 6: a += 12
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
for k in range(0, st[1], 12): put(fx, tick(), k, 0.25)
put(fx, whistle(0.4), 6, 0.12)
put(fx, crowd((st[3] - st[1]) / 24, kind="amb", att=0.3), st[1], 0.2)
put(fx, crowd(1.0, kind="cheer", att=0.05), T["touch"], 0.25); put(fx, kick(70, 0.25), T["touch"], 0.2)
put(fx, cloth(), st[3] + 6, 0.4)
put(fx, whoosh(0.4, 400, 2500), T["catches"] - 6, 0.3); put(fx, thud(65), T["catches"] + 8, 0.35)
for k in range(st[5], st[6], 8): put(fx, thud(55, 0.2), k, 0.18)
put(fx, whistle(1.2), T["red"], 0.35)
for i, f in enumerate([392.0, 349.2, 311.1, 293.7]): put(mus, pluck(f, 1.0), T["walked"] + i * 8, 0.2)
for k in range(END - 26, END, 12): put(fx, tick(), k, 0.25)
narr("/work/animador/lote3/narr/narr_messi05.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/messi05/som.wav", silence=[TL["silence"]], loopN=1)
