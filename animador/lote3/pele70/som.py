# som do #88: batida grave + swoosh (gancho e loop), torcida + tambores, toque seco do passe, passos rápidos, só respiração no "nothing",
# swoosh duplo, freeze + estalo, tambores sobem, 0,5 s de silêncio, pancada, suspiro coletivo
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/pele70/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def breathS(): n = int(SR * 0.8); return bp(rng.standard_normal(n), 300, 1500) * env(n, 0.3, 0.4) * 0.35
def snap(): n = int(SR * 0.1); return hp(rng.standard_normal(n), 1500) * env(n, 0.001, 0.05) * 0.8
def sigh(d=1.5): n = int(SR * d); t = np.arange(n) / SR; return lp(rng.standard_normal(n), 900) * np.exp(-t * 1.5) * env(n, 0.05, 0.5) * 0.6
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i in (4, 9): continue
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, kick(48, 0.5), 0, 0.35); put(fx, whoosh(0.5, 300, 2000), 24, 0.25)
put(fx, crowd((st[2] - st[1]) / 24, kind="amb", att=0.3), st[1], 0.22)
for k in range(st[1], st[2], 10): put(fx, thud(90, 0.15), k, 0.15)
put(fx, kick(70, 0.25), st[2] + 2, 0.3)
for k in range(st[3], T["first"], 5): put(fx, thud(130, 0.1), k, 0.15)
put(fx, breathS(), st[4] + 4, 0.4); put(fx, breathS(), st[4] + 30, 0.35)
put(fx, whoosh(0.4, 400, 2500), st[5], 0.3); put(fx, whoosh(0.4, 400, 2500), st[5] + (st[6] - st[5]) // 2, 0.3)
put(fx, snap(), T["frozen"], 0.5)
for k in range(st[7], st[8], 8): put(fx, thud(60, 0.2), k, 0.12 + 0.002 * (k - st[7]))
put(fx, kick(50, 0.5), st[8], 0.35)
put(fx, kick(65, 0.35), st[9] + 2, 0.45)
put(fx, sigh(), T["past"], 0.5); put(fx, crowd(1.6, kind="amb", att=0.1), T["past"], 0.25)
put(fx, kick(48, 0.5), END - 26, 0.3); put(fx, whoosh(0.5, 300, 2000), END - 14, 0.2)
narr("/work/animador/lote3/narr/narr_pele70.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/pele70/som.wav", silence=[TL["silence"]], loopN=1)
