# #28 · Croácia 1998: o país de 7 anos (corte) · v1 (15/12, animador-lote3)

LEVE (corte do vídeo publicado qSNRj_Heuls), 21,3 s, em loop: o fim volta ao rosto do Šuker da capa.

O meio vem do vídeo publicado (`referencia/publicados-antigos/croacia98-suker/football-mythos_croacia98-suker_v4.mp4`), com a imagem e o áudio originais. O gancho e a pergunta são novos, com narração da voz Neno na conta do dono.

**Como foi cortado**

No original, a fala vem cerca de 2 s depois da legenda. Por isso cortei os trechos pela **fala**, e a imagem acompanha o mesmo trecho:

| Trecho | Fala | Original | No corte |
|---|---|---|---|
| Túnel | "It's the first World Cup" | 5,3–7,35 s | 3,0–5,0 s |
| Campo, com os três gols | "Quarter-final. Germany. 3–0." | 10,3–14,5 s | 5,0–9,25 s |
| Šuker | "Šuker. Left foot." | 16,3–18,6 s | 9,25–11,5 s |
| Pódio | "Third in the world. On the first try." | 25,2–28,85 s | 11,5–15,2 s |

O começo do original ("In 1998, this country was 7 years old") ficou de fora, porque o gancho novo diz o mesmo. A Chuteira de Ouro também ficou de fora, para caber em ~20 s.

No campo e no pódio há um corte de enquadramento (aproxima 15%) aos 12,3 s e aos 27,3 s do original. Assim nenhum enquadramento passa de ~2,5 s.

**Regras de abertura do brief de 14/12**
- O quadro 0 é o rosto do Šuker de frente, com mais da metade da altura da tela, com os punhos subindo.
- Nos 2 primeiros segundos algo muda a cada 0,5 s: punhos sobem (0 s) → grito (0,5 s) → push-in (1 s) → a bandeira xadrez passa atrás (1,5 s) → enquadramento mais perto (2 s).
- A 1ª palavra do gancho é o nome dele: "Šuker's country was only seven years old."

**Camisa:** o roteiro pedia a xadrez vermelha e branca. Usei a reserva **azul** com os painéis em xadrez, por dois motivos:
- é a camisa das quartas contra a Alemanha;
- é a mesma do vídeo publicado, que forma 2/3 deste corte.

Nas duas não há escudo.

**Planos novos**
1. **Gancho = capa**, com o texto "ŠUKER'S 7-YEAR-OLD COUNTRY" ("7-YEAR-OLD" em limão).
2. **Pergunta:**
   - o Šuker com "GREATEST DEBUT EVER?";
   - a tela se divide em "CROATIA 1998" e "?". No "Senegal", entra um jogador genérico do Senegal 2002, de branco com gola verde, sem nome nem escudo;
   - volta ao rosto da capa com "CROATIA OR SENEGAL?".

**Medido** (qa_video.py, critérios v2.1):

| Medida | Valor |
|---|---|
| Duração | 21,29 s |
| pico_periodo3 | 0,1 |
| Saturação (p10 / média) | 0,583 / 0,712 |
| Luma mediana | 0,377 |
| Quadros mortos fora dos holds | 0 |
| Holds | só a pergunta final |
| Plano máximo | 2,46 s |
| Movimento no 1º s | 21,96 |
| Loudness | −14,6 LUFS |
| Tamanho | 5,5 MB |

O `revisar.py` também deu 0 quadros mortos.

**Correções feitas antes da entrega**
- **Saturação e luma do original:** o original tinha sat_p10 0,23 e luma 0,45 no meio. Subi a saturação (×1,35) e escureci com gama 0,85, como no corte do #16.
- **Gancho e pergunta:** escureci o fundo e pus um véu azul-marinho de 20%.
- **Tela dividida:** ficava ~2 s parada. Agora o Šuker vibra com os punhos e grita, o "?" pulsa e a câmera anda.
- **Corte fora de sincronia:** o primeiro corte, feito pelas legendas, ficou com a fala atrasada (no túnel se ouvia "seven years old"). Refiz o corte pela fala e conferi a transcrição do vídeo final. A ordem está certa: gancho → "It's the first World Cup" → "Quarter-final. Germany. 3–0." → "Šuker. Left foot." → "Third in the world…" → pergunta.

**Arquivos**
- **Vídeo:** `football-mythos_croacia-corte_v1.mp4`
- **Capa:** `football-mythos_croacia-corte_capa_v1.png` (quadro 44)

**Texto para publicar**
- **Título (YouTube):** This Country Was 7 Years Old at the World Cup 🇭🇷 #shorts
- **Descrição / legenda (YouTube e TikTok):**
```
Greatest World Cup debut ever: Croatia 1998, or Senegal 2002?
Send this to a Croatia fan 🇭🇷
#croatia #worldcup #football
Sponsored by Football Jersey · thefootballjerseystore.com
```
- **Comentário fixado:** Greatest World Cup debut ever: Croatia 1998, or Senegal 2002?

**Ao publicar**
- YouTube: "Sim, meu vídeo inclui promoção paga".
- TikTok: "Divulgue o conteúdo da publicação" → "Conteúdo de marca".

**Fatos:** os mesmos do vídeo original:
- a Croácia é independente desde 1991;
- 1998 foi a primeira Copa dela;
- venceu a Alemanha por 3–0 nas quartas;
- terminou em 3º lugar.

O Senegal 2002 entra só na pergunta.
