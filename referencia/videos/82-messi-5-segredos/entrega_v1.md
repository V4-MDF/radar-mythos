# #82 · Messi: 5 segredos · v1 (16/12, animador-lote3)

PRINCIPAL, 38,5 s, com loop: o fim volta ao quadro da capa, com o guardanapo.

**Narração**
- Voz Neno, conta do dono, com o texto do roteiro sem mudanças.
- Montada com `tools/narr_grupos.py`: atempo 1,12, pausa de 0,5 s antes do "Number four" (o silêncio do roteiro) e de 0,2 s antes da pergunta.
- Conferida com alinhamento por palavra.

**Regras de abertura do brief de 14/12**
- O quadro 0 é o rosto do Messi de frente, com mais da metade da tela, de listras lisas sem escudo, sorrindo, com o guardanapo amassado ao lado do rosto, em fundo bordô.
- O guardanapo tem rabiscos azuis ilegíveis e "MESSI" no rodapé. Não é a pose de dedos ao céu do #13.
- Nos 2 primeiros segundos algo muda a cada 0,5 s:
  - 0 s: push-in;
  - 0,5 s: o guardanapo sobe;
  - 1 s: o sorriso abre;
  - 1,5 s: push-in no guardanapo;
  - 2 s: o menino de 13 anos (tag "AGE 13").
- No vídeo, o título "MESSI: 5 SECRETS" tem o SECRETS no limão do canal. Na capa, o SECRETS fica em amarelo, como o roteiro pede.
- Um selo "n/5" acompanha cada segredo.

**Planos**
1. **1/5 · o guardanapo**
   - calendário "DEC 2000" (tag "THE NAPKIN");
   - o diretor genérico de terno pega o guardanapo;
   - a mão escreve os rabiscos;
   - o menino do outro lado da mesa (tag "MESSI IS 13").
2. **2/5 · a injeção**
   - o menino ao lado da régua de altura (tag "AGE 11");
   - a marca baixa piscando (tag "GROWTH HORMONE");
   - o calendário marcado dia a dia, com uma caneta estilizada sem agulha (tag "ONE SHOT A DAY").
3. **3/5 · o primeiro gol**
   - o 30 de costas (tag "BARÇA · 2005");
   - a cavadinha por cima do goleiro (tag "THE CHIP");
   - nas costas do Ronaldinho (tag "RONALDINHO'S PASS · AGE 17").
   - É a mesma cena do #74: não publicar os dois no mesmo dia.
4. Silêncio de 0,5 s: o calendário de 2012 virando.
5. **4/5 · 91 gols**
   - contador subindo até o 91, com corte para o close e freeze de 18 quadros;
   - os 12 meses de 2012 (tag "ONE CALENDAR YEAR");
   - barras 85 (Müller · 1972) × 91 (Messi · 2012);
   - linha do tempo 1972 → 2012 contando "40 YEARS".
6. **5/5 · duas vezes**
   - o rosto do Messi;
   - uma bola dourada genérica (tag "BEST PLAYER AWARD");
   - fechado na de 2014 e depois as duas, 2014 e 2022.
   - As bolas não têm logo.
7. Volta ao quadro 0 com "THE NAPKIN OR THE 91?".

**Medido** (qa_video.py, critérios v2.1)

| Medida | Valor |
|---|---|
| Duração | 38,5 s |
| pico_periodo3 | 0,2 |
| Saturação (p10 / média) | 0,531 / 0,595 |
| Luma mediana | 0,359 |
| Plano máximo | 2,83 s |
| Plano médio | 1,48 s |
| Cortes | 25 |
| Quadros mortos fora dos holds | 0 |
| Holds | freeze no 91 (23,7–24,4 s) e pergunta final |
| Loudness | −15,0 LUFS |
| Tamanho | 8,6 MB |

O `revisar.py` também deu 0 quadros mortos.

**Correções feitas antes da entrega**
- O plano do contador ficava 3,9 s e o das bolas douradas 4,8 s. Agora há cortes: close no 91, e na de 2014 antes de abrir para as duas.
- Havia trechos mortos nas barras (28,0 s) e na bola dourada (34,2 s). Agora a câmera tem drift maior, as bolas giram e balançam.
- A mão escrevendo era um braço que cobria o guardanapo. Virou mão com caneta.
- O plano dos "40 anos" virou uma linha do tempo 1972 → 2012.

**Arquivos**
- Vídeo: `football-mythos_messi-5-segredos_v1.mp4`
- Capa: `football-mythos_messi-5-segredos_capa_v1.png` (quadro 30)

**Título (YouTube):** Messi: 5 Things You Didn't Know #shorts

**Descrição / legenda (YouTube e TikTok):**
```
Most shocking: the napkin… or the 91 goals?
Send this to a Messi fan
#messi #football #barcelona
Sponsored by Football Jersey · thefootballjerseystore.com
```

**Comentário fixado:** Most shocking: the napkin… or the 91 goals?
