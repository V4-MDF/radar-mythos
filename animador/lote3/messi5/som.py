# som do #82 Messi 5 segredos: papel amassando no gancho, caneta e talheres no guardanapo, tique-taque na régua e no calendário,
# whoosh e torcida na cavadinha, silêncio no calendário de 2012, contador rápido com batida até o 91 (congela), dois sinos nas bolas douradas, papel no loop
import json, os
TL = json.load(open("/work/animador/lote3/messi5/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]
q = lambda s: round(s * 24) + 2
ONE, TWO, THREE, FOUR, FIVE = [x - 2 for x in (st[1], st[2], st[3], st[4], st[5])]
SIL0, SIL1 = TL["silence"]; FRZ0 = TL["virada"]; END = TL["qOn"] + 2
kNAP, k13, kNEED, kCHIP, kPASS, k91, kOLD, k14, k22 = [q(x) for x in (6.58, 8.22, 13.35, 17.29, 18.81, 22.99, 25.84, 33.58, 34.61)]
def crumple(dur): n = int(SR * dur); t = np.arange(n) / SR; x = bp(rng.standard_normal(n), 1500, 7000) * (rng.random(n) > 0.6); return lp(x, 6000) * np.sin(np.pi * t / dur)
def scribble(dur): n = int(SR * dur); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 2500, 6000) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) * 0.5
def bell(f): n = int(SR * 1.4); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) + 0.3 * np.sin(2 * np.pi * f * 5.4 * t)) * np.exp(-t * 3) * 0.6
# 0 · gancho
put(fx, crumple(0.6), 10, 0.3); put(mus, pluck(587.3, 0.5), 24, 0.12); put(fx, whoosh(0.3, 500, 3000), 44, 0.13); put(mus, pad(ONE / 24 + 0.3, [73.4, 110.0, 146.8], 0.3, 0.8), 0, 0.09)
# 1 · o guardanapo
put(mus, chime(784.0, 0.6), ONE + 2, 0.1); put(fx, crumple(0.5), kNAP - 8, 0.22); put(fx, scribble((k13 - kNAP) / 24), kNAP, 0.25)
put(mus, pad((TWO - ONE) / 24, [87.3, 130.8, 174.6], 0.5, 0.8), ONE, 0.08)
# 2 · régua e calendário
put(mus, chime(784.0, 0.6), TWO + 2, 0.1)
for f in range(TWO + 6, THREE, 12): put(fx, tick(), f, 0.1)
put(mus, pad((THREE - TWO) / 24, [65.4, 98.0, 130.8], 0.5, 0.8), TWO, 0.08)
# 3 · a cavadinha
put(mus, chime(784.0, 0.6), THREE + 2, 0.1); put(fx, crowd((SIL0 - THREE) / 24, kind="amb"), THREE, 0.2); put(fx, whoosh(0.5, 400, 3000, True), kCHIP, 0.2); put(fx, crowd((SIL0 - kPASS) / 24, kind="amb", att=0.05), kPASS - 4, 0.34)
# silêncio (calendário virando)
# 4 · o contador até o 91
put(mus, chime(784.0, 0.6), FOUR + 2, 0.1); beat_bed(FOUR // 12, FRZ0 // 12, True, 0.2)
for f in range(FOUR + 4, k91 + 12, 3): put(fx, tick(), f, 0.08)
put(fx, kick(50, 0.5), FRZ0, 0.4); put(mus, pad((FIVE - FRZ0) / 24, [73.4, 110.0, 146.8], 0.4, 0.8), FRZ0, 0.1)
# 5 · as duas bolas douradas
put(mus, chime(784.0, 0.6), FIVE + 2, 0.1); put(mus, bell(659.3), k14 - 4, 0.2); put(mus, bell(880.0), k22 - 2, 0.2); put(mus, pad((END - FIVE) / 24, [87.3, 130.8, 174.6], 0.4, 0.8), FIVE, 0.09)
# fim: papel amassando
put(fx, crumple(0.6), END + 4, 0.28); put(mus, pad((N - END) / 24, [73.4, 110.0, 146.8], 0.4, 0.8), END, 0.1)
narr("/work/animador/lote3/narr/narr_messi5.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/messi5/som.wav", silence=[TL["silence"]], loopN=1)
