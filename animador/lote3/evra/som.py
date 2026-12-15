# som do #84 Evra e o almoço: clinc do prato + sting no gancho, campainha, três batidas secas (salada, frango, água) e o "sem suco",
# grilo e relógio na espera, batida cômica acelerando no circuito (bola, piscina, jacuzzi, sauna), silêncio antes da pergunta, clinc no loop
import json, os
TL = json.load(open("/work/animador/lote3/evra/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; en = TL["ends"]
q = lambda s: round(s * 24) + 2
DOOR, TABLE, WAIT, CIRC = st[1] - 2, st[2] - 2, st[3] - 2, st[4] - 2
FRZ0 = TL["virada"]; END = TL["qOn"] + 2
kYES, kSAL, kCHI, kWAT, kJUI = q(5.4), q(8.36), q(9.3), q(9.93), q(10.55)
kTWO, kPOOL, kJAC, kSAU = q(15.66), q(16.56), q(17.22), q(17.99)
def clink(): n = int(SR * 0.45); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 2300 * t) + 0.6 * np.sin(2 * np.pi * 3500 * t)) * np.exp(-t * 12)
def bell(): n = int(SR * 0.9); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 659 * t) * (t < 0.4) + np.sin(2 * np.pi * 523 * t) * (t >= 0.4)) * np.exp(-((t % 0.4)) * 4) * 0.6
def cricket(dur): n = int(SR * dur); t = np.arange(n) / SR; return np.sin(2 * np.pi * 4200 * t) * (np.sin(2 * np.pi * 30 * t) > 0.6) * (np.sin(2 * np.pi * 1.6 * t) > 0) * 0.3
def splash(): n = int(SR * 0.7); t = np.arange(n) / SR; return lp(rng.standard_normal(n), 2500) * np.exp(-t * 5)
def bubbles(dur):
    n = int(SR * dur); x = np.zeros(n)
    for i in range(int(dur * 14)):
        p = int(rng.random() * (n - 2000)); f = 400 + rng.random() * 600; t = np.arange(1200) / SR; x[p:p + 1200] += np.sin(2 * np.pi * f * (1 + 6 * t) * t) * np.exp(-t * 40) * 0.4
    return x
def steam(dur): n = int(SR * dur); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 3000) * np.sin(np.pi * t / dur) * 0.6
# 0 · gancho
put(fx, clink(), 2, 0.35); put(mus, pluck(392.0, 0.5), 12, 0.14); put(mus, pluck(523.3, 0.5), 24, 0.14); put(fx, whoosh(0.3, 500, 3000), 46, 0.14); put(mus, pad(DOOR / 24 + 0.3, [65.4, 98.0, 130.8], 0.3, 0.8), 0, 0.1)
# 1 · campainha, porta abrindo
put(fx, bell(), DOOR + 6, 0.3); put(fx, thud(140, 0.1, 0.6), kYES - 4, 0.18)
# 2 · três batidas secas e o "sem suco"
for f in (kSAL - 4, kCHI - 4, kWAT - 4): put(fx, kick(70, 0.18), f, 0.35)
put(fx, thud(90, 0.2, 1.0), kJUI - 3, 0.3); put(mus, pluck(146.8, 0.4), kJUI, 0.12)
# 3 · espera: grilo + relógio
put(fx, cricket((CIRC - WAIT) / 24), WAIT, 0.12)
for f in range(WAIT + 4, CIRC, 12): put(fx, tick(), f, 0.1)
# 4 · circuito: batida cômica acelerando
put(fx, kick(80, 0.2), kTWO - 2, 0.3); put(fx, kick(80, 0.2), kTWO + 8, 0.3); put(fx, splash(), kPOOL + 10, 0.35); put(fx, bubbles((kSAU - kJAC) / 24 + 0.3), kJAC - 4, 0.2); put(fx, steam(1.5), kSAU - 4, 0.2)
beat_bed(CIRC // 12 + 1, FRZ0 // 12, True, 0.18)
# 5 · silêncio (freeze) e a pergunta na sauna
put(fx, steam((END - FRZ0) / 24), FRZ0 + 18, 0.08); put(mus, pad((END - FRZ0 - 18) / 24, [73.4, 110.0, 146.8], 0.5, 0.8), FRZ0 + 18, 0.1)
# fim: clinc do prato, leito do quadro 0
put(fx, clink(), END + 2, 0.3); put(mus, pad((N - END) / 24, [65.4, 98.0, 130.8], 0.4, 0.8), END, 0.1)
narr("/work/animador/lote3/narr/narr_evra.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/evra/som.wav", silence=[TL["silence"]], loopN=1)
