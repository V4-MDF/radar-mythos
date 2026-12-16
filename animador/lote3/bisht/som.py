# som do #115 bisht: estádio + flashes no gancho, fogos e torcida na final, passos e um "espera" grave no emir, o manto descendo (whoosh de pano),
# carrilhão nos três usos do bisht, a taça subindo com swell e silêncio no congelamento, estúdio de TV seco, púlpito, caixa registradora no milhão, loop
import json, os
TL = json.load(open("/work/animador/lote3/bisht/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; en = TL["ends"]
q = lambda s: round(s * 24) + 2
FIN, DRP, BIS, LIFT, TV, ORG, OFF = [x - 2 for x in st[1:8]]
FRZ0 = TL["virada"]; END = TL["qOn"] + 2
kARG, kSTOP, kDRAPE, kROBE, kROY, kGRO, kGRA, kGIFT, kIN, kSAID, kHON, kMIL = [q(x) for x in (4.97, 8.37, 9.28, 11.01, 15.79, 16.37, 17.08, 17.55, 20.85, 25.07, 30.0, 34.6)]
def snap(): n = int(SR * 0.12); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 2500) * np.exp(-t * 60)
def boom(): n = int(SR * 1.2); t = np.arange(n) / SR; return lp(rng.standard_normal(n), 400) * np.exp(-t * 3) + 0.5 * np.sin(2 * np.pi * 60 * t) * np.exp(-t * 5)
def cloth(dur): n = int(SR * dur); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 300, 1800) * np.sin(np.pi * t / dur) ** 2
def register(): n = int(SR * 0.9); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 2600 * t) + np.sin(2 * np.pi * 3300 * t)) * np.exp(-t * 6) * 0.5 + hp(rng.standard_normal(n), 3000) * np.exp(-t * 40)
# 0 · gancho: torcida, flashes, brilho na borda, corte no "?"
put(fx, crowd((FIN + 10) / 24, kind="amb"), 0, 0.22)
for f in (2, 14, 27, 40): put(fx, snap(), f, 0.16, pan=(f % 3 - 1) * 0.4)
put(mus, chime(784.0, 0.8), 24, 0.12); put(fx, whoosh(0.3, 500, 3000), 46, 0.14); put(mus, pluck(523.3, 0.5), 50, 0.12)
# 1 · final: fogos e a explosão da torcida no "Argentina"
for f in (FIN + 4, FIN + 20, kARG + 2): put(fx, boom(), f, 0.22)
put(fx, crowd((DRP - kARG) / 24 + 0.5, kind="amb", att=0.1), kARG - 2, 0.3)
# 2 · passos, o "espera", o pano descendo, o manto assentado
for f in range(DRP + 4, kSTOP, 10): put(fx, thud(110, 0.08, 0.4), f, 0.12)
put(fx, thud(70, 0.3, 0.8), kSTOP - 1, 0.25); put(fx, cloth(1.6), kDRAPE, 0.3); put(mus, chime(659.3, 0.9), kROBE, 0.12)
put(mus, pad((BIS - DRP) / 24, [73.4, 110.0, 146.8], 0.6, 0.8), DRP, 0.08)
# 3 · o bisht: carrilhão em cada uso e no presente
for f, hz in ((kROY, 523.3), (kGRO, 659.3), (kGRA, 784.0), (kGIFT, 1046.5)): put(mus, chime(hz, 0.8), f - 3, 0.13)
put(mus, pad((LIFT - BIS) / 24, [87.3, 130.8, 174.6], 0.6, 0.8), BIS, 0.08)
# 4 · a taça sobe: batida, swell, silêncio no congelamento
beat_bed(LIFT // 12, FRZ0 // 12, True, 0.2); put(fx, crowd((FRZ0 - LIFT) / 24, kind="amb", att=0.2), LIFT, 0.3); put(fx, whoosh(0.4, 300, 2500, True), kIN - 8, 0.15)
# 5 · estúdio de TV (bip e zumbido) → a camisa coberta (pano)
put(fx, chime(1318.5, 0.3), TV + 2, 0.08); put(mus, pad((ORG - TV) / 24, [65.4, 77.8, 98.0], 0.4, 0.8), TV, 0.07); put(fx, cloth(1.2), kSAID + 6, 0.25)
# 6 · púlpito → a honra (carrilhão + confete)
put(fx, thud(90, 0.12, 0.5), ORG + 2, 0.15); put(mus, chime(784.0, 0.9), kHON, 0.12); put(mus, pad((OFF - kHON) / 24, [98.0, 146.8, 196.0], 0.4, 0.8), kHON, 0.09)
# 7 · o milhão: contador (ticks) e caixa registradora
for f in range(kMIL - 10, kMIL + 6, 2): put(fx, tick(), f, 0.08)
put(fx, register(), kMIL + 6, 0.3); put(mus, pad((END - OFF) / 24, [73.4, 110.0, 146.8], 0.4, 0.8), OFF, 0.08)
# fim: volta ao quadro 0
put(fx, crowd((N - END) / 24, kind="amb"), END, 0.2); put(fx, snap(), END + 4, 0.14); put(mus, pad((N - END) / 24, [65.4, 98.0, 130.8], 0.4, 0.8), END, 0.1)
narr("/work/animador/lote3/narr/narr_bisht.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/bisht/som.wav", silence=[TL["silence"]], loopN=1)
