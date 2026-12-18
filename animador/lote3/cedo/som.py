# som do #51 título comemorado cedo: festa abafada ao longe no gancho, tambores na tabela, grito de festa, murmúrio tenso parado no gramado,
# relógio acelerando nos acréscimos, 0,5 s de silêncio antes do 93:20, explosão de torcida no 3–2, silêncio e nota grave quando a festa morre, loop
import json, os
TL = json.load(open("/work/animador/lote3/cedo/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2; T = TL["T"]
q = lambda s: round(s * 24) + 2
LA, PA, WA, LO, CL, GO, DI = [s - 2 for s in st[1:8]]
put(mus, pad(LA / 24 + 0.3, [73.4, 110.0, 146.8], 0.3, 0.8), 0, 0.1); put(fx, lp(crowd(LA / 24, kind="amb"), 600), 0, 0.25); put(fx, kick(50, 0.5), 2, 0.3)
for i, f in enumerate(range(LA + 4, PA, 12)): put(fx, thud(70 if i % 2 else 55, 0.25, 0.7), f, 0.28)
put(mus, pad((PA - LA) / 24, [82.4, 123.5, 164.8], 0.3, 0.8), LA, 0.09)
put(fx, whistle(0.7), PA + 2, 0.12); put(fx, crowd((WA - PA) / 24, kind="amb", att=0.05), PA + 4, 0.28); put(mus, pad((WA - PA) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), PA, 0.1)
put(fx, crowd((LO - WA) / 24, kind="amb", att=0.4), WA, 0.1); put(mus, pad((LO - WA) / 24, [61.7, 92.5, 123.5], 0.4, 0.8), WA, 0.1)
for k, f in enumerate(range(LO, CL, max(4, 10 - k // 6) if False else 8)): put(fx, tick(), f, 0.12)
put(fx, crowd((CL - LO) / 24, kind="amb", att=0.3), LO, 0.12); put(mus, pad((CL - LO) / 24, [55.0, 82.4, 110.0], 0.3, 0.8), LO, 0.1)
put(fx, net(), CL + 6, 0.28); put(fx, crowd(1.5, kind="amb", att=0.05), CL + 6, 0.25)
kC = q(T["clock"])
for f in range(CL + 30, kC, 4): put(fx, tick(), f, 0.14)
put(mus, pad((kC - CL) / 24, [61.7, 92.5, 123.5], 0.3, 0.8), CL, 0.09)
put(fx, kick(40, 0.7), kC + 2, 0.35)
kN = q(T["net"]); put(fx, whoosh(0.4, 400, 3000, rise=True), kN - 10, 0.15); put(fx, net(), kN, 0.35); put(fx, kick(45, 0.6), kN, 0.4); put(fx, crowd((DI - kN) / 24, kind="amb", att=0.03), kN, 0.35)
put(mus, pad((DI - GO) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), GO, 0.1)
put(mus, pad((END - DI) / 24, [41.2, 61.7, 82.4], 0.5, 1.0), DI + 10, 0.12)
put(mus, pad((N - END) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), END, 0.1); put(fx, kick(50, 0.5), END + 2, 0.3)
narr("/work/animador/lote3/narr/narr_cedo.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/cedo/som.wav", silence=[TL["silence"]], loopN=1)
