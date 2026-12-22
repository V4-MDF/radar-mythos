# som do #57: chute seco + torcida subindo (gancho e loop), vestiário com eco de travas, caixas caindo + ding, disco arranhando, agulha costurando,
# torcida + apito distante, tambor, coração, 0,5 s de silêncio no contato, estouro da torcida, flashes, batida do duelo, rasgo de fita
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/beckham/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def ding(): return pluck(1320, 0.8) * 0.8
def scratchRec(): n = int(SR * 0.4); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 800, 4000) * np.sin(2 * np.pi * 6 * t) * env(n, 0.01, 0.1) * 0.5
def needle(d=1.5): n = int(SR * d); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 3000) * (np.sin(2 * np.pi * 8 * t) > 0.5) * env(n, 0.05, 0.1) * 0.25
def heart(): n = int(SR * 0.5); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 18) + np.roll(np.sin(2 * np.pi * 50 * t) * np.exp(-t * 18), int(SR * 0.18))) * 0.6
def rip(): n = int(SR * 0.35); return bp(rng.standard_normal(n), 1500, 6000) * env(n, 0.005, 0.2) * 0.7
P = [[65.4, 98.0, 130.8], [73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 7: a += 14
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, kick(60, 0.4), 0, 0.35); put(fx, crowd(st[1] / 24 + 0.3, kind="cheer", att=0.4), 0, 0.2)
for k in range(st[1] + 4, st[2], 9): put(fx, tick(), k, 0.15)
for k in range(st[2], st[2] + 32, 5): put(fx, thud(140, 0.12), k, 0.18)
put(fx, ding(), st[2] + 36, 0.25)
put(fx, scratchRec(), st[3] + 10, 0.35); put(fx, needle(), st[3] + int((st[4] - st[3]) * 0.4), 0.3)
put(fx, crowd((st[5] - st[4]) / 24, kind="amb", att=0.3), st[4], 0.2); put(fx, whistle(0.4), st[4] + 20, 0.1)
for k in range(st[5], st[6], 12): put(fx, thud(55, 0.25), k, 0.2)
for k in range(st[6], st[7], 14): put(fx, heart(), k, 0.3)
put(fx, kick(70, 0.35), T["shoots"], 0.4)
put(fx, whoosh(0.8, 300, 2200), T["shoots"] + 18, 0.25); put(fx, net(), T["drops"] + 22, 0.35); put(fx, crowd(2.5, kind="cheer", att=0.05), T["drops"] + 22, 0.45)
for k in range(st[8], st[9], 9): put(fx, tick(), k, 0.2)
put(fx, kick(50, 0.5), st[9], 0.35); put(fx, kick(50, 0.5), st[9] + (st[10] - st[9]) // 2, 0.3)
put(fx, rip(), T["charlie"], 0.45)
put(fx, kick(60, 0.4), END - 26, 0.35)
narr("/work/animador/lote3/narr/narr_beckham.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/beckham/som.wav", silence=[TL["silence"]], loopN=1)
