# som do #96: 'shing' + 'shhh' + chute no gancho, rede e torcida do gol de ouro, tambor caribenho, torcida rival, 0,5 s de silêncio antes da rede do gol contra, perseguição, 'ding', 'pling pling', buzina, loop no 'shhh'
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/barbados/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = [s - 2 for s in TL["starts"]]; END = N
q = lambda s: round(s * 24) + 2
def shing(): n = int(SR * 0.6); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 2600 * t) + np.sin(2 * np.pi * 3900 * t)) * np.exp(-t * 6) * 0.3
def shh(): n = int(SR * 0.6); return bp(rng.standard_normal(n), 2500, 7000) * env(n, 0.08, 0.2) * 0.4
def ding(f0=1320, d=0.7): n = int(SR * d); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f0 * t) + 0.4 * np.sin(2 * np.pi * f0 * 2.01 * t)) * np.exp(-t * 5) * 0.5
def drum(f0=180): n = int(SR * 0.3); t = np.arange(n) / SR; return np.sin(2 * np.pi * f0 * t * (1 - 0.3 * t)) * np.exp(-t * 14) * 0.7
def horn(d=0.8): n = int(SR * d); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 330 * t)) * 0.15 * env(n, 0.02, 0.1)
P = [[73.4, 110.0, 146.8], [82.4, 123.5, 164.8], [65.4, 98.0, 130.8], [61.7, 92.5, 123.5]]
for i in range(len(st)):
    a = st[i]; b = st[i + 1] if i + 1 < len(st) else END
    put(mus, pad((b - a) / 24 + 0.2, P[i % 4], 0.3, 0.8), a, 0.09)
put(fx, shing(), 4, 0.3); put(fx, shh(), 12, 0.35); put(fx, kick(70, 0.4), 26, 0.3); put(fx, net(), 50, 0.2)
put(fx, net(), st[1] + 14, 0.3); put(fx, crowd(2.0, kind="amb", att=0.3), st[1] + 14, 0.2)
for f in range(st[2], st[4], 9): put(fx, drum(160 + 40 * ((f // 9) % 3)), f, 0.25)
put(fx, net(), q(14.57), 0.25); put(fx, crowd((st[6] - q(14.57)) / 24, kind="amb", att=0.5), q(14.57), 0.2)
for f in range(q(18.56), q(19.78), 14): put(fx, kick(80, 0.2), f, 0.2)
put(fx, net(), q(20.78), 0.4); put(fx, thud(60), q(20.78), 0.3)
for f in range(st[7], st[8], 6): put(fx, tick(), f, 0.12)
put(fx, ding(), st[8] + 4, 0.25)
put(fx, ding(1760, 0.3), st[9] + 30, 0.25); put(fx, ding(2200, 0.3), st[9] + 40, 0.25)
put(fx, horn(), st[10] + 4, 0.3); put(fx, shh(), END - 12, 0.3)
narr("/work/animador/lote3/narr/narr_barbados.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/barbados/som.wav", silence=[TL["silence"]], loopN=1)
