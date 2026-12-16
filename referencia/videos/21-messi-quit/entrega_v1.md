# #21 · Messi largou a seleção · v1 (16/12, animador-lote3)

PRINCIPAL, 36,6 s, com loop: o fim volta ao quadro da capa. Está datado para 17/12, véspera dos 4 anos da final.

**Narração**
- Voz Neno, conta do dono, com o texto do roteiro sem mudanças.
- Montada com `tools/narr_grupos.py`: atempo 1,04, pausa de 0,55 s no escuro antes de "December 18th" e de 0,25 s antes da pergunta.
- Conferida com alinhamento por palavra. O "…or destiny?" ficou inteiro.

**Quadro 0 adaptado ao brief de 14/12 (regra 1: rosto do astro)**
- O roteiro abria com a camisa largada no banco, sem rosto.
- Agora o quadro 0 é o Messi de 2016 de frente, de camiseta azul-marinho, cabisbaixo, com a camisa 10 listrada lisa no banco à frente, no vestiário escuro com um facho de luz.
- O título é "MESSI QUIT ARGENTINA". No vídeo o QUIT fica no limão do canal; na capa fica em amarelo, como o roteiro pede.
- Nos 2 primeiros segundos algo muda a cada 0,5 s:
  - 0 s: push-in;
  - 0,5 s: a cabeça baixa;
  - 1 s: os olhos fecham;
  - 1,5 s: a luz pisca;
  - 2 s: corte para a camisa no banco, que é a imagem do roteiro.

**Planos**
1. Junho de 2016 (tag "JUNE 2016"):
   - caminhada de costas até a marca, com o goleiro genérico de cinza;
   - o rosto tenso (tags "ANOTHER FINAL" e "PENALTIES");
   - a corrida;
   - a bola por cima do travessão (tag "MISSED").
2. Três medalhas de prata caem na mesa (2014 · 2015 · 2016), cada uma com um clink. Corte para as duas últimas e depois para o plano com "3 FINALS. 3 YEARS.".
3. Zona mista: cabeça baixa, microfones sem marca e flashes. A frase entre aspas sai na legenda, e há dois cortes de enquadramento.
4. Buenos Aires sob chuva:
   - o Obelisco com guarda-chuvas;
   - cartazes "NO TE VAYAS, LIO" num muro molhado;
   - torcedores com a faixa.
   - A estátua e o metrô ficaram de fora, como na checagem.
5. "Weeks later": uma mão pega a camisa 10 do banco (tag "AUGUST 2016"). Depois, 0,8 s de tela escura em silêncio.
6. 18/12/2022 (tag "DEC 18, 2022"):
   - o Messi de 2022 de costas na marca;
   - o goleiro genérico de azul balançando os braços ("PENALTIES AGAIN");
   - o rosto calmo ("THIS TIME…");
   - o chute rasteiro e a rede balançando, com freeze de 12 quadros num véu dourado (tag "SCORED").
7. A taça genérica sobe com o bisht, como foi de verdade e igual ao #115 (tag "WORLD CHAMPION").
8. Volta ao quadro 0 com "COMEBACK OR DESTINY?".

**Medido** (qa_video.py, critérios v2.1)

| Medida | Valor |
|---|---|
| Duração | 36,58 s |
| pico_periodo3 | 0,2 |
| Saturação (p10 / média) | 0,417 / 0,488 |
| Luma mediana | 0,351 |
| Plano máximo | 2,96 s |
| Plano médio | 1,18 s |
| Cortes | 30 |
| Quadros mortos fora dos holds | 0 |
| Holds | escuro 23,8–24,6 s, freeze 29,8–30,4 s e pergunta final |
| Loudness | −14,3 LUFS |
| Tamanho | 12,4 MB |

O `revisar.py` também deu 0 quadros mortos.

**Correções feitas antes da entrega**
- A camisa do banco ficava exatamente sobre o peito do Messi e parecia que ele a vestia. Agora ela está menor e inclinada na frente, e ele usa camiseta azul-marinho.
- O Messi de costas era só uma cabeça no pé da tela. Subi o corpo e pus a bola na marca à frente dele.
- Os microfones tapavam a boca. Desceram para a altura do peito.
- O plano das medalhas ficava 4,1 s e o da zona mista 4,0 s. Agora há dois cortes de enquadramento em cada um.
- A saturação estava em 0,361 porque o céu e o muro estavam cinza. Agora o céu é azul-noite, o muro é de tijolo molhado e a saturação está em 0,417.

**Arquivos**
- Vídeo: `football-mythos_messi-quit_v1.mp4`
- Capa: `football-mythos_messi-quit_capa_v1.png` (quadro 4)

**Título (YouTube):** Messi Quit Argentina at 29. Then This Happened. #shorts

**Descrição / legenda (YouTube e TikTok):**
```
Greatest comeback ever… or destiny?
Send this to an Argentina fan
#messi #argentina #worldcup
Sponsored by Football Jersey · thefootballjerseystore.com
```

**Comentário fixado:** Were you watching? Greatest comeback ever… or destiny?

**Data da fila:** 17/12 às 23:00 UTC (20h em São Paulo).
