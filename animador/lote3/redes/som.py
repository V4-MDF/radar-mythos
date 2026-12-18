# som do #29 redes: apito curto no gancho, bola passando e burburinho, vaia em 1889, lápis no papel, 0,5 s de silêncio e a bola na rede, água no túnel, loop
import json, os
TL = json.load(open("/work/animador/lote3/redes/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2; T = TL["T"]
q = lambda s: round(s * 24) + 2
AR, EV, SK, NE = [s - 2 for s in st[1:5]]
def pencil(dur): n = int(SR * dur); return bp(rng.standard_normal(n), 2500, 8000) * (0.4 + 0.3 * np.abs(np.sin(np.arange(n) / SR * 18))) * 0.3
put(fx, whistle(0.4), 2, 0.12); put(mus, pad(AR / 24 + 0.3, [65.4, 98.0, 130.8], 0.3, 0.8), 0, 0.1)
put(fx, whoosh(0.5, 400, 2600), AR + 2, 0.15); put(fx, crowd((EV - AR) / 24, kind="amb", att=0.3), AR, 0.12); put(mus, pad((EV - AR) / 24, [73.4, 110.0, 146.8], 0.3, 0.8), AR, 0.09)
put(fx, crowd((q(T["ref"]) - EV) / 24, kind="amb", att=0.1), EV, 0.2); put(fx, whistle(0.6), q(T["ref"]), 0.12); put(fx, lp(crowd(1.5, kind="amb", att=0.1), 900), q(T["ref"]) + 4, 0.2)
put(mus, pad((SK - EV) / 24, [61.7, 92.5, 123.5], 0.3, 0.8), EV, 0.09)
put(fx, pencil((q(T["done"]) - SK) / 24), SK + 2, 0.2); put(mus, pad((NE - SK) / 24, [82.4, 123.5, 164.8], 0.3, 0.8), SK, 0.1)
put(fx, thud(80, 0.3, 0.6), NE + 14, 0.35); put(fx, net(), NE + 14, 0.25)
put(fx, lp(bp(rng.standard_normal(int(SR * (q(T["proud"]) - q(T["tunnel"])) / 24)), 200, 1200), 800) * 0.3, q(T["tunnel"]), 0.15)
put(mus, pad((END - NE) / 24, [98.0, 146.8, 196.0], 0.3, 1.0), NE, 0.1)
put(mus, pad((N - END) / 24, [65.4, 98.0, 130.8], 0.3, 0.8), END, 0.1); put(fx, whistle(0.4), END + 2, 0.1)
narr("/work/animador/lote3/narr/narr_redes.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/redes/som.wav", silence=[TL["silence"]], loopN=1)
