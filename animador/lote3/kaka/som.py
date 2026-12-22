# som do #117: batida grave no gancho, torcida e flashes na chegada, apito no 1º jogo, estalo + folhas, moedas, toque de telefone,
# chutes/rede/rugido nos 2 gols, batida do duelo, 0,6 s de silêncio antes de "That call?", piano no payoff, loop no toque do gancho
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/kaka/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def ring(d=0.6): n = int(SR * d); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1100 * t) * (np.sin(2 * np.pi * 20 * t) > 0)) * 0.25 * env(n, 0.01, 0.05)
def snap(): n = int(SR * 0.12); return hp(rng.standard_normal(n), 1200) * env(n, 0.001, 0.06) * 0.9
def paper(): n = int(SR * 0.18); return bp(rng.standard_normal(n), 2000, 7000) * env(n, 0.01, 0.12) * 0.5
def coinS(): n = int(SR * 0.25); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 2600 * t) + 0.6 * np.sin(2 * np.pi * 3900 * t)) * np.exp(-t * 18) * 0.3
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 8: a += 14
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, kick(48, 0.5), 0, 0.4)
for k in (12, 24, 36): put(fx, thud(70), k, 0.12)
put(fx, crowd((st[2] - st[1]) / 24 * 0.5, kind="amb", att=0.3), st[1], 0.22)
for k in range(st[1] + 4, st[1] + 40, 11): put(fx, tick(), k, 0.25)
put(fx, paper(), T["pay"], 0.35)
put(fx, whistle(0.5), st[2] + 4, 0.3); put(fx, crowd((st[3] - st[2]) / 24, kind="amb", att=0.4), st[2], 0.15)
put(fx, snap(), T["thigh"], 0.5); put(fx, thud(55), T["thigh"], 0.3)
for k in range(T["weeks"] - 3, st[4], 4): put(fx, paper(), k, 0.25)
put(fx, whoosh(0.4, 300, 1600), st[4], 0.22)
for i in range(9): put(fx, coinS(), st[4] + 18 + i * 3 + 14, 0.18)
put(fx, ring(), st[5] + 2, 0.35); put(fx, ring(), st[5] + 14, 0.3)
a6 = st[6]; ka = T["atalanta"]; kg = T["goal"] - 4
ln = kg - ka; h = ln // 2
for kk in (max(a6 + 14, ka - 18), ka + 4, ka + h + 4):
    put(fx, kick(60, 0.4), kk, 0.3)
for nt in (ka, ka + 14, ka + h + 14): put(fx, net(), nt, 0.3); put(fx, crowd(1.2, kind="amb", att=0.05), nt, 0.25)
put(fx, crowd(1.8, kind="amb", att=0.05), kg + 2, 0.35)
put(fx, kick(50, 0.5), st[7], 0.35); put(fx, kick(50, 0.5), st[7] + (st[8] - st[7]) // 2, 0.3)
put(fx, paper(), st[8] + 20, 0.3)
for i, f in enumerate([261.6, 329.6, 392.0, 523.3]): put(mus, pluck(f, 0.9), T["nosal"] + i * 6, 0.22)
put(fx, thud(60), T["nosal"] + 4, 0.3)
for i, f in enumerate([392.0, 329.6, 261.6]): put(mus, pluck(f, 1.0), T["love"] + i * 8, 0.2)
put(fx, kick(48, 0.5), END - 34, 0.35)
narr("/work/animador/lote3/narr/narr_kaka.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/kaka/som.wav", silence=[TL["silence"]], loopN=1)
