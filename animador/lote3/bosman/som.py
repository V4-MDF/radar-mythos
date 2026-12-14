# som do #65 Bosman: batida seca do carimbo no gancho, relógio de parede, telefone antigo tocando, carimbo + tesoura cortando papel,
# passos com eco na escadaria, tique-taque acelerando nos cinco anos, 0,5 s de silêncio com o martelo no alto, martelo + respiro da plateia,
# a trilha que sobe na porta aberta, caixa registradora discreta, a trilha caindo e vento no estádio vazio, e o carimbo de novo no loop
import json, os
TL = json.load(open("/work/animador/lote3/bosman/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
st = TL["starts"]; en = TL["ends"]
DESK, PHONE, NO, STAIRS, YEARS, WINS = st[1] - 2, st[2] - 2, st[3] - 2, st[4] - 2, st[5] - 2, st[6] - 2
DOOR, RICH, ALONE = st[7] + 16, st[8] - 2, st[9] - 2
END = TL["qOn"] + 2
W = TL["virada"]; SIL = TL["silence"]; FRZ = 18
q = lambda s: round(s * 24) + 2
kNO, kSL, kDK, kEX, kGO = q(11.56), q(12.17), q(9.32) + 6, q(24.95), q(29.63)
def stampS(): return thud(80, 0.22, 1.0)
def ring(dur=0.9):
    n = int(SR * dur); t = np.arange(n) / SR; x = (np.sin(2 * np.pi * 820 * t) + np.sin(2 * np.pi * 1040 * t)) * (np.sin(2 * np.pi * 22 * t) > 0); return x * np.clip((dur - t) / 0.05, 0, 1) * 0.5
def snip(): n = int(SR * 0.12); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 2500) * np.exp(-t * 40)
def till(): n = int(SR * 0.5); t = np.arange(n) / SR; return np.sin(2 * np.pi * 2637 * t) * np.exp(-t * 7) * 0.6 + np.sin(2 * np.pi * 3136 * t) * np.exp(-t * 9) * 0.4
def wind(dur): n = int(SR * dur); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 200, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.3 * t)) * np.sin(np.pi * t / dur)
# 0 · gancho: carimbo seco + nota grave
put(fx, stampS(), 2, 0.5); put(mus, pad(DESK / 24 + 0.3, [55.0, 82.4, 110.0], 0.3, 0.8), 0, 0.12)
# 1 · Bélgica 1990: relógio de parede
for f in range(DESK + 2, PHONE, 24): put(fx, tick(), f, 0.12); put(fx, tick(), f + 12, 0.07)
put(mus, pad((PHONE - DESK) / 24, [65.4, 98.0, 130.8], 0.4, 0.8), DESK, 0.1)
# 2 · telefone antigo tocando, atende
for f in range(PHONE + 2, kDK, 30): put(fx, ring(0.9), f, 0.16)
put(fx, thud(200, 0.08, 0.7), kDK + 6, 0.2)
# 3 · carimbo no "no", tesoura no "slashes"
put(fx, stampS(), kNO, 0.55); put(fx, whoosh(0.3, 600, 3000), kSL - 6, 0.1)
for i in range(4): put(fx, snip(), kSL + 6 + i * 4, 0.22)
put(mus, pluck(146.8, 0.8), kNO + 2, 0.12)
# 4 · escadaria: passos com eco
for i, f in enumerate(range(STAIRS + 4, YEARS, 9)):
    put(fx, thud(140, 0.06, 0.5), f, 0.14); put(fx, lp(thud(140, 0.06, 0.5), 1200), f + 5, 0.05)
# 5 · cinco anos: tique-taque acelerando; 0,5 s de silêncio (martelo no alto)
f = YEARS; gap = 12.0
while f < SIL[0] - 2: put(fx, tick(), int(f), 0.11); f += gap; gap = max(3.0, gap * 0.86)
put(mus, pad((SIL[0] - YEARS) / 24, [73.4, 110.0, 146.8], 0.4, 0.4), YEARS, 0.1)
# 6 · o martelo desce (freeze) e o respiro da plateia; o carimbo FREE
swell(SIL[1], W, [130.8, 164.8, 196.0, 261.6], 0.03, 0.16)
put(fx, kick(50, 0.45), W, 0.6); put(fx, thud(100, 0.3, 1.0), W, 0.35); put(fx, crowd(2.2, kind="amb", att=0.2, off=4.0), W + 3, 0.18)
put(fx, stampS(), W + FRZ + 4, 0.45); put(mus, chime(523.3, 1.2), W + FRZ + 5, 0.14)
# 7 · a porta: a trilha sobe
beat_bed((W + FRZ) // 12 + 2, ALONE // 12, True, 0.2)
put(fx, whoosh(0.8, 300, 2500, rise=True), DOOR, 0.12)
# 8 · os salários explodem: caixa registradora discreta
put(fx, till(), kEX, 0.18); put(fx, till(), kEX + 24, 0.1)
# 9 · estádio vazio: a trilha cai, vento, os refletores desligando
put(fx, wind((END - ALONE) / 24), ALONE, 0.16); put(mus, pad((END - ALONE) / 24, [55.0, 65.4, 82.4], 0.6, 1.0), ALONE, 0.15)
for f in range(kGO, END, 12): put(fx, thud(60, 0.15, 0.6), f, 0.18)
# fim: o carimbo de novo, leito do quadro 0 (loop)
put(fx, stampS(), END + 4, 0.4); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), END, 0.12)
narr("/work/animador/lote3/narr/narr_bosman.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/bosman/som.wav", silence=[TL["silence"]], loopN=1)
