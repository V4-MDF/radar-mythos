# cola os dois escanteios do vídeo publicado de 1999 (corte do elevador, v5) na camada de cena do #4 e refaz a composição
# com a legenda por cima (post.py). Gama 0,9 para casar a luz com o resto. uso: python3 montar.py
import json, subprocess, os
import numpy as np, cv2
D = "/work/animador/lote3/viradas"; TL = json.load(open(f"{D}/tl.json"))
SRC = "/home/claude/radar-mythos/referencia/videos/16-corte-united99-elevador/football-mythos_corte-united99-elevador_v5.mp4"
CLIPS = json.loads(subprocess.run(["node", "-e", "import('/work/animador/rig/v3_viradas.mjs').then(m=>console.log(JSON.stringify(m.CLIPS99)))"], capture_output=True, text=True, check=True).stdout)
band = np.zeros((1920, 1080, 1), np.float32); band[180:700] = np.linspace(0.55, 0, 520)[:, None, None]   # a mesma faixa escura do alto (TOPB)
a_all, b_all = 10 ** 9, 0
for a, b, f0 in CLIPS:
    n = round((b - a) * 24); tmp = f"{D}/_c99"; os.makedirs(tmp, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", SRC, "-frames:v", str(n), "-vf", "eq=gamma=0.9:saturation=1.1", "-start_number", "0", f"{tmp}/c%04d.png"], check=True)
    for i in range(n):
        im = cv2.imread(f"{tmp}/c{i:04d}.png").astype(np.float32); im = im * (1 - band)
        cv2.imwrite(f"{D}/bg/f{f0 + i:04d}.png", im.astype(np.uint8))
    subprocess.run(["rm", "-rf", tmp]); a_all, b_all = min(a_all, f0), max(b_all, f0 + n - 1)
    print(f"{a:.2f}–{b:.2f} s → quadros {f0}–{f0 + n - 1}")
subprocess.run(["python3", "/work/animador/lote3/tools/post.py", D, f"{D}/frames/tex", f"{a_all}-{b_all}"], check=True)
print("ok")
