# som do #140: estouro de fogos + sirene curta (gancho e loop), assobio de foguete + "boing", sirene → rotativa, torcida hostil,
# rede + estouro, batidas rápidas do placar, 0,5 s de silêncio, estouro de fogos do início
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/balo/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def pop(): n = int(SR * 0.5); return (bp(rng.standard_normal(n), 200, 4000) * env(n, 0.002, 0.4)) * 0.8
def siren(d=1.0): n = int(SR * d); t = np.arange(n) / SR; return np.sin(2 * np.pi * (700 + 200 * np.sin(2 * np.pi * 2 * t)) * t) * 0.15 * env(n, 0.05, 0.2)
def whistleUp(d=0.6): n = int(SR * d); t = np.arange(n) / SR; return np.sin(2 * np.pi * (900 + 1800 * t / d) * t) * 0.15 * env(n, 0.02, 0.1)
def boing(): n = int(SR * 0.5); t = np.arange(n) / SR; return np.sin(2 * np.pi * (220 + 120 * np.sin(2 * np.pi * 8 * t) * np.exp(-t * 5)) * t) * 0.3 * env(n, 0.01, 0.3)
def press(d=1.2): n = int(SR * d); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 500, 3000) * (0.5 + 0.5 * (np.sin(2 * np.pi * 9 * t) > 0)) * env(n, 0.05, 0.2) * 0.3
P = [[65.4, 98.0, 130.8], [73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 6: a += 12
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
for k in (0, 12, 24, 36, 48): put(fx, pop(), k, 0.25)
put(fx, siren(0.8), 10, 0.2)
put(fx, whistleUp(), T["fireworks"], 0.3); put(fx, boing(), T["fireworks"] + 20, 0.3)
put(fx, siren(1.2), st[2], 0.3); put(fx, press(), T["headlines"], 0.35)
put(fx, crowd((st[4] - st[3]) / 24, kind="amb", att=0.3), st[3], 0.25)
put(fx, kick(60, 0.4), T["goal"] - 14, 0.3); put(fx, net(), T["goal"] - 4, 0.35); put(fx, crowd(1.5, kind="cheer", att=0.05), T["goal"] - 4, 0.35)
for k in range(st[5], st[5] + 42, 7): put(fx, thud(120, 0.12), k, 0.25)
put(fx, pop(), T["why"] + 10, 0.4)
for k in (END - 28, END - 16): put(fx, pop(), k, 0.3)
narr("/work/animador/lote3/narr/narr_balo.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/balo/som.wav", silence=[TL["silence"]], loopN=1)
