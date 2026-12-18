# som do #37 Messi e a Espanha: push-in com batida grave no gancho, violão leve (pluck) na base, papel na carta, toque de telefone,
# relógio, murmúrio fraco no estádio vazio, 0,5 s de silêncio e rede no gol, porta do armário fechando, loop
import json, os
TL = json.load(open("/work/animador/lote3/mespa/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2; T = TL["T"]
q = lambda s: round(s * 24) + 2
AC, LE, PH, GA, EM, GO, CL = [s - 2 for s in st[1:8]]
def ring(): n = int(SR * 0.25); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * 0.25 * env(n, 0.005, 0.2)
def paper(): n = int(SR * 0.3); return bp(rng.standard_normal(n), 1500, 6000) * env(n, 0.02, 0.15) * 0.5
put(mus, pad(AC / 24 + 0.3, [61.7, 92.5, 123.5], 0.3, 0.8), 0, 0.1); put(fx, kick(45, 0.6), 4, 0.35)
for i, f in enumerate(range(AC + 2, LE, 9)): put(mus, pluck([196.0, 246.9, 293.7, 246.9][i % 4], 0.6), f, 0.16)
put(fx, crowd((q(T["coaches"]) - AC) / 24, kind="amb", att=0.3), AC, 0.06)
put(mus, pad((PH - LE) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), LE, 0.09); put(fx, paper(), q(T["letter"]), 0.25)
for f in range(q(T["letter"]) + 4, q(T["letter"]) + 28, 2): put(fx, tick(), f, 0.05)
for f in range(PH, q(T["folder"]), 24): put(fx, ring(), f, 0.25)
put(fx, kick(55, 0.4), q(T["folder"]) + 6, 0.3); put(mus, pad((GA - PH) / 24, [82.4, 123.5, 164.8], 0.3, 0.8), PH, 0.1)
for f in range(GA, EM, 6): put(fx, tick(), f, 0.12)
put(mus, pad((EM - GA) / 24, [87.3, 130.8, 174.6], 0.3, 0.8), GA, 0.1)
put(fx, crowd((GO - EM) / 24, kind="amb", att=0.5), EM, 0.05); put(mus, pad((GO - EM) / 24, [65.4, 98.0, 130.8], 0.4, 0.8), EM, 0.09)
kN = q(T["net"]); put(fx, whoosh(0.4, 400, 3000, rise=True), kN - 10, 0.15); put(fx, net(), kN, 0.35); put(fx, kick(50, 0.5), kN, 0.35); put(fx, crowd(1.4, kind="amb", att=0.05), kN, 0.14)
put(mus, pad((CL - GO) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), GO, 0.1)
put(fx, thud(60, 0.4, 0.5), CL + 34, 0.35); put(mus, pad((END - CL) / 24, [61.7, 92.5, 123.5], 0.3, 0.8), CL, 0.1)
put(mus, pad((N - END) / 24, [61.7, 92.5, 123.5], 0.3, 0.8), END, 0.1); put(fx, kick(45, 0.6), END + 2, 0.3)
narr("/work/animador/lote3/narr/narr_mespa.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/mespa/som.wav", silence=[TL["silence"]], loopN=1)
