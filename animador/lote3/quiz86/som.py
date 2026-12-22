# som do #113: torcida abafada + batida no gancho (o mesmo som no loop), passos rápidos, swoosh, respiração + silêncio, rede + estádio explode, batida única no "wrong answers only"
import json, os
import numpy as np
TL = json.load(open("/work/animador/lote3/quiz86/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; K = TL["K"]
def breath(): n = int(SR * 0.6); return bp(rng.standard_normal(n), 300, 1500) * env(n, 0.2, 0.3) * 0.3
for a, b in ((0, K["run2"]), (K["loop"], N)): put(fx, lp(crowd((b - a) / 24 + 0.3, kind="amb", att=0.05), 900) if "lp" in dir() else crowd((b - a) / 24 + 0.3, kind="amb", att=0.05), a, 0.22)
put(fx, crowd((K["gk2"] - K["run2"]) / 24, kind="amb", att=0.2), K["run2"], 0.18)
for k in (0, 12, 24, 36): put(fx, kick(52, 0.3), k, 0.28)
for k in (K["loop"], K["loop"] + 12): put(fx, kick(52, 0.3), k, 0.28)
for k in range(K["run2"], K["cut3"], 6): put(fx, thud(110, 0.12), k, 0.1)
put(fx, whoosh(0.5, 300, 2200), K["cut3"] + 8, 0.3)
for k, t in ((K["cut3"], 1), (K["gk2"], 2), (K["shot1"], 3)): put(fx, tick(), k, 0.35)
put(fx, breath(), K["gk2"] + 10, 0.35)
put(fx, kick(60, 0.4), K["shot1"], 0.35); put(fx, net(), K["shot1"] + 8, 0.35); put(fx, crowd(2.0, kind="cheer", att=0.03), K["shot1"] + 8, 0.45)
put(fx, kick(45, 0.6), K["wrong"], 0.45)
narr("/work/animador/lote3/narr/narr_quiz86.wav", [[a, b, d, 1.0] for a, b, d in TL["NARR"]])
finish2("/work/animador/lote3/quiz86/som.wav", silence=[TL["silence"]], loopN=1)
