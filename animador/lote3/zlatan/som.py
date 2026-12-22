# som do #116: toque de telefone antigo, chuteira na neve, tom de proposta, swoosh do mapa, torcida → corte seco, batida do duelo, clique do telefone + 'dun dun' cômico, loop no toque
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/zlatan/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
def ring(d=0.6): n = int(SR * d); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1100 * t) * (np.sin(2 * np.pi * 20 * t) > 0)) * 0.25 * env(n, 0.01, 0.05)
def click(): n = int(SR * 0.05); return hp(rng.standard_normal(n), 2000) * env(n, 0.001, 0.02) * 0.8
def dun(f0): n = int(SR * 0.35); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * f0 * t)) * 0.15 * env(n, 0.01, 0.2)
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, ring(), 0, 0.35); put(fx, click(), 12, 0.4)
for f in range(st[1], st[1] + 40, 9): put(fx, thud(90), f, 0.12)
put(fx, ring(), st[1] + int((st[2] - st[1]) * 0.6), 0.35)
put(fx, pluck(330, 0.3), st[2] + 6, 0.2); put(fx, whoosh(0.6, 300, 1800), st[3] + 4, 0.25)
put(fx, crowd((st[5] - st[4]) / 24, kind="amb", att=0.4), st[4], 0.2)
put(fx, kick(60, 0.4), st[6] + 4, 0.3)
put(fx, click(), st[8] + 2, 0.45); put(fx, dun(110), st[8] + 20, 0.4); put(fx, dun(82), st[8] + 30, 0.4)
put(fx, ring(), END - 10, 0.3)
narr("/work/animador/lote3/narr/narr_zlatan.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/zlatan/som.wav", silence=[TL["silence"]], loopN=1)
