# som do #53 Ronaldo 1998: risco de caneta + batida grave no gancho, tambores e torcida em Paris, murmúrio no aquecimento,
# silêncio antes do hotel, bipe de monitor e corredor, máquina de escrever na súmula, apito distante na volta, trilha cai na sombra, loop
import json, os
TL = json.load(open("/work/animador/lote3/r98/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2; T = TL["T"]
q = lambda s: round(s * 24) + 2
P, B, H, HO, SH, BK, SD = [s - 2 for s in st[1:8]]
def scr(dur=0.35): n = int(SR * dur); return bp(rng.standard_normal(n), 2500, 7000) * env(n, 0.01, dur * 0.5) * 0.6
def beep(): n = int(SR * 0.09); t = np.arange(n) / SR; return np.sin(2 * np.pi * 1000 * t) * env(n, 0.003, 0.06) * 0.5
def type_(): n = int(SR * 0.04); return hp(rng.standard_normal(n), 2500) * env(n, 0.001, 0.02)
# gancho
put(mus, pad(P / 24 + 0.3, [55.0, 82.4, 110.0], 0.3, 0.8), 0, 0.12); put(fx, scr(), 4, 0.25); put(fx, kick(45, 0.6), 16, 0.4); put(fx, whoosh(0.3, 400, 2500), 38, 0.12)
# Paris: tambores e torcida
put(fx, crowd((B - P) / 24, kind="amb"), P, 0.22)
for i, f in enumerate(range(P + 4, B, 12)): put(fx, thud(70 if i % 2 else 55, 0.25, 0.7), f, 0.28)
put(mus, pad((B - P) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), P, 0.09)
# aquecimento: murmúrio, toques na bola
put(fx, crowd((H - B) / 24, kind="amb", att=0.3), B, 0.12)
for f in range(B + 4, q(T["face9"]), 14): put(fx, thud(110, 0.1, 0.9), f + 10, 0.18)
put(mus, pad((TL["silence"][0] - B) / 24, [87.3, 130.8, 174.6], 0.3, 0.8), B, 0.09)
# hotel: relógio, depois pad grave
for f in range(H + 2, q(T["bed"]), 12): put(fx, tick(), f, 0.12)
put(mus, pad((HO - H) / 24, [49.0, 73.4, 98.0], 0.4, 0.8), H, 0.1)
# hospital: bipe a cada pico do monitor, corredor com whoosh
for f in range(HO, q(T["rush"])):
    if ((f - HO) * 14 + 760 - 380) % 240 < 14: put(fx, beep(), f, 0.2)
put(fx, whoosh((SH - q(T["rush"])) / 24, 300, 2000, rise=True), q(T["rush"]), 0.14); put(mus, pad((SH - HO) / 24, [55.0, 82.4, 110.0], 0.3, 0.8), HO, 0.09)
# súmula sem ele: máquina de escrever + risco
for f in range(SH + 2, SH + 10, 1): put(fx, type_(), f, 0.15)
put(fx, scr(0.4), SH + 8, 0.28); put(mus, pad((BK - SH) / 24, [49.0, 73.4, 98.0], 0.3, 0.8), SH, 0.09)
# liberado: apito distante, nome datilografado
put(fx, whistle(0.5), BK + 14, 0.08)
for f in range(q(T["back"]) + 2, q(T["back"]) + 26, 2): put(fx, type_(), f, 0.18)
put(mus, pad((SD - BK) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), BK, 0.1)
# sombra: trilha cai; placar com batida grave
put(fx, crowd((q(T["score"]) - SD) / 24, kind="amb", att=0.4), SD, 0.08); put(mus, pad((END - SD) / 24, [41.2, 61.7, 82.4], 0.5, 1.0), SD, 0.1)
put(fx, kick(40, 0.7), q(T["score"]) + 10, 0.4)
# pergunta final e loop
put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.3, 0.8), END, 0.12); put(fx, kick(45, 0.6), END + 2, 0.35); put(fx, scr(), N - 14, 0.2)
narr("/work/animador/lote3/narr/narr_r98.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/r98/som.wav", silence=[TL["silence"]], loopN=1)
