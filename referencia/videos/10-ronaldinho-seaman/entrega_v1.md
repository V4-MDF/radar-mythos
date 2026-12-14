# #10 · Ronaldinho × o goleiro inglês, Copa 2002: cruzamento ou chute? · v1 (14/12, animador-lote3)

PRINCIPAL (megastar + debate), 37,5 s, loop: o fim volta ao sorriso do quadro 0. Narração na voz Neno, conta do dono. Montada com `tools/narr_grupos.py` (atempo 1,0, pausa de 0,7 s depois de "hits it" para o freeze e o silêncio) e conferida com `tools/narr_asr.py` e alinhamento por palavra.

**Mudanças em relação ao roteiro** (por fidelidade aos fatos):
- **Cor da camisa:** o Brasil jogou essas quartas de **azul**, não de amarelo (Planet Football; camisa reserva Nike 2002). Ronaldinho está de azul com a 11, calção e meião brancos. A Inglaterra está de branco, sem escudos. O kit é `BRA02A` em `rig/kits5.mjs`.
- **Fala 8:** "Ronaldinho says he saw the keeper off his line. Beckham called it a fluke." virou "Ronaldinho says he wanted to shoot for goal. Beckham called it a fluke." Segundo a FIFA, foi o Cafu quem avisou que o goleiro estava adiantado.
- **Citações na tela:** "WENT FOR THE SHOT AT GOAL" × "A FLUKE" viraram as frases exatas, "I WANTED TO SHOOT FOR GOAL" (Ronaldinho) × "THE GOAL WAS A FLUKE" (Beckham), da matéria da FIFA de 2017.
- **Números falados por extenso para a voz:** "two thousand and two" e "One all". Na legenda ficam "2002" e "1–1".

**Planos:**
1. Gancho = capa: Ronaldinho sorrindo de perto, com a faixa branca e a camisa azul. Atrás, pequeno e desfocado, o goleiro adiantado. Texto: "THE KEEPER WAS READY".
2. Estádio sob sol forte, placar "BRAZIL 1–1 ENGLAND · WORLD CUP · QUARTER-FINAL", azul × branco. Texto: "2002 · 1–1".
3. A falta perto da lateral direita: Ronaldinho ao lado da bola, e todos correm para a área. Texto: "FREE KICK".
4. O goleiro dá dois passos à frente e aparece a linha pontilhada do cruzamento que ele imagina. Texto: "CROSS?".
5. A corridinha e o toque, com freeze de 18 quadros no contato e 0,5 s de silêncio.
6. A bola em arco, em câmera lenta, por cima do goleiro que recua com o braço esticado. Ela cai sob o travessão e a rede balança. Texto: "2–1".
7. O árbitro mostra o vermelho e Ronaldinho sai de costas com a 11. Placar "57' · 10 v 11". Texto: "RED CARD".
8. Close do goleiro chorando.
9. Tela dividida com as duas citações exatas.
10. Volta ao sorriso com "CROSS OR SHOT?".

O goleiro inglês tem rabo de cavalo e bigode, mas está sem nome. A camisa de goleiro é genérica, cinza.

**Medido** (qa_video.py, critérios v2.1):

| Medida | Valor |
|---|---|
| Duração | 37,54 s |
| pico_periodo3 | 0,1 |
| Saturação (p10 / média) | 0,453 / 0,496 |
| Luma mediana | 0,368 |
| Quadros mortos fora dos holds | 0 |
| Holds | freeze 18,75–19,5 s e pergunta final |
| Movimento no 1º s | 5,74 |
| Plano máximo | 5,67 s |
| Loudness | −14,2 LUFS |
| Tamanho | 13,6 MB |

O `revisar.py` também deu 0 quadros mortos. A diferença entre o último quadro e o primeiro é 7,6.

**Correções feitas antes da entrega:**
- Os planos de dia estavam claros demais (luma 0,40–0,44). Pus um véu azul-escuro de 15% no estádio.
- Havia quadros mortos na tela dividida (32,0–35,2 s). Acrescentei o balanço dos rostos, poeira de luz e uma faixa de luz que varre os painéis.

- **Arquivo:** `football-mythos_ronaldinho-seaman_v1.mp4`
- **Capa:** `football-mythos_ronaldinho-seaman_capa_v1.png` (quadro 0, "THE KEEPER WAS READY", com o realce em READY).
- **Título (YouTube):** Ronaldinho vs Seaman: Did He Really Mean It? 😳 #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Cross or shot? Vote in the comments.
World Cup 2002 quarter-final, Brazil 1–1 England: Ronaldinho's free kick from out wide loops over the keeper and drops in. Brazil win 2–1.
Send this to an England fan ⚽
#ronaldinho #brazil #worldcup
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Cross or shot?
- **Ao publicar:**
  - YouTube: "Sim, meu vídeo inclui promoção paga".
  - TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos** (conferidos na web, 14/12):
- O jogo foi no Shizuoka Stadium Ecopa, em 21/06/2002, às 15h30 locais (FIFA+).
- Owen marcou, Rivaldo empatou e Ronaldinho fez o 2–1 aos 50', de falta.
- Ronaldinho foi expulso aos 57', na falta em Danny Mills.
- O goleiro chorou na saída (Deseret News, 2002).
- Ronaldinho disse: "When I hit the ball I wanted to shoot for goal" (FIFA, 2017).
- Beckham disse: "The goal was a fluke. It was a cross that ended up being a goal." (FIFA, 2017).
