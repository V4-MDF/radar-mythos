# som do #70 Ronaldinho no Bernabéu: murmúrio virando palmas no gancho, tambores no Clássico, apito na entrada, rede no gol do Eto'o,
# 0,5 s de silêncio e corrida com toques na bola, rede nos dois gols, palmas crescendo na ovação, nota longa no braço aberto, loop
import json, os
TL = json.load(open("/work/animador/lote3/r10b/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2; T = TL["T"]
q = lambda s: round(s * 24) + 2
CL, TM, ET, RU, R2, OV, OP = [s - 2 for s in st[1:8]]
def clap(): n = int(SR * 0.05); return bp(rng.standard_normal(n), 900, 5000) * env(n, 0.001, 0.025)
def claps(f0, f1, dens, g):
    for f in range(f0, f1):
        for _ in range(dens): put(fx, clap(), f + rng.random(), g * (0.5 + rng.random()))
put(mus, pad(CL / 24 + 0.3, [82.4, 123.5, 164.8], 0.3, 0.8), 0, 0.1); put(fx, crowd(CL / 24, kind="amb", att=0.1), 0, 0.15); claps(18, CL, 2, 0.05); put(fx, kick(50, 0.5), 20, 0.3)
put(fx, crowd((TM - CL) / 24, kind="amb"), CL, 0.22)
for i, f in enumerate(range(CL + 4, TM, 12)): put(fx, thud(70 if i % 2 else 55, 0.25, 0.7), f, 0.28)
put(mus, pad((TM - CL) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), CL, 0.09)
put(fx, whistle(0.6), TM + 6, 0.12); put(fx, crowd((ET - TM) / 24, kind="amb", att=0.2), TM, 0.18); put(mus, pad((ET - TM) / 24, [87.3, 130.8, 174.6], 0.3, 0.8), TM, 0.09)
put(fx, whoosh(0.3, 500, 3000), ET + 4, 0.14); put(fx, net(), ET + 12, 0.3); put(fx, kick(55, 0.45), ET + 12, 0.3); put(fx, crowd(1.0, kind="amb", att=0.05), ET + 12, 0.18)
# silêncio antes do Ronaldinho (TL["silence"]) e a corrida
kR = q(T["run"])
for f in range(RU + 4, kR, 6): put(fx, thud(110, 0.1, 0.9), f, 0.2)
put(mus, pad((OV - RU) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), RU, 0.1)
D1 = (R2 - 2 - kR) - 22; put(fx, whoosh(0.4, 400, 3000, rise=True), kR + D1 - 8, 0.14); put(fx, net(), kR + D1, 0.32); put(fx, kick(50, 0.5), kR + D1, 0.35); put(fx, crowd(1.2, kind="amb", att=0.05), kR + D1, 0.2)
kR2 = R2 + 22
for f in range(R2 + 4, kR2, 6): put(fx, thud(110, 0.1, 0.9), f, 0.2)
D2 = (OV - kR2) - 22; put(fx, whoosh(0.4, 400, 3000, rise=True), kR2 + D2 - 8, 0.14); put(fx, net(), kR2 + D2, 0.32); put(fx, kick(45, 0.6), kR2 + D2, 0.4)
# ovação: palmas crescendo
for k, f in enumerate(range(OV, OP, 4)): claps(f, f + 4, 1 + k // 4, 0.05)
put(fx, crowd((OP - OV) / 24, kind="amb", att=0.6), OV, 0.22); put(mus, swell(OV, OP, [110.0, 164.8, 220.0], 0.05, 0.14) if False else pad((OP - OV) / 24, [110.0, 164.8, 220.0], 0.6, 0.8), OV, 0.1)
put(mus, pad((END - OP) / 24, [130.8, 196.0, 261.6], 0.3, 1.0), OP, 0.12); claps(OP, END, 3, 0.04)
put(mus, pad((N - END) / 24, [82.4, 123.5, 164.8], 0.3, 0.8), END, 0.1); claps(END, N - 10, 1, 0.04); put(fx, kick(50, 0.5), END + 2, 0.3)
narr("/work/animador/lote3/narr/narr_r10b.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/r10b/som.wav", silence=[TL["silence"]], loopN=1)
