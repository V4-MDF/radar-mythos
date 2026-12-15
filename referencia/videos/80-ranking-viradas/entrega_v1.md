# #80 · As 5 maiores viradas da história, em ranking · v1 (15/12, animador-lote3)

PRINCIPAL (ranking em contagem, 5→1), 44,5 s, em loop: o fim volta aos rostos do quadro 0. A narração é na voz Neno, na conta do dono. Montei com `tools/narr_grupos.py` (atempo 1,16; 0,45 s de silêncio antes do #1) e conferi com `tools/narr_asr.py` e o alinhamento por palavra.

**Texto da narração: enxuguei para caber em 45 s.** Com o texto do roteiro, a narração gravada ficou em 54,7 s (bruto guardado em `narr_viradas_bruto_texto-longo.wav`). Regravei uma versão mais curta e, na montagem, tirei duas frases. Nenhum fato mudou:

| Item | Roteiro | Vídeo |
|---|---|---|
| #5 | "The European champions, Milan, win the first leg 4–1. The return? Deportivo score four." | "Champions Milan win the first leg 4–1. Then Deportivo score four." |
| #4 | "Bayern are winning in stoppage time." | "Bayern lead in stoppage time." |
| #3 | "At home, without Salah or Firmino, they score four." | "They score four." |
| #2 | "Milan lead the final 3–0 at half-time." | "Milan lead 3–0 at half-time." |
| #1 | "In the 88th minute, they still need three goals. They score three. The last one, in the 95th minute." | "88th minute: they need three goals. The last one in the 95th minute." |

- **#3:** a parte sem o Salah e o Firmino aparece na imagem: o banco com dois lugares vazios (o 11 e o 9) e a placa "NO SALAH · NO FIRMINO".
- **#1:** os três gols aparecem na imagem (4–1 aos 88', 5–1 aos 91', 6–1 aos 95').

**Regras de abertura do brief de 14/12**
- O quadro 0 é o rosto do Neymar de frente, com mais da metade da altura da tela.
- Os rostos trocam no ritmo da fala: Neymar (0 s) → Gerrard (0,75 s) → Origi (1,5 s) → os três juntos sobre o placar 0–3 (2,1 s).
- O gancho tem nomes de craques nas 3 primeiras palavras.

**Planos**
1. **Gancho = capa:** "WAIT FOR #1 / GREATEST COMEBACKS". O placar de lâmpadas 0–3 aparece desfocado atrás.
2. **#5 · Deportivo 2004:**
   - selo;
   - o Milan, de listras, sorri com o 4–1 da ida, e o placar acende lâmpada por lâmpada;
   - a volta: o placar vira 0→4 com a torcida azul e branca pulando;
   - o mesmo jogador, cabisbaixo, enquanto a luz cai.
3. **#4 · 1999:**
   - selo;
   - o placar 0–1 com o relógio dos acréscimos;
   - os **dois escanteios do vídeo publicado de 1999** (corte do elevador, v5: 91' 1–1 e 93' 2–1), colados com a legenda por cima.
4. **#3 · Liverpool 2019:**
   - selo;
   - o Origi diante do 3–0 em Barcelona;
   - o banco com dois lugares vazios e o placar virando 0→4 em Anfield;
   - o lateral fingindo que se afasta;
   - os zagueiros de costas, o escanteio rápido e o gol.
5. **#2 · Istambul 2005:**
   - selo;
   - o vestiário calado com o 3–0 no intervalo;
   - o relógio acelerando de 54' a 60' com 3–1, 3–2 e 3–3;
   - o goleiro defendendo o último pênalti.
6. **Silêncio de ~0,5 s:** a tela escura e o "#1" acendendo em vermelho.
7. **#1 · Barcelona 2017:**
   - selo;
   - o Neymar diante do 4–0 em Paris;
   - os placares de 4–0 de quem tentou, cada um carimbado com um X ("NEVER DONE");
   - o relógio no 88' com 3–1 ("NEED 3");
   - 4–1 e 5–1 com o Neymar comemorando;
   - o 95': corrida e gol do 6–1, com freeze de 18 quadros. O jogador do gol é genérico, de listras e sem número, porque o gol foi do Sergi Roberto, não do Neymar.
8. **Pergunta:**
   - os três rostos sobre o 0–3 com "AGREE WITH #1?";
   - no "Barça", o Neymar de perto;
   - no "Istanbul", o Gerrard, com "BARÇA OR ISTANBUL?".

Os placares não têm nome de clube. As camisas são lisas nas cores, sem escudo. Não há imagem de transmissão.

**Medido** (qa_video.py, critérios v2.1)

| Medida | Valor |
|---|---|
| Duração | 44,5 s |
| pico_periodo3 | 0,2 |
| Saturação (p10 / média) | 0,411 / 0,578 |
| Luma mediana | 0,219 |
| Quadros mortos fora dos holds | 0 |
| Holds | silêncio do #1, freeze do 6–1, pergunta final |
| Plano máximo | 2,75 s |
| Movimento no 1º s | 40,65 |
| Loudness | −14,7 LUFS |
| Tamanho | 15,0 MB |

O `revisar.py` também deu 0 quadros mortos.

**Correções feitas antes da entrega**
- A saturação (p10) estava em 0,373. Os flashes de gol eram brancos e foram para um tom quente. Também deixei mais coloridas a torcida do Deportivo (mais azul), o banco de Anfield e o fundo do 4–1/5–1.
- A pergunta tinha 3,4 s no mesmo enquadramento. Agora ela corta para o Neymar no "Barça" e para o Gerrard no "Istanbul".
- O goleiro do pênalti saía do quadro. Agora ele voa dentro do gol.
- As placas de texto que ficavam abaixo de 1248 px subiram para a área segura. Tirei a placa "MILAN ARE OUT", porque a legenda já diz isso.
- A legenda agora vem por frase, no tempo da fala, em vez da fala inteira de uma vez. As frases "Number five. 2004." e as outras do mesmo tipo não viram legenda, porque o selo e a placa já mostram o número e o ano.

**Arquivos**
- **Vídeo:** `football-mythos_ranking-viradas_v1.mp4`
- **Capa:** `football-mythos_ranking-viradas_capa_v1.png` (quadro 10, o Neymar de frente; "#1" em limão)

**Texto para publicar**
- **Título (YouTube):** Greatest Comebacks in Football History, Ranked #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Agree with #1? Barcelona 2017… or Istanbul?
Send this to a Champions League fan
#football #championsleague #comeback
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Agree with #1? Barcelona 2017… or Istanbul?

**Ao publicar**
- YouTube: "Sim, meu vídeo inclui promoção paga".
- TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".
- Não publicar no mesmo dia que a Part 2 de 1999 (#24), que já foi publicada em 09/12.

**Fatos:** conferidos pelo roteirista (UEFA, ESPN, Sky Sports, site do Liverpool, site do Barcelona). A ordem do ranking é opinião editorial. Os placares do vídeo também foram conferidos:
- 4–1 na ida e 4–0 na volta (2004);
- 0–1 nos acréscimos e gols aos 91' e 93' (1999);
- 3–0 e 4–0 (2019);
- 3–0 no intervalo, 3–3 e pênaltis (2005);
- 4–0, 3–1 aos 88', 4–1 aos 88', 5–1 aos 91' e 6–1 aos 95' (2017).
