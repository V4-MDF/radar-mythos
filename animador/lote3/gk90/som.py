# som do #90: pancada no couro + vento no gancho, whoosh por chute, quique, torcida subindo, vento forte, tique de relógio, estouro, 'ding', silêncio antes do #1, rede, loop na pancada
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/gk90/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
def ding(f0=1320, d=0.7): n = int(SR * d); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f0 * t) + 0.4 * np.sin(2 * np.pi * f0 * 2.01 * t)) * np.exp(-t * 5) * 0.5
def windn(d): n = int(SR * d); return bp(rng.standard_normal(n), 200, 1200) * env(n, 0.3, 0.4) * 0.35
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, kick(70, 0.5), 12, 0.4); put(fx, windn(1.6), 20, 0.3); put(fx, whoosh(0.4, 300, 2200), 42, 0.3)
put(fx, kick(70, 0.4), st[1] + 12, 0.35); put(fx, whoosh(0.8, 200, 1500), st[1] + 14, 0.25)
for j in (3, 5, 13):
    put(fx, kick(65, 0.45), st[j] + 5, 0.4); put(fx, whoosh(1.0, 200, 1400), st[j] + 6, 0.25); put(fx, net(), st[j + 1] - 8, 0.25)
put(fx, crowd((st[6] - st[5]) / 24, kind="amb", att=0.8), st[5], 0.2)
put(fx, windn((st[8] - st[7]) / 24), st[7], 0.45); put(fx, kick(65, 0.4), st[7] + 3, 0.35)
for f in range(st[9], st[9] + 30, 6): put(fx, tick(), f, 0.3)
put(fx, kick(65, 0.5), st[9] + 32, 0.4); put(fx, net(), st[10] - 6, 0.3)
put(fx, thud(60), st[10] + int((st[11] - st[10]) * 0.55), 0.3)
put(fx, ding(), st[11] + 4, 0.25)
put(fx, windn((st[14] - st[13]) / 24), st[13], 0.4)
put(fx, kick(70, 0.5), END - 14, 0.35)
narr("/work/animador/lote3/narr/narr_gk90.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/gk90/som.wav", silence=[TL["silence"]], loopN=1)
