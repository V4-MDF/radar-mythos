# #78 · Haaland: 5 coisas estranhas · v1 (15/12, animador-lote3)

PRINCIPAL (fatos estranhos de megastar), 37,2 s, loop: o fim volta ao rosto da capa. Narração na voz Neno, conta do dono. Montada com `tools/narr_grupos.py` (atempo 1,0, pausa de 0,65 s antes do "Number five") e conferida com `tools/narr_asr.py` e alinhamento por palavra.

Na gravação, os números foram por extenso ("two thousand", "Under-twenty", "twenty nineteen"). Na legenda ficam "2000", "Under-20" e "2019". O texto é o do roteiro, sem mudança.

**Primeiro vídeo com as regras de abertura do brief de 14/12:**
- O quadro 0 é o rosto do Haaland, de frente, ocupando mais da metade da altura da tela, com coque loiro, olhos claros e camisa azul-celeste com o 9, sem escudo.
- Nos 2 primeiros segundos algo muda a cada 0,5 s: a mão pressiona a fita (0 s) → os olhos abrem (0,5 s) → push-in (1 s) → ele arranca a fita (1,5 s).
- Na folha de contato, os quadros 0, 20, 40 e 60 são diferentes.
- Nenhum plano fica mais de ~3 s no mesmo enquadramento: há cortes de câmera dentro dos planos longos.

**Planos:**
1. Gancho = capa. Texto: "HAALAND: 5 WEIRD HABITS".
2. **1/5:** bebê de gorro e chupeta numa rua de tijolos, na chuva, com a placa "LEEDS · 2000". Corta para o Haaland de vermelho com o 9, e a placa "NORWAY".
3. **2/5:** o contador de gols dele sobe de 1 a 9, com batidas acelerando, num estádio à noite. Ele comemora de vermelho e o 9 cresce no "nine". O contador é dos gols dele, não o placar do jogo (12–0).
4. **3/5:** prato com coração e fígado em ilustração simples (sem sangue), e ele surpreso, depois rindo.
5. **4/5:** no sofá, de óculos de lente laranja; a luz azul do celular bate na lente e para.
6. 0,65 s de silêncio: o quarto à meia-luz, com a câmera descendo até ele deitado.
7. **5/5:** a mão põe a fita e ele dorme, com freeze de 18 quadros. Linhas de ar saem do nariz e aparecem os "z".
8. Volta ao rosto da capa com "HEART OR TAPE?".

**Medido** (qa_video.py, critérios v2.1):

| Medida | Valor |
|---|---|
| Duração | 37,17 s |
| pico_periodo3 | 0,4 |
| Saturação (p10 / média) | 0,489 / 0,583 |
| Luma mediana | 0,397 |
| Quadros mortos fora dos holds | 0 |
| Holds | freeze 29,8–30,5 s e pergunta final |
| Movimento no 1º s | 8,68 |
| Plano máximo | 4,5 s |
| Loudness | −14,8 LUFS |
| Tamanho | 8,4 MB |

O `revisar.py` também deu 0 quadros mortos. A diferença entre o último quadro e o primeiro é ~12, por causa do texto final.

**Correções feitas antes da entrega:**
- O movimento no 1º s estava em 1,98. Acrescentei o push-in desde o quadro 0, a mão pressionando a fita e o balanço da cabeça.
- A luma passava de 0,40. Escureci um pouco o azul-celeste e pus um véu de 12% em tudo.
- Havia quadros mortos no fim do gancho, no corte para a Noruega e nos óculos. Acrescentei câmera, pulo e cortes de enquadramento.

- **Arquivo:** `football-mythos_haaland-5-coisas_v1.mp4`
- **Capa:** `football-mythos_haaland-5-coisas_capa_v1.png`. É o quadro 16, já de olhos abertos; o quadro 0 tem os olhos fechados.
- **Título (YouTube):** Haaland: 5 Weird Things You Didn't Know #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Weirdest habit: the heart and liver… or the mouth tape?
Born in Leeds, 9 goals in one Under-20 World Cup game, and a bedtime routine like no other.
Send this to a Haaland fan
#haaland #football #mancity
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Weirdest habit: the heart and liver… or the mouth tape?
- **Ao publicar:**
  - YouTube: "Sim, meu vídeo inclui promoção paga".
  - TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos:** conferidos pelo roteirista (Wikipedia, FIFA, ESPN, theScore/AFP, ITV). A narração não recomenda a fita na boca.
