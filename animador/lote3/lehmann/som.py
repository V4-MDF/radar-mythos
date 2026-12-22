# som do #123: papel amassando + torcida abafada (gancho e loop), tambor grave nos pênaltis, clique + "hmm" cômico (tom), lápis, defesa + estouro,
# 0,5 s de silêncio antes do Cambiasso, explosão de torcida, "dun dun" cômico
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/lehmann/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def paper(d=0.25): n = int(SR * d); return bp(rng.standard_normal(n), 2000, 7000) * env(n, 0.01, 0.15) * 0.6
def scratch(d=0.6): n = int(SR * d); return bp(rng.standard_normal(n), 3000, 8000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 9 * np.arange(n) / SR))) * env(n, 0.02, 0.1) * 0.25
def hmm(): n = int(SR * 0.4); t = np.arange(n) / SR; return np.sin(2 * np.pi * (180 - 40 * t) * t) * 0.2 * env(n, 0.05, 0.2)
def dun(f0): n = int(SR * 0.35); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * f0 * t)) * 0.15 * env(n, 0.01, 0.2)
P = [[65.4, 98.0, 130.8], [73.4, 110.0, 146.8], [61.7, 92.5, 123.5], [55.0, 82.4, 110.0]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 8: a += 12
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, paper(), 2, 0.4); put(fx, crowd(st[1] / 24 + 0.3, kind="amb", att=0.1), 0, 0.12)
for k in range(st[1], st[2], 12): put(fx, thud(60, 0.25), k, 0.25)
put(fx, paper(), st[2] + 4, 0.35); put(fx, tick(), st[2] + 14, 0.3); put(fx, hmm(), st[2] + 18, 0.35)
put(fx, scratch(), st[3] + 4, 0.35)
put(fx, kick(60, 0.4), T["ayala"] - 10, 0.3); put(fx, thud(80), T["ayala"] - 4, 0.4); put(fx, crowd(1.4, kind="cheer", att=0.05), T["ayala"] - 4, 0.35)
put(fx, pluck(880, 0.6), T["magic"], 0.2); put(fx, pluck(1320, 0.6), T["magic"] + 6, 0.15)
put(fx, paper(), T["read"], 0.35)
put(fx, kick(60, 0.4), st[6] - 2, 0.3); put(fx, thud(80), st[6] + 4, 0.4); put(fx, crowd(2.0, kind="cheer", att=0.05), st[6] + 4, 0.45)
put(fx, kick(50, 0.5), st[7], 0.3)
put(fx, dun(110), st[8] + 14, 0.4); put(fx, dun(82), st[8] + 24, 0.4)
put(fx, paper(), END - 26, 0.4)
narr("/work/animador/lote3/narr/narr_lehmann.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/lehmann/som.wav", silence=[TL["silence"]], loopN=1)
