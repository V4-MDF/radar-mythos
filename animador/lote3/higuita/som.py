# som do #81 Higuita (Wembley 1995): estádio noturno, whoosh no gancho, torcida morna no amistoso, o toque do cruzamento e o vento
# na bola subindo, 0,5 s de silêncio antes do mergulho, o impacto do calcanhar no freeze + "oooh", a arquibancada explodindo, whoosh no loop
import json, os
TL = json.load(open("/work/animador/lote3/higuita/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]
R = np.random.default_rng(1995)
st = TL["starts"]; en = TL["ends"]
WEM, CROSS, HANDS, SCORP, CROWD = st[1] - 2, st[2] - 2, st[3] - 2, st[4] - 4, st[5] - 2
END = TL["qOn"] + 2
HEEL = TL["virada"]; KICK = CROSS + 18
def wind(dur): n = int(SR * dur); t = np.arange(n) / SR; return bp(rng.standard_normal(n), 500, 1800) * np.sin(np.pi * t / dur) ** 1.5
# 0 · gancho: whoosh + estádio abafado + nota grave
put(fx, whoosh(0.6, 300, 2800, rise=True), 0, 0.2); put(fx, lp(crowd(WEM / 24 + 0.3, kind="amb", off=2.0), 900), 0, 0.14); put(mus, pad(WEM / 24 + 0.3, [55.0, 82.4, 110.0], 0.3, 0.8), 0, 0.12)
# 1 · Wembley: torcida morna, um pluck na entrada do placar
put(fx, crowd((HANDS - WEM) / 24, kind="amb", off=5.0), WEM, 0.18); put(mus, pluck(220.0, 0.5), WEM + 10, 0.12); put(mus, pad((HANDS - WEM) / 24, [65.4, 98.0, 130.8], 0.4, 0.9), WEM, 0.1)
# 2 · cruzamento: o toque e o vento na bola subindo devagar
put(fx, kick(90, 0.18), KICK, 0.3); put(fx, wind((HANDS - KICK) / 24 + 1.5), KICK + 2, 0.12)
# 3 · sem as mãos: a torcida some, tique de relógio, silêncio de 0,5 s antes do mergulho
put(fx, lp(crowd((SCORP - HANDS) / 24, kind="amb", off=9.0), 700), HANDS, 0.1)
for f in range(HANDS + 6, TL["silence"][0] - 4, 12): put(fx, tick(), f, 0.08)
# 4 · o escorpião: passos, whoosh do mergulho, impacto no calcanhar (freeze), "oooh", a bola voltando
for f in (st[4] + 2, st[4] + 8): put(fx, thud(140, 0.06, 0.5), f, 0.12)
put(fx, whoosh(0.55, 400, 3200, rise=True), HEEL - 14, 0.22); put(fx, kick(48, 0.4), HEEL, 0.55); put(fx, thud(110, 0.25, 1.0), HEEL, 0.3)
put(mus, chime(659.3, 1.2), HEEL + 2, 0.12)
put(fx, crowd(2.5, kind="yell", att=0.25, off=3.0), HEEL + 4, 0.32); put(fx, whoosh(0.8, 300, 2500), HEEL + 18, 0.14)
swell(SCORP, HEEL, [130.8, 164.8, 196.0, 261.6], 0.04, 0.18)
# 5 · a arquibancada explode
put(fx, crowd((END - HEEL - 18) / 24 + 0.4, kind="cheer", att=0.1, off=14.0), HEEL + 18, 0.38)
beat_bed((HEEL + 18) // 12 + 1, END // 12, True, 0.22)
# fim: volta ao escorpião (loop)
put(fx, whoosh(0.6, 300, 2800, rise=True), END, 0.16); put(fx, lp(crowd((N - END) / 24, kind="amb", off=2.0), 900), END, 0.14); put(mus, pad((N - END) / 24, [55.0, 82.4, 110.0], 0.4, 0.8), END, 0.12)
narr("/work/animador/lote3/narr/narr_higuita.wav", [[0, 45.0, 2, 1.0]])
finish2("/work/animador/lote3/higuita/som.wav", silence=[TL["silence"]], loopN=1)
