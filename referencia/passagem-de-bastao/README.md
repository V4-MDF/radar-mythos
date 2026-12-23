# Passagem de bastão · Football Mythos

Para quem assume o canal **@footballmythostv** (YouTube Shorts e TikTok). Situação em 23/12/2026.

O canal publica vídeos curtos de animação que recontam histórias reais do futebol. O vídeo é sempre em inglês. São três trabalhos: descobrir o que funciona (radar), escrever (roteiro) e desenhar por código (animação).

## Leia nesta ordem
1. **Este arquivo**: situação e primeiros passos.
2. **[radar-e-roteiro.md](radar-e-roteiro.md)**: como escolher temas, escrever, publicar e medir, com exemplos.
3. **animacao.md**: como cada vídeo é produzido. *Pendente: será escrito pelo animador, conforme [PEDIDO-ANIMADOR.md](PEDIDO-ANIMADOR.md).* Até lá, valem [processo-animacao.md](../metodos/processo-animacao.md), [criterios-animacao.md](../metodos/criterios-animacao.md) e [exemplos](../exemplos/README.md).
4. **[banco-de-dados.sql](banco-de-dados.sql)**: cria o banco novo do zero. O banco antigo não é repassado.

## Situação em 23/12/2026
| | YouTube | TikTok |
|---|---|---|
| Views somadas dos posts | 47.679 | 15.835 |
| Seguidores | 49 | 8 |
| Mediana por vídeo (48 h+) | 1.055 | 383 |
| Recorde | 2.807 | 581 |

O canal começou em 27/11/2026. **Nenhum vídeo estourou ainda**: quase todos param perto de mil views no YouTube e de 400 no TikTok. Esse é o problema a resolver.

## Publicações já marcadas
| Data | 08h de São Paulo | 12h de São Paulo |
|---|---|---|
| 23/12 | #117 Kaká (sai às 16h) | #113 Quiz (sai às 18h) |
| 24/12 | #22 Trégua de Natal | #118 Snood do Tevez |
| 25/12 | #57 Chuteiras do Beckham | #60 Estreia do Messi |
| 26/12 | #72 Dinamarca 1992 | #123 Papel do Lehmann |
| 27/12 | #88 Drible do Pelé | #140 Balotelli ⚠️ |
| 28/12 | #111 Joelho do Ronaldo ⚠️ | #144 Cinco regras ⚠️ |

⚠️ **Falta subir no YouTube.** Estes três estão agendados só no TikTok, porque o YouTube atingiu o limite diário de envios em 23/12. Os arquivos estão em `referencia/videos/140-balotelli-fogo/`, `111-ronaldo-joelho/` e `144-regras-5/`.

Havia também uma lista aprovada para 29/12 a 04/01, com roteiros prontos e nenhum vídeo feito. Quem assume decide se a usa. Os roteiros vão no pacote privado, em `pautas-nao-publicadas.md`.

## O que precisa ser transferido
Nenhuma senha ou chave está nestes arquivos. Combine a entrega direto com o dono.

| Acesso | Para quê |
|---|---|
| Canal do YouTube e conta do TikTok | Publicar e ver as estatísticas internas |
| Repositório `radar-mythos` no GitHub | Código, vídeos, capas, narrações e métodos |
| Arquivo de personagens no Figma | Aprovar folhas de personagem |

Crie contas próprias para o resto:

| Serviço | Para quê | Custo no uso atual |
|---|---|---|
| Supabase | Banco de dados | Plano gratuito |
| YouTube Data API (Google Cloud) | Ler vídeos, canais e comentários | Gratuito, com cota diária |
| Apify | Ler o TikTok | US$ 5 por mês no plano gratuito |
| Gemini API | Narração (voz Neno) | Cota gratuita de cerca de 10 gravações por dia |

O Instagram foi desativado pela Meta em 30/11/2026, com recurso pendente.

## Primeiros passos
1. Receba os acessos e suba os três vídeos que faltam no YouTube.
2. Crie um projeto no Supabase e rode [banco-de-dados.sql](banco-de-dados.sql) no SQL Editor.
3. Ajuste a meta, o prazo e as contas em `radar_config`. Os valores do arquivo são exemplos.
4. Rode a primeira coleta do radar para carregar os posts do canal.
5. Abra o YouTube Studio e anote a taxa "viewed vs. swiped away" de três Shorts: o melhor, um médio e o pior. É a principal dúvida em aberto.
6. Faça um vídeo leve do começo ao fim antes de retomar o ritmo de dois por dia.

## Cuidado com arquivos antigos
Vários documentos do repositório citam o banco antigo, rotinas desligadas ou metas de 35 vídeos por semana. Quando houver conflito, valem os documentos desta pasta. O `INDEX.md` parou em 06/12: use a lista de pastas em `referencia/videos/`.
