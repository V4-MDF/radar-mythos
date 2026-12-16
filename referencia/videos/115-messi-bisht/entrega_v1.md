# #115 · Messi e o bisht · v1 (16/12, animador-lote3)

PRINCIPAL, 38,9 s, com loop: o fim volta ao quadro da capa (Messi com a taça e o manto). Feito para os 4 anos da final (18/12).

**Narração**
- Voz Neno, gravada na conta do dono, com o texto do roteiro sem mudanças.
- Montada com `tools/narr_grupos.py`: atempo 1,12, pausa de 0,45 s antes de "Not everyone loved it" e de 0,3 s antes da pergunta.
- Conferida com `tools/narr_asr.py` e com alinhamento por palavra.

**Regras de abertura do brief de 14/12**
- O quadro 0 é o rosto do Messi de frente, com mais da metade da tela, sorrindo e erguendo a taça dourada genérica.
- A camisa é de listras celeste e branca lisa com o 10, sem escudo e sem patrocinador. Por cima vai o bisht preto translúcido com borda dourada.
- Nos 2 primeiros segundos algo muda a cada 0,5 s:
  - 0 s: push-in;
  - 0,5 s: a taça sobe;
  - 1 s: um brilho corre pela borda dourada;
  - 1,5 s: o Messi fecha os olhos de alegria;
  - 2 s: corte para o bordado de perto, com um "?" dourado.
- O título da capa é "WHY THE ROBE?", com ROBE em dourado (pedido do roteiro), e começa com MESSI, igual à primeira palavra da narração.

**Planos**
1. Gancho = capa. Depois o corte no bordado com o "?".
2. A final:
   - estádio à noite com fogos e a tag "LUSAIL · 18 DEC 2022";
   - no "Argentina", corte para o Messi de costas comemorando, com confete (tag "ARGENTINA WIN").
3. O manto:
   - o Messi caminha até a taça no pedestal;
   - no "stops him", o emir aparece de frente com a mão levantada (tag "THE EMIR OF QATAR"). Ele é genérico no rosto, com ghutra branca, agal preto e manto marrom;
   - no "drapes", plano a dois com o manto descendo sobre o Messi;
   - no "robe", o manto assenta nos ombros e um brilho corre na borda (tag "OVER HIS SHIRT").
4. O que é o bisht:
   - o tecido de perto, com a borda bordada (tag "BISHT");
   - coroa, aliança e capelo de formatura, cada um no momento da palavra (ROYALTY · GROOMS · GRADUATES);
   - mãos oferecendo o bisht dobrado (tag "A MARK OF HONOUR").
5. A taça sobe com o manto. Em "in the robe" há um corte mais fechado. A imagem congela no alto, com um véu dourado, durante o silêncio de 0,7 s.
6. A crítica:
   - estúdio de TV com um apresentador genérico; na tela atrás dele passa o Messi com o manto (tag "BRITISH TV");
   - no "said", corte para o peito do Messi, com o manto fechando sobre as listras (tag "SHIRT COVERED").
   - Ninguém real é retratado e não há aspas.
7. A resposta:
   - organizador genérico no púlpito (tag "THE ORGANISERS");
   - no "honour", o Messi sorrindo de manto, com confete (tag "AN HONOUR").
   - "AN HONOUR" está sem aspas, porque é um resumo e não uma citação.
8. A oferta:
   - advogado genérico de túnica e kumma, com um cheque "$ ?" (tag "OMANI LAWYER");
   - no "one million", corte para o manto no cabide com o contador chegando a "$1,000,000".
   - O vídeo não diz o desfecho e não fala em leilão.
9. Volta ao quadro 0 com "HONOUR OR HIDING?".

**Medido** (qa_video.py, critérios v2.1)

| Medida | Valor |
|---|---|
| Duração | 38,92 s |
| pico_periodo3 | 0,1 |
| Saturação (p10 / média) | 0,401 / 0,44 |
| Luma mediana | 0,312 |
| Plano máximo | 2,83 s |
| Plano médio | 1,56 s |
| Cortes | 24 |
| Quadros mortos fora dos holds | 0 |
| Holds | freeze 21,7–22,4 s e pergunta final |
| Loudness | −14,6 LUFS (pico −1,9 dB) |
| Tamanho | 15 MB |

O `revisar.py` também deu 0 quadros mortos. A diferença entre o último e o primeiro quadro é 24,25: o loop volta ao mesmo enquadramento da capa.

**Correções feitas antes da entrega**
- A taça cobria o rosto no quadro 0. Agora ela fica acima da cabeça, com os punhos fechados sob a base.
- Na caminhada o Messi aparecia pequeno no canto. Virou plano médio com o rosto grande.
- O manto descendo passava na frente do rosto. Agora ele desce por trás e aparece por cima só quando assenta.
- Havia trechos mortos no estúdio de TV (24,3–25,1 s) e no púlpito (29–30 s). Agora:
  - há cortes de enquadramento nos dois planos;
  - o apresentador e o organizador gesticulam;
  - a tela do estúdio mostra o Messi com o manto;
  - há flashes no púlpito.
- A saturação estava em 0,38 (no limite). O palco ficou mais roxo e o véu do congelamento passou a ser dourado: agora está em 0,401.

**Arquivos**
- Vídeo: `football-mythos_messi-bisht_v1.mp4`
- Capa: `football-mythos_messi-bisht_capa_v1.png` (quadro 20)
- Narração final: `referencia/narracao/messi-bisht/narr_bisht_v1.wav`

**Título (YouTube):** Messi Lifted the World Cup in a Robe. Why? #shorts

**Descrição / legenda (YouTube e TikTok):**
```
4 years ago today: Honour… or hiding the shirt?
Send this to an Argentina fan
#messi #worldcup #argentina
Sponsored by Football Jersey · thefootballjerseystore.com
```

**Comentário fixado:** Honour… or hiding the shirt?

**Ao publicar:** a data da fila é 18/12 às 23:00 UTC (20h em São Paulo), por causa do "4 years ago today".
- YouTube: "Sim, meu vídeo inclui promoção paga".
- TikTok: Conteúdo de marca, sem localização.
