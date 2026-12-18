# som do #31 pênalti passado: apito no gancho, toque curto na bola, rede, "rede antiga" abafada em 1982, loop
import json, os
TL = json.load(open("/work/animador/lote3/cruyff/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N = TL["N"]; st = TL["starts"]; END = TL["qOn"] + 2; T = TL["T"]
q = lambda s: round(s * 24) + 2
P16, P82 = st[1] - 2, st[2] - 2
put(fx, whistle(0.5), 2, 0.14); put(mus, pad(P16 / 24 + 0.3, [87.3, 130.8, 174.6], 0.3, 0.8), 0, 0.1); put(fx, thud(90, 0.15, 0.9), 18, 0.2)
for base, kG, old in ((P16, q(T["gk16"]), False), (P82, q(T["gk82"]), True)):
    D = kG - base - 14
    put(fx, crowd((kG - base) / 24, kind="amb", att=0.2), base, 0.1 if old else 0.16)
    put(fx, thud(110, 0.1, 0.9), base + 6, 0.22); put(fx, thud(110, 0.1, 0.9), base + 6 + int(D * 0.35), 0.2)
    if old: put(fx, thud(110, 0.1, 0.9), base + 6 + int(D * 0.7), 0.2)
    g = net() if not old else lp(net(), 1800)
    put(fx, g, kG - 6, 0.32); put(fx, kick(55, 0.45), kG - 6, 0.3); put(fx, crowd(1.2, kind="amb", att=0.05), kG - 6, 0.12 if old else 0.2)
    put(mus, pad((kG - base + 30) / 24, [73.4, 110.0, 146.8] if not old else [65.4, 98.0, 130.8], 0.3, 0.8), base, 0.09)
put(mus, pad((N - END) / 24, [87.3, 130.8, 174.6], 0.3, 0.8), END, 0.1); put(fx, whistle(0.4), END + 2, 0.08)
narr("/work/animador/lote3/narr/narr_cruyff.wav", [[0, 60.0, 2, 1.0]])
finish2("/work/animador/lote3/cruyff/som.wav", silence=[TL["silence"]], loopN=1)
