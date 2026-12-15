# #84 · Evra e o almoço na casa do Ronaldo · v1 (15/12, animador-lote3)

LEVE (história engraçada real), 26,7 s, loop: o fim volta ao rosto da capa, com o prato. Narração na voz Neno, conta do dono. Montada com `tools/narr_grupos.py` (atempo 1,1, pausa de 0,5 s antes da pergunta do Evra) e conferida com `tools/narr_asr.py` e alinhamento por palavra.

**Regras de abertura do brief de 14/12:**
- O quadro 0 é o rosto do Ronaldo, de frente, com mais da metade da altura da tela, de camisa vermelha lisa com o 7 e sem escudo, segurando o prato de salada e frango.
- Nos 2 primeiros segundos algo muda a cada 0,5 s: push-in com o prato subindo (0 s) → sorriso (0,5 s) → piscada (1 s) → empurra o prato para a câmera (1,5 s) → corte para o Evra assustado (2 s).
- O gancho tem RONALDO na 1ª palavra, igual ao título. O texto da capa é "RONALDO'S LUNCH TRAP".
- Nenhum plano fica mais de ~2,5 s no mesmo enquadramento: há cortes de câmera dentro da porta e da sauna.

**Planos:**
1. Gancho = capa. Corta para o rosto do Evra, assustado.
2. A campainha toca e a porta abre. O Ronaldo aparece sorrindo, e o Evra está exausto. Tag "EVRA SAID YES".
3. A mesa em quatro cortes secos no ritmo da fala: salada → frango sem molho → água → suco com um X vermelho ("NO JUICE").
4. A espera: o relógio anda, a porta da cozinha não abre, aparecem reticências e toca um grilo.
5. O circuito, com uma batida que acelera:
   - o Ronaldo faz embaixadinhas ("two-touch");
   - mergulha na piscina;
   - os dois aparecem na jacuzzi;
   - depois na sauna, com o Evra cada vez mais acabado.
6. 0,5 s de silêncio com freeze na sauna. A pergunta do Evra entra em paráfrase, com a tag "LUNCH… OR TRAINING?".
7. Volta ao Ronaldo com o prato, com "EVRA: “HE'S A MACHINE”" e "SAY YES OR RUN?".

**Medido** (qa_video.py, critérios v2.1):

| Medida | Valor |
|---|---|
| Duração | 26,67 s |
| pico_periodo3 | 0,4 |
| Saturação (p10 / média) | 0,417 / 0,54 |
| Luma mediana | 0,383 |
| Quadros mortos fora dos holds | 0 |
| Holds | freeze 18,6–19,3 s e pergunta final |
| Movimento no 1º s | 14,56 |
| Loudness | −14,8 LUFS |
| Tamanho | 4,2 MB |

O detector marca um "plano máximo" de 3,96 s na porta, mas ali há um corte de enquadramento no "said yes" (aos 5,4 s): de plano aberto para o plano a dois.

O `revisar.py` também deu 0 quadros mortos.

**Correções feitas antes da entrega:**
- A luma estava em 0,422. Escureci a parede da porta e o céu da piscina e pus um véu azul-marinho de 10%.
- O plano da porta ficava ~4 s no mesmo enquadramento. Agora tem um corte para o plano a dois.
- Havia um trecho morto na salada (8,75–9,21 s). O push-in da mesa agora dura o plano todo.
- No gancho o leve balanço da câmera mostrava uma borda de 1–2 px à esquerda. Aumentei o push-in base para 1,02.
- No "two-touch" os dois estavam pequenos e a bola passava na frente do rosto. Aumentei as figuras e a bola agora quica sobre a cabeça.

- **Arquivo:** `football-mythos_evra-almoco_v1.mp4`
- **Capa:** `football-mythos_evra-almoco_capa_v1.png` (quadro 14)
- **Título (YouTube):** Ronaldo Invited Evra to Lunch. Big Mistake. #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Lunch at Ronaldo's: would you say yes, or run?
Send this to a Manchester United fan
#ronaldo #cr7 #evra
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Lunch at Ronaldo's: would you say yes, or run?
- **Ao publicar:**
  - YouTube: "Sim, meu vídeo inclui promoção paga".
  - TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos:** relato do próprio Evra em 2018 (SI, ESPN, Goal, Irish Times). Só "He's a machine" vai entre aspas. A narração não dá lugar nem data.
