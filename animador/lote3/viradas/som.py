# som do #80 ranking de viradas: bip do placar a cada rosto no gancho; selo de cada item com whoosh + impacto; estalos das lâmpadas
# quando o placar acende; torcida em cada gol (os quatro do Deportivo, os dois escanteios de 1999, o 4–0 de Anfield, os três de Istambul,
# a defesa do pênalti, os três do Barça); relógio no 88'; silêncio de ~0,5 s antes do #1; explosão no 95' (freeze); leito do quadro 0 no loop.
import json, os
TL = json.load(open("/work/animador/lote3/viradas/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N, K = TL["N"], TL["K"]
q = lambda s: round(s * 24) + 2
def roar(f, g=0.32, dur=1.6, off=0.0): put(fx, crowd(dur, kind="cheer", att=0.08, rel=0.8, off=off), f, g); put(fx, kick(50, 0.4), f, 0.3)
def lamps(f0, n, step=2, g=0.06):
    for i in range(n): put(fx, tick(), f0 + i * step, g, (-0.5 + (i % 5) / 4))
def badge(f, col=1.0): put(fx, whoosh(0.4, 400, 3000, rise=True), f - 6, 0.18); put(fx, thud(80, 0.35, 0.8), f + 2, 0.35); put(mus, pluck(220.0 * col, 0.6), f + 2, 0.14)
# leito: batida do começo ao fim, menos no silêncio do #1 e na pergunta (só o pad)
beat_bed(0, K["dark"] // 12, True, 0.5); beat_bed(K["s1"] // 12 + 1, K["qn"] // 12, True, 0.55)
put(mus, pad((N - K["qn"]) / 24 + 0.2, [146.8, 174.6, 220.0], 0.3, 0.8), K["qn"], 0.12)
# 0 · gancho: bip do placar a cada rosto, e os três juntos
for f in (2, q(0.75), q(1.48)): put(fx, chime(1568.0, 0.3), f, 0.14)
put(fx, chime(1318.5, 0.5), q(2.07), 0.16); put(fx, crowd(3.6, kind="amb", att=0.3, rel=0.8), 0, 0.16)
# #5 Deportivo
badge(K["s5"]); lamps(K["s5b"], 9, 2); roar(K["s5c"] + 4, 0.22, 1.0, 1.0); roar(K["s5c"] + 12, 0.24, 1.0, 2.0); roar(K["s5c"] + 20, 0.26, 1.0, 3.0); roar(K["s5c"] + 28, 0.3, 1.4, 4.0)
put(mus, pad(1.0, [73.4, 87.3, 110.0], 0.1, 0.6), K["s5d"], 0.14)
# #4 1999: o placar 0–1 nos acréscimos (relógio), os dois escanteios do vídeo publicado (gol em ~0,75 s e ~0,55 s de cada trecho)
badge(K["s4"]); put(fx, crowd((K["s4c"] - K["s4b"]) / 24, kind="amb", att=0.2, rel=0.3), K["s4b"], 0.2)
for f in range(K["s4b"] + 4, K["s4c"], 12): put(fx, tick(), f, 0.1)
put(fx, whoosh(0.35, 500, 3000), K["s4c"] - 4, 0.15); roar(K["s4c"] + 18, 0.3, 1.0, 5.0); put(fx, whoosh(0.35, 500, 3000), K["s4d"] - 4, 0.15); roar(K["s4d"] + 13, 0.36, 1.6, 6.0)
# #3 Liverpool 2019
badge(K["s3"]); lamps(K["s3b"], 8, 2); put(mus, pad(1.2, [73.4, 87.3, 110.0], 0.1, 0.6), K["s3b"], 0.12)
for i, x in enumerate((2, 7, 12, 17)): put(fx, thud(90, 0.25, 0.9), K["s3c"] + x, 0.3); put(fx, tick(), K["s3c"] + x, 0.12)
put(fx, kick(60, 0.2), K["s3e"] + 6, 0.3); put(fx, whoosh(0.5, 600, 3400), K["s3e"] + 6, 0.2); put(fx, net(), K["s3e"] + 22, 0.2); roar(K["s3e"] + 22, 0.4, 1.6, 7.0)
# #2 Istambul: vestiário calado, relógio acelerando, três gols, a defesa do último pênalti
badge(K["s2"]); put(mus, pad((K["s2c"] - K["s2b"]) / 24, [73.4, 87.3, 110.0], 0.2, 0.4), K["s2b"], 0.12)
for i, f in enumerate(range(K["s2c"], K["s2d"], 6)): put(fx, tick(), f, 0.12)
for k, s_ in enumerate((27.7, 28.3, 28.85)): roar(q(s_), 0.26 + 0.04 * k, 0.9, 8.0 + k)
put(fx, whistle(0.3), K["s2d"] + 2, 0.12); put(fx, kick(60, 0.2), K["s2d"] + 6, 0.3); put(fx, thud(120, 0.25, 0.9), K["s2d"] + 12, 0.3); roar(K["s2d"] + 12, 0.42, 1.0, 11.0)
# silêncio antes do #1 (o "1" acende em vermelho)
badge(K["s1"], 0.75); put(mus, bass(55.0, 0.9), K["s1"] + 2, 0.4)
# #1 Barcelona 2017
lamps(K["s1b"], 8, 2); put(mus, pad(1.3, [73.4, 87.3, 110.0], 0.1, 0.6), K["s1b"], 0.12)
for i in range(4): put(fx, thud(70, 0.3, 1.0), K["s1c"] + 4 + i * 9, 0.32)
for f in range(K["s1d"], K["s1e"], 12): put(fx, tick(), f, 0.22); put(fx, tick(), f + 6, 0.14)
roar(K["s1e"] + 3, 0.32, 0.9, 12.0); roar(K["s1e"] + 12, 0.36, 0.9, 13.0)
for f in range(K["s1f"], TL["kG3"], 6): put(fx, tick(), f, 0.16)
put(fx, kick(60, 0.2), TL["kG3"] - 1, 0.35); put(fx, net(), TL["kG3"], 0.25); roar(TL["kG3"], 0.5, 2.2, 14.0)
swell(K["s1d"], TL["kG3"], [146.8, 220.0, 293.7], 0.03, 0.25)
# pergunta: bip no "Barça" e no "Istanbul", leito do loop
put(fx, chime(1318.5, 0.35), q(41.95), 0.12); put(fx, chime(1568.0, 0.35), q(43.4), 0.12)
narr("/work/animador/lote3/narr/narr_viradas.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/viradas/som.wav", silence=[TL["silence"]], loopN=12)
