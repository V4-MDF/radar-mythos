# #85 · O goleiro do Messi e a lei · v1 (16/12, animador-lote3)

LEVE de origem de regra, 24,3 s, com loop: o fim volta ao quadro da capa.

**Narração**
- Voz Neno, conta do dono, com o texto do roteiro sem mudanças.
- Montada com `tools/narr_grupos.py`: atempo 1,15, pausa de 0,45 s antes de "Months later".
- Conferida com alinhamento por palavra.

**Fato confirmado em 16/12 (o [VERIFICAR] do roteiro)**
- Martínez jogou a bola longe antes da cobrança do Tchouaméni. Fontes: Eurosport, Football365, Yahoo/Telegraph e o próprio Martínez em entrevista.
- Por isso o plano "MIND GAMES" mostra a bola jogada para longe.
- O amarelo que ele levou na disputa aparece só como o cartão atrás dele no gancho, sem dizer contra quem foi.
- A narração continua sem dizer que a lei mudou "por causa dele": mostra só a sequência dos fatos.

**Regras de abertura do brief de 14/12**
- O quadro 0 é o rosto do Martínez de frente, com mais da metade da tela, de goleiro verde liso (sem escudo), com o cartão amarelo atrás.
- Nos 2 primeiros segundos algo muda a cada 0,5 s:
  - 0 s: push-in;
  - 0,5 s: os braços abrem;
  - 1 s: o grito;
  - 1,5 s: o Messi entra atrás, de braços para o alto;
  - 2 s: o cartão cresce.
- No vídeo, o título "MESSI'S KEEPER BROKE PENALTIES" tem o BROKE no limão do canal. Na capa, o BROKE fica em amarelo, como o roteiro pede.

**Planos**
1. Lusail:
   - plano aberto com o Martínez no gol, o Messi e um batedor genérico de azul-marinho de costas (tag "QATAR 2022 · THE FINAL");
   - a bola na marca (tag "PENALTIES");
   - o Martínez na linha, de braços abertos (tag "EMILIANO MARTÍNEZ").
2. A defesa em mergulho (tag "SAVED"). Depois ele joga a bola longe e encara o batedor (tag "MIND GAMES").
3. A bola passa ao lado da trave (tag "WIDE"). Depois o Messi de braços para o alto com confete (tag "CHAMPIONS"), e a imagem congela num véu dourado durante o silêncio.
4. A lei:
   - a folha da Lei 14 recebe o carimbo "NEW · 2023";
   - a câmera fecha na linha nova, grifada;
   - relógio riscado ("NO DELAYING");
   - trave riscada ("NO TOUCHING THE POSTS").
   - A linha na folha resume a regra em paráfrase, igual à narração.
5. Volta ao quadro 0 com "PART OF FOOTBALL OR CHEATING?".

**Medido** (qa_video.py, critérios v2.1)

| Medida | Valor |
|---|---|
| Duração | 24,29 s (meta de leve: 15–25 s) |
| pico_periodo3 | 0,1 |
| Saturação (p10 / média) | 0,468 / 0,531 |
| Luma mediana | 0,375 |
| Plano máximo | 2,88 s |
| Plano médio | 1,74 s |
| Cortes | 13 |
| Quadros mortos fora dos holds | 0 |
| Holds | freeze 14,25–14,83 s e pergunta final |
| Loudness | −14,7 LUFS |
| Tamanho | 9,5 MB |

O `revisar.py` também deu 0 quadros mortos.

**Correções feitas antes da entrega**
- A saturação estava em 0,206 por causa da folha bege sobre fundo marrom. Agora a folha é creme-amarela, as linhas são cor de cobre, o fundo é azul e o grifo é limão.
- O Messi do gancho ficava escondido atrás do braço do goleiro. Passou para a direita, e o cartão para a esquerda.
- A bola jogada longe saía da tela antes de aparecer. Agora ela sai da mão do Martínez.
- O zoom na linha nova cortava o grifo.

**Arquivos**
- Vídeo: `football-mythos_keeper-law_v1.mp4`
- Capa: `football-mythos_keeper-law_capa_v1.png` (quadro 60)

**Título (YouTube):** Messi's Keeper Won the Final. Then the Law Changed. #shorts

**Descrição / legenda (YouTube e TikTok):**
```
Mind games: part of football, or cheating?
Send this to an Argentina fan
#messi #argentina #worldcup
Sponsored by Football Jersey · thefootballjerseystore.com
```

**Comentário fixado:** Mind games: part of football, or cheating?
