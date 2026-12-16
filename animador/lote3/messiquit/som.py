# som do #21 Messi largou a seleção: batida grave e vestiário abafado no gancho, apito e o "uuh" da torcida no pênalti perdido,
# três "clinks" das medalhas, flashes e ambiente abafado na zona mista, chuva e coro distante em Buenos Aires, a trilha subindo na volta,
# 0,8 s de silêncio no escuro, o gol de 2022 com a torcida explodindo, a taça no auge, batida grave no loop
import json, os
TL = json.load(open("/work/animador/lote3/messiquit/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]
q = lambda s: round(s * 24) + 2
MISS, MED, PRESS, RAIN, BACK = [x - 2 for x in st[1:6]]
DK0, DK1 = TL["silence"]; FRZ0 = TL["virada"]; LIFT = st[7] - 2; END = TL["qOn"] + 2
kSTEPS, kMISS, kLOSE, kTHIRD, kF3, kFANS, kSC = [q(x) for x in (6.15, 7.28, 8.79, 9.63, 10.43, 19.31, 29.59)]
def clink(): n = int(SR * 0.6); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1900 * t) + 0.7 * np.sin(2 * np.pi * 2950 * t) + 0.4 * np.sin(2 * np.pi * 4100 * t)) * np.exp(-t * 7)
def rainn(dur): n = int(SR * dur); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 1500, 7000) * np.minimum(1, np.minimum(t / 0.3, (dur - t) / 0.3))
def boom(): n = int(SR * 1.2); t = np.arange(n) / SR; return lp(rng.standard_normal(n), 400) * np.exp(-t * 3) + 0.5 * np.sin(2 * np.pi * 60 * t) * np.exp(-t * 5)
def snap(): n = int(SR * 0.12); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 2500) * np.exp(-t * 60)
# 0 · gancho
put(fx, kick(48, 0.6), 2, 0.4); put(fx, kick(48, 0.6), 26, 0.3); put(mus, pad(MISS / 24 + 0.3, [55.0, 82.4, 110.0], 0.3, 0.8), 0, 0.1); put(fx, whoosh(0.3, 500, 3000), 46, 0.12)
# 1 · o pênalti de 2016
put(fx, crowd((kMISS - MISS) / 24, kind="amb"), MISS, 0.22); put(fx, whistle(0.4), kSTEPS - 10, 0.2); put(fx, thud(120, 0.12, 0.8), kMISS - 4, 0.3)
put(fx, crowd((MED - kMISS) / 24 + 0.4, kind="amb", att=0.05), kMISS, 0.32)
# 2 · as medalhas
for f in (kLOSE - 4 + 6, kTHIRD - 4 + 6, kF3 - 4 + 6): put(fx, clink(), f, 0.28)
put(mus, pad((PRESS - MED) / 24, [58.3, 87.3, 116.5], 0.5, 0.8), MED, 0.09)
# 3 · zona mista
for f in range(PRESS + 3, RAIN, 9): put(fx, snap(), f, 0.08, pan=((f // 9) % 3 - 1) * 0.5)
put(mus, pad((RAIN - PRESS) / 24, [55.0, 65.4, 82.4], 0.6, 0.8), PRESS, 0.08)
# 4 · chuva e coro distante
put(fx, rainn((BACK - RAIN) / 24), RAIN, 0.2); put(fx, lp(crowd((BACK - kFANS) / 24, kind="amb", att=0.6), 900), kFANS, 0.22)
# 5 · a mão pega a camisa: a trilha começa a subir → silêncio no escuro
swell(BACK, DK0, [65.4, 98.0, 130.8], 0.03, 0.22)
# 6 · 2022: a marca, o gol, a explosão
put(fx, crowd((kSC - DK1) / 24, kind="amb"), DK1, 0.2); put(fx, whistle(0.4), q(28.61) - 6, 0.18); put(fx, thud(120, 0.12, 0.8), kSC - 4, 0.3)
put(fx, crowd((LIFT - kSC) / 24 + 1.0, kind="amb", att=0.05), kSC, 0.36); put(fx, boom(), kSC, 0.3)
# 7 · a taça
beat_bed(LIFT // 12, END // 12, True, 0.2); put(mus, pad((END - LIFT) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), LIFT, 0.12)
# fim: batida grave e vestiário
put(fx, kick(48, 0.6), END + 2, 0.4); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), END, 0.1)
narr("/work/animador/lote3/narr/narr_messiquit.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/messiquit/som.wav", silence=[TL["silence"]], loopN=1)
