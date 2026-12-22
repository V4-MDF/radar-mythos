# som do #22: vento frio + sino distante (gancho e loop), botas na lama, "noite feliz" só melodia (sem letra), coro distante, silêncio do campo,
# risadas baixas, papel + piano, caneta + carimbo, tambor baixo, 0,5 s de silêncio, chute abafado, vento no fim
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/natal/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N; T = TL["T"]
def wind(d): n = int(SR * d); return bp(rng.standard_normal(n), 200, 900) * env(n, 0.5, 0.8) * 0.35
def bell(f=660): n = int(SR * 2.0); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t)) * np.exp(-t * 2.2) * 0.25
def scratch(d=0.8): n = int(SR * d); return bp(rng.standard_normal(n), 3000, 8000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * np.arange(n) / SR))) * env(n, 0.02, 0.1) * 0.2
# melodia de domínio público (Stille Nacht, 1818), só notas
SN = [(392, 3), (440, 1), (392, 2), (329.6, 6), (392, 3), (440, 1), (392, 2), (329.6, 6), (587.3, 4), (587.3, 2), (493.9, 6)]
def melody(a, b, g, oct=1.0):
    k = a
    for f, d in SN:
        if k >= b: break
        put(mus, pluck(f * oct, 0.5 + d * 0.12), k, g); k += d * 4
P = [[65.4, 98.0, 130.8], [55.0, 82.4, 110.0], [73.4, 110.0, 146.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    if i == 9: a += 14
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.4, 0.9), a, 0.08)
put(fx, wind(st[1] / 24 + 0.5), 0, 0.3); put(fx, bell(), 6, 0.3)
put(fx, wind((st[2] - st[1]) / 24), st[1], 0.25)
for k in range(st[1] + 6, st[2] - 20, 14): put(fx, thud(80, 0.2), k, 0.12)
melody(T["singing"], st[3], 0.18); melody(st[3] + 2, T["strange"] - 4, 0.14, 0.5)
put(fx, wind((st[5] - st[4]) / 24), st[4], 0.15)
for k in (st[5] + 10, st[5] + 30): put(fx, crowd(0.8, kind="amb", att=0.1), k, 0.08)
for k in range(st[6], st[6] + 30, 8): put(fx, whoosh(0.3, 2000, 7000), k, 0.12)
for i, f in enumerate([523.3, 659.3, 784.0, 659.3]): put(mus, pluck(f, 1.0), st[6] + 30 + i * 10, 0.16)
put(fx, scratch(), st[7] + 10, 0.35); put(fx, kick(50, 0.5), T["british"], 0.4)
for k in range(st[8], st[9], 12): put(fx, thud(55, 0.25), k, 0.2)
put(fx, kick(70, 0.3), T["kick"], 0.35); put(fx, crowd(1.4, kind="amb", att=0.1), T["kick"] + 4, 0.12)
put(fx, wind((END - st[10]) / 24 + 0.3), st[10], 0.3); put(fx, bell(), END - 24, 0.28)
narr("/work/animador/lote3/narr/narr_natal.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/natal/som.wav", silence=[TL["silence"]], loopN=1)
