# som do #118: vento frio + carimbo (gancho e loop), tambor leve na montagem, cortes nos nomes, tique-taque, martelo, whoosh no duelo,
# 0,5 s de silêncio, puxão, carimbo BANNED
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/snood/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def wind(d): n = int(SR * d); return bp(rng.standard_normal(n), 200, 900) * env(n, 0.4, 0.6) * 0.35
def stampS(): return kick(45, 0.5) * 0.8 + np.pad(thud(120, 0.2), (0, max(0, int(SR * 0.5) - len(thud(120, 0.2)))))[: len(kick(45, 0.5))] * 0.5
def tug(): n = int(SR * 0.3); return bp(rng.standard_normal(n), 300, 2000) * env(n, 0.01, 0.2) * 0.6
P = [[69.3, 103.8, 138.6], [61.7, 92.5, 123.5], [73.4, 110.0, 146.8], [55.0, 82.4, 110.0]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 6: a += 12
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, wind(st[1] / 24 + 0.4), 0, 0.3); put(fx, stampS(), 2, 0.35)
for k in range(st[1], st[2], 12): put(fx, thud(90, 0.15), k, 0.18)
for k in (st[2], T["nasri"], T["bal"], T["warm"]): put(fx, whoosh(0.25, 600, 3000), k - 2, 0.2)
for k in range(st[3], st[4], 12): put(fx, tick(), k, 0.3)
put(fx, kick(55, 0.4), T["table"], 0.4)
put(fx, whoosh(0.6, 300, 2000), st[5], 0.25)
put(fx, tug(), T["grabs"], 0.4); put(fx, thud(70), T["neck"], 0.3)
put(fx, stampS(), T["banned"], 0.45)
put(fx, wind((END - st[6] - 70) / 24 + 0.3), END - 40, 0.25); put(fx, stampS(), END - 28, 0.3)
narr("/work/animador/lote3/narr/narr_snood.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/snood/som.wav", silence=[TL["silence"]], loopN=1)
