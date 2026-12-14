# som do #10 Ronaldinho × o goleiro inglês (Copa 2002): tambores de torcida sob o sol, murmúrio na falta, passos do goleiro na grama,
# o toque + freeze + 0,5 s de silêncio, a bola em câmera lenta (whoosh longo), rede e explosão no 2–1, apito e o cartão,
# uma nota grave no choro, dois "carimbos" na tela dividida, e o leito do quadro 0 no loop
import json, os
TL = json.load(open("/work/animador/lote3/ronaldinho02/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
st = TL["starts"]; en = TL["ends"]
STAD, FK, GK, HIT0, RED, TEARS, QUOTE = st[1] - 2, st[2] - 2, st[3] - 2, st[4] - 12, st[6] - 2, st[7] - 2, st[8] - 2
HIT = TL["HOLDS"][0][0]; IN = TL["virada"]; LOOP = HIT + 28
END = TL["qOn"] + 2
def drum(): return thud(70, 0.25, 0.8)
# 0 · gancho: estádio abafado + nota
put(fx, lp(crowd(STAD / 24 + 0.3, kind="amb", off=1.5), 900), 0, 0.14); put(mus, pad(STAD / 24 + 0.3, [55.0, 82.4, 110.0], 0.3, 0.8), 0, 0.12)
# 1 · quartas: tambores na grade de 12 quadros + torcida
put(fx, crowd((FK - STAD) / 24, kind="amb", off=4.0), STAD, 0.2)
for f in range(STAD - STAD % 12 + 12, FK, 12): put(fx, drum(), f, 0.22 if (f // 12) % 2 else 0.14)
put(mus, pluck(220.0, 0.5), STAD + 12, 0.12)
# 2 · a falta: murmúrio crescendo, passos de quem corre
put(fx, crowd((GK - FK) / 24, kind="amb", off=8.0), FK, 0.2)
for f in range(FK + 4, GK, 6): put(fx, thud(160, 0.05, 0.4), f, 0.06)
# 3 · o goleiro: dois passos na grama, a torcida baixa
put(fx, lp(crowd((HIT0 - GK) / 24, kind="amb", off=11.0), 1200), GK, 0.14)
for f in (GK + 12, GK + 26): put(fx, thud(130, 0.07, 0.5), f, 0.16)
put(mus, pluck(196.0, 0.6), GK + 44, 0.1)
# 4 · o toque (freeze) e 0,5 s de silêncio
put(fx, lp(crowd((HIT - HIT0) / 24, kind="amb", off=13.0), 1000), HIT0, 0.12)
for f in range(HIT - 22, HIT, 5): put(fx, thud(150, 0.05, 0.4), f, 0.08)
put(fx, kick(60, 0.35), HIT, 0.5)
# 5 · câmera lenta: whoosh longo, tique grave, rede e explosão no 2–1
put(fx, whoosh((IN - LOOP) / 24 + 0.3, 250, 1800, rise=True), LOOP, 0.18); swell(LOOP, IN, [130.8, 164.8, 196.0, 261.6], 0.03, 0.2)
put(fx, net(), IN, 0.4); put(fx, kick(48, 0.4), IN, 0.35); put(mus, chime(659.3, 1.2), IN + 2, 0.14)
put(fx, crowd((RED - IN) / 24 + 0.3, kind="cheer", att=0.1, off=6.0), IN + 2, 0.38)
beat_bed(IN // 12 + 1, RED // 12, True, 0.22)
# 6 · apito, o cartão
put(fx, crowd((TEARS - RED) / 24, kind="amb", off=16.0), RED, 0.16); put(fx, whistle(0.6), RED + 4, 0.26); put(fx, thud(90, 0.2, 1.0), RED + 16, 0.3)
# 7 · o choro: uma nota grave, torcida longe
put(fx, lp(crowd((QUOTE - TEARS) / 24, kind="amb", off=19.0), 600), TEARS, 0.1); put(mus, pad((QUOTE - TEARS) / 24, [55.0, 65.4, 82.4], 0.6, 1.0), TEARS, 0.16)
# 8 · tela dividida: dois carimbos
put(fx, whoosh(0.4, 500, 3000), QUOTE, 0.14); put(fx, thud(110, 0.15, 0.9), QUOTE + 8, 0.2); put(fx, thud(90, 0.15, 0.9), QUOTE + int((END - QUOTE) * 0.55), 0.2)
put(mus, pad((END - QUOTE) / 24, [65.4, 98.0, 130.8], 0.4, 0.9), QUOTE, 0.1)
# fim: leito do quadro 0 (loop)
put(fx, lp(crowd((N - END) / 24, kind="amb", off=1.5), 900), END, 0.14); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), END, 0.12)
narr("/work/animador/lote3/narr/narr_ronaldinho02.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/ronaldinho02/som.wav", silence=[TL["silence"]], loopN=1)
