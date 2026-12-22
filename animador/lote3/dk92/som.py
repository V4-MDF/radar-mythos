# som do #72: grito abafado (gancho e loop), lápis riscando, carimbo, telefone + folhas, ondas cortadas por carimbo, chiado de TV,
# vira-placar x3, defesa, rede, tum-tum do duelo, 0,5 s de silêncio, rede + estádio, grito do início
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/dk92/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def ring(d=0.6): n = int(SR * d); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1100 * t) * (np.sin(2 * np.pi * 20 * t) > 0)) * 0.25 * env(n, 0.01, 0.05)
def scratch(d=0.5): n = int(SR * d); return bp(rng.standard_normal(n), 3000, 8000) * env(n, 0.02, 0.1) * 0.3
def paper(): n = int(SR * 0.18); return bp(rng.standard_normal(n), 2000, 7000) * env(n, 0.01, 0.12) * 0.5
def waves(d): n = int(SR * d); t = np.arange(n) / SR; return lp(rng.standard_normal(n), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.4 * t)) * env(n, 0.3, 0.2) * 0.5
def hiss(d): n = int(SR * d); return hp(rng.standard_normal(n), 4000) * env(n, 0.05, 0.1) * 0.12
def flipS(): n = int(SR * 0.12); return bp(rng.standard_normal(n), 1500, 5000) * env(n, 0.002, 0.08) * 0.6
P = [[73.4, 110.0, 146.8], [65.4, 98.0, 130.8], [82.4, 123.5, 164.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 9: a += 14
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, crowd(1.6, kind="cheer", att=0.05), 0, 0.3); put(fx, kick(50, 0.4), 12, 0.3)
put(fx, scratch(), st[1] + int((st[2] - st[1]) * 0.55), 0.35)
put(fx, kick(45, 0.5), st[2] + 12, 0.35)
for k in range(T["call"], T["call"] + 30, 10): put(fx, ring(0.3), k, 0.3)
for k in range(T["call"] + 34, st[3], 4): put(fx, paper(), k, 0.2)
put(fx, waves((T["myth"] - st[3]) / 24 + 0.2), st[3], 0.3); put(fx, kick(45, 0.5), T["myth"], 0.4)
put(fx, hiss((st[5] - st[4]) / 24), st[4], 0.25)
for k in (st[5], T["defeat"], T["france"]): put(fx, flipS(), k, 0.4)
put(fx, crowd(1.5, kind="cheer", att=0.05), T["france"] + 10, 0.3)
put(fx, kick(60, 0.4), T["vb"] - 14, 0.3); put(fx, thud(70), T["vb"] - 6, 0.4); put(fx, crowd(1.2, kind="amb", att=0.05), T["vb"] - 6, 0.3)
put(fx, kick(60, 0.4), T["jensen"] + 6, 0.35); put(fx, net(), T["jensen"] + 18, 0.35); put(fx, crowd(1.5, kind="cheer", att=0.05), T["jensen"] + 18, 0.35)
put(fx, kick(50, 0.5), st[8], 0.35); put(fx, kick(50, 0.5), st[8] + 8, 0.3)
put(fx, kick(60, 0.4), st[9] + 6, 0.35); put(fx, net(), st[9] + 20, 0.4); put(fx, crowd(3.0, kind="cheer", att=0.05), st[9] + 38, 0.4)
put(fx, crowd(1.4, kind="cheer", att=0.05), END - 30, 0.3)
narr("/work/animador/lote3/narr/narr_dk92.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/dk92/som.wav", silence=[TL["silence"]], loopN=1)
