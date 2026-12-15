# som do #28 (corte da Croácia 1998): gancho novo (bip do placar, grito de torcida, a bandeira em whoosh, narração nova),
# meio = o áudio do vídeo publicado (narração e trilha originais), recortado nos mesmos trechos da imagem, com emendas curtas e um whoosh em cada corte,
# pergunta nova no fim com leito e o mesmo leito do quadro 0 no loop.
import json, os, subprocess
TL = json.load(open("/work/animador/lote3/cro28/tl.json")); os.environ["FM_N"] = str(TL["N"])
exec(open("/work/animador/audio/sfx2.py").read())
N, H, E0, CUTS = TL["N"], TL["H"], TL["E0"], TL["CUTS"]
ORIG = "/home/claude/radar-mythos/referencia/publicados-antigos/croacia98-suker/football-mythos_croacia98-suker_v4.mp4"
CLIPS = [[5.3, 7.35], [10.3, 14.5], [16.3, 18.6], [25.2, 28.85]]
# 0 · gancho: bip a cada mudança (0 · 0,5 · 1 · 1,5 · 2 s), grito de torcida subindo, a bandeira passa (whoosh)
for f in (1, 12, 24, 36, 48): put(fx, chime(1568.0 if f % 24 == 0 else 1318.5, 0.35), f, 0.12)
put(fx, crowd(3.2, kind="cheer", att=0.3, rel=0.6), 0, 0.32); put(fx, whoosh(0.7, 300, 2600, rise=True), 34, 0.2)
put(mus, pad(3.1, [98.0, 146.8, 196.0], 0.2, 0.8), 0, 0.12); put(fx, kick(55, 0.3), 1, 0.25)
# pergunta: leito, bip no "Croatia" e no "Senegal", leito do loop
kC, kS, kL = E0 + TL["kCRO"], E0 + TL["kSEN"], E0 + TL["kLOOP"]
put(mus, pad((N - E0) / 24, [98.0, 146.8, 196.0], 0.3, 0.8), E0, 0.12); put(fx, whoosh(0.4, 500, 3000), E0 - 4, 0.16)
put(fx, chime(1318.5, 0.4), kC, 0.12); put(fx, chime(1568.0, 0.4), kS, 0.12); put(fx, crowd((N - kL) / 24 + 0.2, kind="cheer", att=0.2, rel=0.5), kL - 2, 0.22)
put(fx, kick(55, 0.3), kL, 0.2)
narr("/work/animador/lote3/narr/narr_cro28.wav", [[0, 2.75, 1, 1.0], [2.75, 9.0, E0 + 1, 1.0]])
# mixagem das partes novas (igual ao finish2, mas guardando o leito para colar o meio por cima)
duck = np.ones(L); env_v = lp(np.abs(voice), 8)
duck = 1 - 0.55 * np.clip(env_v / (env_v.max() * 0.25 + 1e-9), 0, 1); duck = lp(duck, 6)
bed = (mus * 0.55 + fx * 0.5) * duck[:, None]; SB = 0.55 / max(1e-9, np.abs(bed).max()); bed *= SB
m = bed + voice[:, None] * (0.9 / np.abs(voice).max())
# meio: o áudio original de cada trecho, no lugar exato da imagem; nível pela fala (RMS da narração original ≈ RMS da narração nova)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", ORIG, "-vn", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
o = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
v_rms = np.sqrt(np.mean((voice[np.abs(voice) > 0.02 * np.abs(voice).max()] * (0.9 / np.abs(voice).max())) ** 2))
segs = [o[int(a * SR):int(b * SR)] for a, b in CLIPS]; allo = np.concatenate(segs); o_rms = np.sqrt(np.mean(allo[np.abs(allo).max(1) > 0.05 * np.abs(allo).max()] ** 2))
gain = 1.05 * v_rms / max(o_rms, 1e-9)
a0 = fr(H); b0 = fr(E0); kx = int(0.03 * SR)
m[a0:b0] *= 0  # o meio é só o original (+ whoosh nos cortes)
for (a, b), f in zip(CLIPS, CUTS[:-1]):
    seg = o[int(a * SR):int(b * SR)].copy() * gain; seg[:kx] *= np.linspace(0, 1, kx)[:, None]; seg[-kx:] *= np.linspace(1, 0, kx)[:, None]
    i = fr(f); n = min(len(seg), b0 - i); m[i:i + n] += seg[:n]
# emendas: um whoosh curto em cada corte do meio (os gols já têm o som do original)
fx[:] = 0
for f in CUTS[1:-1]: put(fx, whoosh(0.3, 600, 3200), f - 4, 0.10)
m[a0 - fr(4):b0] += fx[a0 - fr(4):b0] * 0.5 * SB
# emenda do gancho para o meio e do meio para a pergunta: 30 ms
for i in (a0, b0): w = int(0.03 * SR); m[i - w:i + w] *= np.r_[np.linspace(1, 0.4, w), np.linspace(0.4, 1, w)][:, None]
# loop: os últimos 12 quadros recebem o leito do quadro 0
k = fr(12); w = np.linspace(0, 1, k)[:, None]; m[-k:] = m[-k:] * (1 - w) + bed[:k] * w
m /= max(1.0, np.abs(m).max() / 0.95)
with wave.open("/work/animador/lote3/cro28/som.wav", "w") as wv: wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((m * 32767).astype(np.int16).tobytes())
print("ok som.wav", round(gain, 3))
