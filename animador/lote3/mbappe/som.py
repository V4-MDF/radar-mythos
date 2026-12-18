# som do #62 Mbappé (o gesto do irmão): batida seca quando os braços cruzam no gancho, risadas/torcida infantil nos meninos,
# sala com botões de controle no sofá, bipes de jogo e "gol" no videogame, torcida grande no "for real", loop com o mesmo cruzar de braços
import json, os
TL = json.load(open("/work/animador/lote3/mbappe/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2
K, C, G, R = st[1] - 2, st[2] - 2, st[3] - 2, st[4] - 2
kCOUCH = round(6.57 * 24) + 2; kGOAL = round(10.25 * 24) + 2; kREAL = round(13.79 * 24) + 2
def blip(f, dur=0.07): n = int(SR * dur); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * f * t)) * 0.4 * env(n, 0.003, dur * 0.6)
# gancho: whoosh dos braços (quadro 10) e batida quando assentam (20); whoosh no corte para o close (48)
put(mus, pad(K / 24 + 0.2, [82.4, 123.5, 164.8], 0.3, 0.8), 0, 0.1)
put(fx, whoosh(0.25, 600, 3200), 10, 0.14); put(fx, kick(55, 0.45), 20, 0.35); put(fx, whoosh(0.3, 500, 3000), 46, 0.12)
# meninos: cada um cruza os braços com um estalo
for i in range(3): put(fx, thud(70 + 10 * i, 0.15, 0.8), K + 2 + i * 9 + 8, 0.25)
put(fx, crowd((C - K) / 24, kind="amb", att=0.1), K, 0.12); put(mus, pad((C - K) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), K, 0.09)
# gramado vazio → sofá: whoosh na virada e cliques de botão
put(mus, pad((G - C) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), C, 0.08); put(fx, whoosh(0.3, 400, 2400), kCOUCH - 4, 0.12)
for f in range(kCOUCH + 4, G, 5): put(fx, tick(), f, 0.05)
# videogame: bipes enquanto a bola sobe, "gol" no quadro do gol, estalo quando o caçula cruza os braços
for j, f in enumerate(range(G + 6, kGOAL - 6, 7)): put(fx, blip(440 + 60 * (j % 4)), f, 0.08)
put(fx, blip(880, 0.25), kGOAL - 6, 0.12); put(fx, crowd(1.2, kind="amb", att=0.05), kGOAL - 6, 0.22); put(fx, kick(60, 0.4), kGOAL + 6, 0.3)
put(mus, pad((R - G) / 24, [87.3, 130.8, 174.6], 0.3, 0.8), G, 0.08)
# "use it for real": sala, depois o estádio inteiro
put(mus, pad((kREAL - R) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), R, 0.08)
put(fx, whoosh(0.3, 500, 3000), kREAL - 4, 0.13); put(fx, crowd((END - kREAL) / 24, kind="amb", att=0.05), kREAL, 0.3); put(fx, kick(50, 0.5), kREAL + 6, 0.35)
put(mus, pad((END - kREAL) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), kREAL, 0.1)
# pergunta final e loop
put(mus, pad((N - END) / 24, [82.4, 123.5, 164.8], 0.3, 0.8), END, 0.1); put(fx, crowd((N - END) / 24, kind="amb", att=0.1), END, 0.12)
narr("/work/animador/lote3/narr/narr_mbappe.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/mbappe/som.wav", silence=[TL["silence"]], loopN=1)
