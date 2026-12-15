# som do #78 Haaland: batida grave e a fita puxada no gancho, chuva leve em Leeds e o corte para a Noruega, batidas acelerando a cada gol (1…9),
# talher no prato, zumbido de tela nos óculos, silêncio no quarto, a fita sendo puxada e a respiração pelo nariz, batida grave no loop
import json, os
TL = json.load(open("/work/animador/lote3/haaland/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; en = TL["ends"]
q = lambda s: round(s * 24) + 2
LEEDS, NINE, DIET, GLASS = st[1] - 2, st[2] - 2, st[3] - 2, st[4] - 2
SLEEP = en[4] + 2; END = TL["qOn"] + 2
kNOR, kNINE, kH, kL, kG, kB, kT, kN = q(8.78) - 10, q(14.71), q(20.36), q(21.37), q(25.17), q(26.31), q(29.51), q(32.23)
def rip(): n = int(SR * 0.28); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 1800) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 38 * t))) * np.exp(-t * 7)
def rainS(dur): n = int(SR * dur); return bp(rng.standard_normal(n), 1500, 6000) * 0.5
def hum(dur): n = int(SR * dur); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 120 * t) * 0.5 + np.sin(2 * np.pi * 240 * t) * 0.2) * np.sin(np.pi * t / dur)
def breath(dur=1.6): n = int(SR * dur); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 300, 1400) * np.sin(np.pi * t / dur) ** 2
def clink(): n = int(SR * 0.4); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 2400 * t) + 0.6 * np.sin(2 * np.pi * 3700 * t)) * np.exp(-t * 14)
# 0 · gancho
put(fx, kick(50, 0.4), 0, 0.5); put(fx, whoosh(0.3, 500, 3000), 22, 0.12); put(fx, rip(), 36, 0.45); put(mus, pad(LEEDS / 24 + 0.3, [55.0, 82.4, 110.0], 0.3, 0.8), 0, 0.12)
# 1 · Leeds: chuva leve; corte para a Noruega (pluck)
put(fx, rainS((kNOR - LEEDS) / 24), LEEDS, 0.1); put(mus, pluck(196.0, 0.7), LEEDS + 6, 0.12)
put(fx, whoosh(0.4, 400, 2800, rise=True), kNOR - 8, 0.14); put(fx, crowd((NINE - kNOR) / 24, kind="cheer", att=0.1, off=2.0), kNOR, 0.2)
# 2 · nove gols: batida a cada gol, acelerando; torcida sobe
T = []
for i in range(9):
    u = (i + 1) / 9; T.append(int(round(NINE + 18 + (kNINE - NINE - 18) * (1 - (1 - u) ** 1.6))))
for i, f in enumerate(T): put(fx, kick(60 + 6 * i, 0.25), f, 0.32 + 0.02 * i); put(fx, net(), f + 1, 0.12)
put(fx, crowd((DIET - NINE) / 24, kind="amb", off=6.0), NINE, 0.18); put(fx, crowd(2.0, kind="cheer", att=0.1, off=8.0), kNINE, 0.32); put(mus, chime(784.0, 1.0), kNINE + 2, 0.12)
# 3 · prato: talher
put(fx, clink(), kH, 0.25); put(fx, clink(), kL, 0.25); put(mus, pad((GLASS - DIET) / 24, [65.4, 98.0, 130.8], 0.4, 0.8), DIET, 0.1)
# 4 · óculos: zumbido de tela
put(fx, hum((SLEEP - GLASS) / 24), GLASS, 0.08); put(fx, whoosh(0.3, 600, 2600), kG - 4, 0.1); put(mus, pluck(261.6, 0.6), kB, 0.1)
# 5 · quarto: silêncio, a fita, respiração pelo nariz
put(fx, rip(), kT - 2, 0.35); put(fx, thud(120, 0.1, 0.6), kT, 0.18)
for f in range(kT + 30, END - 10, 40): put(fx, breath(1.5), f, 0.16)
put(mus, pad((END - SLEEP) / 24, [55.0, 65.4, 82.4], 0.6, 1.0), SLEEP + 20, 0.12)
# fim: batida grave, leito do quadro 0
put(fx, kick(50, 0.4), END + 2, 0.4); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), END, 0.12)
narr("/work/animador/lote3/narr/narr_haaland.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/haaland/som.wav", silence=[TL["silence"]], loopN=1)
