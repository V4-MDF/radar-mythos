# som do #111: batida grave + estalo seco (gancho e loop), torcida, folhas virando, ovação, passos acelerando, estádio emudece no freeze,
# trilha grave, relógio lento, eco distante, batida do duelo, 0,5 s de silêncio, tambores sobem, rede + explosão de torcida
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/r9knee/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
def snap(): n = int(SR * 0.1); return hp(rng.standard_normal(n), 1500) * env(n, 0.001, 0.05) * 0.8
def paper(): n = int(SR * 0.18); return bp(rng.standard_normal(n), 2000, 7000) * env(n, 0.01, 0.12) * 0.5
P = [[61.7, 92.5, 123.5], [55.0, 82.4, 110.0], [65.4, 98.0, 130.8], [73.4, 110.0, 146.8]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 10: a += 12
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09 if i < 5 else 0.11)
put(fx, kick(46, 0.5), 0, 0.35); put(fx, snap(), 26, 0.45)
for k in range(0, 24, 6): put(fx, thud(130, 0.1), k, 0.12)
put(fx, crowd((st[2] - st[1]) / 24, kind="amb", att=0.3), st[1], 0.22)
for k in range(st[2] + (st[3] - st[2]) // 2, st[3], 6): put(fx, paper(), k, 0.25)
put(fx, crowd(1.4, kind="cheer", att=0.1), st[3] + (st[4] - st[3]) * 2 // 5, 0.3)
for k in range(st[4], st[5], 5): put(fx, thud(130, 0.1), k, 0.15)
put(fx, snap(), st[5] + 4, 0.5)
put(fx, crowd(1.0, kind="amb", att=0.05), st[5] + 22, 0.12)
for k in range(st[7], st[8], 12): put(fx, tick(), k, 0.25)
put(fx, whistle(0.8), st[8] + 6, 0.08)
put(fx, kick(50, 0.5), st[9], 0.35); put(fx, kick(50, 0.5), st[9] + (st[10] - st[9]) // 2, 0.3)
for k in range(st[10] + 12, st[11], 8): put(fx, thud(60, 0.2), k, 0.12 + 0.002 * (k - st[10]))
for g in (0, 22): put(fx, kick(60, 0.4), st[11] + g + 4, 0.3); put(fx, net(), st[11] + g + 14, 0.35); put(fx, crowd(1.6, kind="cheer", att=0.05), st[11] + g + 14, 0.4)
put(fx, kick(46, 0.5), END - 26, 0.3)
narr("/work/animador/lote3/narr/narr_r9knee.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/r9knee/som.wav", silence=[TL["silence"]], loopN=1)
