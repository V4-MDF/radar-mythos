# som do #108: whoosh+ding no cartão, apito de várzea e risadas, zumbido, bip acelerado → normal, turbina, 'cling' de bronze, contador, duelo, chiado de TV, loop
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/reagan/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
q = lambda s: round(s * 24) + 2
def ding(f0=1320, d=0.7): n = int(SR * d); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f0 * t) + 0.4 * np.sin(2 * np.pi * f0 * 2.01 * t)) * np.exp(-t * 5) * 0.5
def beep(f0=1000, d=0.09): n = int(SR * d); t = np.arange(n) / SR; return np.sin(2 * np.pi * f0 * t) * env(n, 0.005, 0.03) * 0.5
def buzz(d): n = int(SR * d); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 220 * t + 3 * np.sin(2 * np.pi * 9 * t))) * 0.12 * env(n, 0.05, 0.2)
def hiss(d): n = int(SR * d); return bp(rng.standard_normal(n), 2000, 7000) * 0.2
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, whoosh(0.4, 300, 1800), 2, 0.3); put(fx, ding(), 14, 0.25); put(fx, whoosh(0.35, 400, 2000), 38, 0.3); put(fx, ding(1760), 50, 0.25)
put(fx, whistle(0.5), st[1] + 4, 0.1); put(fx, crowd((st[2] - st[1]) / 24, kind="amb", att=0.3), st[1], 0.12)
for k in range(3): put(fx, pluck(330 + 40 * k, 0.15), q(6.81) + 4 * k, 0.12)
put(fx, buzz((st[3] - st[2]) / 24), st[2], 0.35)
for f in range(st[3], st[4] + 30, 8): put(fx, beep(), f, 0.35)
for f in range(st[4] + 30, st[5], 17): put(fx, beep(880), f, 0.3)
put(fx, whoosh(1.4, 120, 600), st[5], 0.35); put(fx, thud(70), st[5] + 34, 0.3)
put(fx, ding(2200, 1.0), st[6] + 6, 0.25); put(fx, crowd(1.6, kind="amb", att=0.2), st[6] + 40, 0.12)
for f in range(st[7], q(29.82), 3): put(fx, tick(), f, 0.08)
put(fx, kick(60, 0.5), q(29.82), 0.35); put(fx, whoosh(0.5, 300, 2400), q(29.82) + 2, 0.3)
put(fx, whoosh(0.4, 400, 2000), st[8], 0.3); put(fx, ding(1760), st[8] + 10, 0.2)
for f in range(st[9], st[10], 10): put(fx, beep(1000, 0.06), f, 0.18)
put(fx, pluck(220, 0.2), st[9] + 30, 0.25)
put(fx, hiss((END - st[10]) / 24), st[10] + 50, 0.05)
put(fx, whoosh(0.4, 300, 1800), q(41.87), 0.3); put(fx, ding(), q(42.43), 0.25)
narr("/work/animador/lote3/narr/narr_reagan.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/reagan/som.wav", silence=[TL["silence"]], loopN=1)
