# som do #19 cartão vermelho: clique do semáforo no gancho, murmúrio de Wembley, apito na expulsão, vaias crescendo, papel, chuva e limpador no carro,
# 0,5 s de silêncio antes do "red", impacto no cartão de 1970, silêncio no "0 red cards", loop
import json, os
TL = json.load(open("/work/animador/lote3/redcard/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2
q = lambda s: round(s * 24) + 2
WE, MI, RE, PA, CA, CD, ZE = [s - 2 for s in st[1:8]]
def click(): n = int(SR * 0.04); return hp(rng.standard_normal(n), 2000) * env(n, 0.001, 0.02) * 0.8
def paper(): n = int(SR * 0.4); return bp(rng.standard_normal(n), 1500, 6000) * env(n, 0.02, 0.2) * 0.5
def rain(dur): n = int(SR * dur); return hp(rng.standard_normal(n), 3000) * 0.15
put(fx, click(), 2, 0.3); put(mus, pad(WE / 24 + 0.3, [55.0, 82.4, 110.0], 0.3, 0.8), 0, 0.1); put(fx, rain(WE / 24), 0, 0.08); put(fx, click(), 44, 0.2)
put(fx, crowd((MI - WE) / 24, kind="amb", att=0.3), WE, 0.18); put(mus, pad((MI - WE) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), WE, 0.09)
put(fx, crowd((RE - MI) / 24, kind="amb", att=0.3), MI, 0.18); put(fx, whistle(0.8), q(9.0), 0.14); put(mus, pad((RE - MI) / 24, [61.7, 92.5, 123.5], 0.3, 0.8), MI, 0.09)
put(fx, swell(RE, PA, [110.0, 146.8], 0.02, 0.06) if False else crowd((PA - RE) / 24, kind="amb", att=1.5), RE, 0.28); put(mus, pad((PA - RE) / 24, [55.0, 82.4, 110.0], 0.3, 0.8), RE, 0.09)
put(fx, paper(), PA + 4, 0.3); put(fx, kick(55, 0.4), PA + 26, 0.3); put(mus, pad((CA - PA) / 24, [82.4, 123.5, 164.8], 0.3, 0.8), PA, 0.09)
put(fx, rain((CD - CA) / 24), CA, 0.12)
for f in range(CA, q(25.24), 38): put(fx, whoosh(0.4, 300, 1200), f, 0.06)
put(mus, pad((q(25.6) - CA) / 24, [65.4, 98.0, 130.8], 0.3, 0.6), CA, 0.1); put(fx, click(), q(25.24), 0.3); put(fx, click(), q(25.81), 0.35); put(fx, kick(40, 0.7), q(25.81), 0.35)
put(mus, pad((CD - q(25.81)) / 24 + 0.2, [55.0, 82.4, 110.0], 0.2, 0.6), q(25.81), 0.12)
put(fx, crowd((ZE - CD) / 24, kind="amb", att=0.3), CD, 0.15); put(fx, kick(50, 0.5), CD + 8, 0.35); put(mus, pad((ZE - CD) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), CD, 0.1)
put(mus, pad((END - ZE) / 24, [61.7, 92.5, 123.5], 0.5, 1.0), ZE, 0.09)
put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.3, 0.8), END, 0.1); put(fx, click(), END + 2, 0.3); put(fx, rain((N - END) / 24), END, 0.08)
narr("/work/animador/lote3/narr/narr_redcard.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/redcard/som.wav", silence=[TL["silence"]], loopN=1)
