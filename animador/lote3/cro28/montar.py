# cola os trechos do vídeo publicado (Croácia 1998, v4) nos quadros do meio, com a saturação um pouco mais alta
# (o original tem sat_p10 0,23 e luma 0,45 no meio; os critérios v2.1 pedem sat_p10 ≥ 0,38 e luma ≤ 0,40) e a gama 0,85 escurece um pouco. uso: python3 montar.py [saturação=1.35]
import json, subprocess, sys, os
D = "/work/animador/lote3/cro28"; TL = json.load(open(f"{D}/tl.json"))
ORIG = "/home/claude/radar-mythos/referencia/publicados-antigos/croacia98-suker/football-mythos_croacia98-suker_v4.mp4"
CLIPS = [[5.3, 7.35], [10.3, 14.5], [16.3, 18.6], [25.2, 28.85]]
sat = float(sys.argv[1]) if len(sys.argv) > 1 else 1.35
for (a, b), f0, f1 in zip(CLIPS, TL["CUTS"][:-1], TL["CUTS"][1:]):
    n = f1 - f0
    vf = f"eq=saturation={sat}:gamma=0.85"
    RE = {25.2: (27.3, "81:440"), 10.3: (12.3, "81:144")}  # corte de enquadramento (aproxima 15%) no pódio e no campo, para nenhum enquadramento passar de ~2 s
    if a in RE:
        k = round((RE[a][0] - a) * 24)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", ORIG, "-frames:v", str(k), "-vf", vf, "-start_number", str(f0), f"{D}/frames/f%04d.png"], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a + k / 24:.3f}", "-i", ORIG, "-frames:v", str(n - k), "-vf", vf + f",scale=1242:2208,crop=1080:1920:{RE[a][1]}", "-start_number", str(f0 + k), f"{D}/frames/f%04d.png"], check=True)
    else:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", ORIG, "-frames:v", str(n), "-vf", vf, "-start_number", str(f0), f"{D}/frames/f%04d.png"], check=True)
    print(f"{a:.2f}–{b:.2f} s → quadros {f0}–{f1 - 1}")
print(len([x for x in os.listdir(f"{D}/frames") if x.startswith("f")]), "quadros")
