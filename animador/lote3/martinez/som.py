# som do #85 o goleiro e a lei: apito curto e grito no gancho, torcida abafada e batimento nos pênaltis, a luva na bola,
# o "uuh" no chute para fora e a explosão do título, congelamento em silêncio, carimbo e papel na lei, apito no loop
import json, os
TL = json.load(open("/work/animador/lote3/martinez/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]
q = lambda s: round(s * 24) + 2
FIN, SAVE, CHAMP, LAW = [x - 2 for x in st[1:5]]
FRZ0 = TL["virada"]; END = TL["qOn"] + 2
kPEN, kSAVES, kMIND, kARG, kADD, kNOD, kNOT = [q(x) for x in (5.68, 9.14, 9.93, 12.13, 16.04, 19.61, 20.27)]
def heart(dur):
    n = int(SR * dur); x = np.zeros(n)
    for b in np.arange(0, dur, 0.75):
        for d in (0, 0.18): p = int((b + d) * SR); t = np.arange(int(SR * 0.15)) / SR; seg = np.sin(2 * np.pi * 50 * t) * np.exp(-t * 30); x[p:p + len(seg)] += seg[:max(0, n - p)]
    return x
def stampS(): n = int(SR * 0.5); t = np.arange(n) / SR; return lp(rng.standard_normal(n), 900) * np.exp(-t * 18) + 0.6 * np.sin(2 * np.pi * 70 * t) * np.exp(-t * 14)
def paper(dur): n = int(SR * dur); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 2000, 6000) * np.sin(np.pi * t / dur) ** 2
# 0 · gancho
put(fx, whistle(0.25), 2, 0.2); put(fx, crowd(0.9, kind="amb", att=0.05), 24, 0.25); put(mus, pad(FIN / 24 + 0.2, [61.7, 92.5, 123.5], 0.3, 0.8), 0, 0.1); put(fx, thud(60, 0.4, 0.9), 46, 0.3)
# 1 · pênaltis: torcida abafada e batimento
put(fx, lp(crowd((SAVE - FIN) / 24, kind="amb"), 1000), FIN, 0.22); put(fx, heart((SAVE - kPEN) / 24), kPEN, 0.3)
# 2 · a luva na bola, a bola jogada longe
put(fx, thud(140, 0.15, 1.0), kSAVES + 4, 0.35); put(fx, crowd(1.0, kind="amb", att=0.05), kSAVES + 4, 0.3); put(fx, whoosh(0.4, 600, 2600), kMIND + 2, 0.18)
# 3 · para fora e o título; silêncio no congelamento
put(fx, whoosh(0.35, 400, 2400), CHAMP + 2, 0.18); put(fx, crowd((FRZ0 - kARG) / 24, kind="amb", att=0.05), kARG - 2, 0.38)
beat_bed(kARG // 12, FRZ0 // 12, True, 0.18)
# 4 · a lei: papel, carimbo, riscos
put(fx, paper(0.6), LAW + 2, 0.18); put(fx, stampS(), kADD, 0.45); put(mus, pad((END - LAW) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), LAW, 0.09)
for f in (kNOD + 4, kNOT + 4): put(fx, whoosh(0.2, 1200, 4000), f, 0.16); put(fx, thud(90, 0.12, 0.6), f + 6, 0.22)
# fim: apito e o grito do quadro 0
put(fx, whistle(0.25), END + 2, 0.2); put(mus, pad((N - END) / 24, [61.7, 92.5, 123.5], 0.4, 0.8), END, 0.1)
narr("/work/animador/lote3/narr/narr_martinez.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/martinez/som.wav", silence=[TL["silence"]], loopN=1)
