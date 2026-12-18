# som do #50 Ronaldo sem tatuagem: grito curto de torcida e whoosh no gancho, batida leve no "on purpose", pulso no coração, zumbido da máquina e relógio no calendário, loop
import json, os
TL = json.load(open("/work/animador/lote3/tattoo/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2
P, B, M = st[1] - 2, st[2] - 2, st[3] - 2
kMON = round(9.7 * 24) + 2
def buzz(dur): n = int(SR * dur); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * 120 * t)) * 0.3 + bp(rng.standard_normal(n), 800, 3000) * 0.3) * np.minimum(1, np.minimum(t / 0.05, (dur - t) / 0.1))
put(fx, crowd(1.2, kind="amb", att=0.05), 10, 0.3); put(fx, kick(50, 0.5), 12, 0.35); put(fx, whoosh(0.3, 500, 3000), 46, 0.14); put(mus, pad(P / 24 + 0.2, [73.4, 110.0, 146.8], 0.3, 0.8), 0, 0.1)
put(fx, crowd(P / 24, kind="amb"), 0, 0.15)
put(fx, kick(60, 0.4), P + 2, 0.3); put(mus, pad((B - P) / 24, [87.3, 130.8, 174.6], 0.3, 0.8), P, 0.09)
for f in range(B + 4, M, 13): put(fx, thud(60, 0.12, 0.7), f, 0.25)
put(mus, pad((M - B) / 24, [65.4, 98.0, 130.8], 0.3, 0.8), B, 0.09)
put(fx, buzz((kMON - M) / 24), M, 0.12)
for f in range(kMON, END, 6): put(fx, tick(), f, 0.1)
put(mus, pad((END - M) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), M, 0.09)
put(fx, crowd((N - END) / 24, kind="amb", att=0.05), END, 0.25); put(fx, kick(50, 0.5), END + 2, 0.35); put(mus, pad((N - END) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), END, 0.1)
narr("/work/animador/lote3/narr/narr_tattoo.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/tattoo/som.wav", silence=[TL["silence"]], loopN=1)
