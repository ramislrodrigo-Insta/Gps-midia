# Estratégia GPS do Preço — fonte única da verdade

Tudo o que as tarefas automáticas e o Claude precisam para produzir, publicar e melhorar o conteúdo.
Mudou alguma regra? Muda **aqui** (o painel mostra este arquivo). Aprendizados: `controle/APRENDIZADOS.md`.
Temas já usados: `controle/HISTORICO-TEMAS.md`. Atualizado: 23/12/2026 (virada de estilo pedida pelo Rodrigo: só 4 moldes, 25-35 s, frame 0 em movimento). Antes: 20/12/2026 (ciclo semanal: fala de cliente vira regra; mini-história só na confeitaria; confeitaria 7, loja 1; Shorts duplicados pela tarefa antiga).

## Contas e publicação (TUDO pelo Buffer)
| Rede | Conta | Canal no Buffer |
|---|---|---|
| TikTok | @metodo.tabelagps | `6b0580eb8541f09ecb88e8bd` |
| Instagram | @rodrigo_gpsdopreco | `6b07d8e38541f09ecbab7b13` |
| YouTube | Rodrigo Ramis | `6b0589658541f09ecb8938ca` |
Organização Buffer: `6b057ec86fac996102352894` (plano pago, sem limite de fila).
- Publicar SEMPRE com `create_post`, `schedulingType: automatic`, `mode: customScheduled`, `dueAt` com `-03:00`. Nada de Windsor para publicar (Windsor fica só para leitura, se precisar).
- Mídia: URL `https://raw.githubusercontent.com/ramislrodrigo-Insta/Gps-midia/<sha>/<caminho>` (o repositório foi renomeado para `Gps-midia` em 12/2026: o nome antigo dá 404 no raw; o jsDelivr está bloqueado na rede da tarefa) e enviar com `upload_asset` (url) antes do `create_post` (assets por id; o mesmo id serve para as 3 redes) (o jsDelivr às vezes falha no Buffer; se o raw falhar, tentar uma vez o jsDelivr `https://cdn.jsdelivr.net/gh/ramislrodrigo-Insta/gps-midia@<sha>/<caminho>`).
- Antes de criar, conferir no Buffer (`list_posts` do canal, status scheduled) que o horário está livre: nunca duplicar.
- **YouTube duplicado (20/12)**: a tarefa antiga "GPS · YouTube Shorts 12h e 20h" (`trig_011U9ZePet3AbPuyksB76npp`, 12:09/20:09) republica cada vídeo do TikTok no YouTube com shareNow, e o canal fica com 2 cópias de cada Short. Ela é anterior a esta estratégia; o Rodrigo decide se desativa. Enquanto estiver ativa, o dia tem até 5 publicações no YouTube (o limite do Buffer).
- **YouTube (13/12)**: no máximo 3 publicações por dia (2 da grade + Ana ou Beto; o Buffer barra em 5/dia). Post com erro "daily posting limit" NÃO se reenvia com shareNow: conferir se já saiu e, se não, reagendar para outro dia.
- **Erro "flagged this post as potential spam" no Instagram (06/12)**: pode ser alarme falso; em 04, 05 e 06/12 o post saiu mesmo assim 1-2 min depois. Antes de reenviar, conferir se está no ar (Buffer `via: network` ou leitura pelo Windsor `instagram`: media_caption, media_permalink, timestamp). Se estiver, não reenviar.
- TikTok: `assets [{video:{url}}]`. Nunca escrever o @ do perfil na legenda do TikTok (o Buffer corta e marca o perfil errado).
- Instagram reel: `metadata.instagram {type:"reel", shouldShareToFeed:true}`, `video.metadata.thumbnailOffset: 1500`.
- Instagram post: `{type:"post", shouldShareToFeed:true}`, 1-10 imagens na ordem. Story: um post por tela, `{type:"story", shouldShareToFeed:false}`, telas com 1 min de intervalo, texto vazio.
- YouTube Short: `metadata.youtube {type:"short", title:"<gancho com palavra de busca, de preferência \"quanto cobrar\" + produto (06/12)> #shorts" (máx. 100), categoryId:"27", privacy:"public", madeForKids:false, notifySubscribers:true, isAiGenerated:true se narrado}`; descrição = legenda + "Mais contas de preço no canal. Valores de exemplo."; no fim pedir para se inscrever.

## Cadência (horário de Brasília)
| Horário | O quê | Onde |
|---|---|---|
| 09:00 | Story (3 telas) | Instagram |
| 12:00 | **Vídeo A do dia** | TikTok + Instagram Reels + YouTube Shorts (o mesmo vídeo nas 3) |
| 12:30 | Post de feed (carrossel, imagem ou texto) | Instagram |
| 20:00 | **Vídeo B do dia** | TikTok + Instagram Reels + YouTube Shorts |
| ter e sex ~18:00 | Episódio da série "Ana Confeiteira" | YouTube (tarefa própria, `serie-ana/`) |
- **Ana no Instagram (Rodrigo, 22/12)**: eps. 1 a 8 da Ana, um por dia de 23/12 a 30/12: Reel 18:00, Story 18:01 (20 s + tela "episódio completo no Reel") e post de feed 21:00 avisando o próximo (eps. 1-7). Plano e ids em `serie-ana/instagram/publicacoes-instagram.json`. Não usar esses horários na produção.
Por semana: 14 vídeos (= 42 publicações), 7 stories, 7 posts, 2 episódios da Ana.
Mudar a frequência: só se a média de views das últimas 2 semanas se mantiver (para subir) ou o Rodrigo pedir.

## Mix de nichos dos 14 vídeos da semana (Rodrigo 04/12; ajustado pelos números em 06/12, a pedido do Rodrigo no painel)
| Nicho | Vídeos/semana |
|---|---|
| Confeitaria (foco nº 1; melhor média no Instagram: 718 em 14-19/12) | 7 |
| Barbearia (melhor média no TikTok: 718 views, pico de 1.200) | 4 |
| Loja de produtos / revenda (20/12: abaixo da mediana 2 semanas seguidas, t36 174 e t41 113; volta a 2 se o próximo passar da mediana) | 1 |
| Salão (educativos de preço dentro do salão: t40 make de festa, 924 no Instagram) | 2 |
Educativos de preço (margem, markup, valor percebido, desconto, ponto de equilíbrio) entram **sempre dentro de um nicho**, com personagem e produto.
Educativo genérico, sem nicho, PAROU (pior nas duas redes: TikTok 226, YouTube 20). Salão e MEI entram como teste dentro dos educativos. Vídeos do Rodrigo (entrada) contam no mix: se a entrada lotar a confeitaria, os horários livres vão para os nichos que faltam. **Formato que mais rende (13/12): história com personagens + escolha do público** (minissérie Bia ep. 1: Instagram 4.511 views e 95 comentários, YouTube 1.148, TikTok 23,7 s de tempo médio). **Fala de cliente no WhatsApp como gancho no frame 0 virou regra (20/12)**: 1-2 por semana (t35 IG 526 com 21 s de tempo médio; t38 IG 568). **Mini-história com "Comenta 1 ou 2" só na confeitaria** (t34 IG 1.257 e 4 comentários; na loja, t41, foi o pior). Em teste na semana de 21/12: molde de meta na confeitaria (t58). Gancho preferido: pergunta de dinheiro com número ("Quantos cortes pra tirar R$ 3.000?", "Vendeu 40 panetones. Sobrou quanto?"). Ajuste semanal pelos números: no máximo 2 vídeos de mudança por nicho por semana.

## Pilares (dentro dos nichos)
Dor (gancho de dor + virada) · Educativo (conta animada) · Série numerada ("Erro de preço nº X") · Ferramenta (GPS do Preço como prova dentro de uma conta, nunca lista seca).
Dor às 20:00, educativo às 12:00 de preferência.

## Virada de estilo (Rodrigo, 23/12/2026: "pelo menos 1.000 views em todo vídeo e mais seguidores") — vale a partir da produção de 27/12
Base: Buffer com métricas de 24/11 a 22/12 (62 vídeos no TikTok, 48 no Instagram, 88 no YouTube). Detalhes em `controle/APRENDIZADOS.md` (entrada de 23/12).
1. **Só 4 moldes** (os que deram 800-5.000 no Instagram). Todo vídeo da grade usa um deles:
   - **Fala de cliente** no WhatsApp no frame 0 (mediana 918 no IG: "Corta meu filho dia 24 às 20h? Mesmo preço né?" 1.300, "Faz por R$ 80 o bolo de 2 kg?" 1.267) — 4 por semana;
   - **Escolha / comparação** "1 ou 2" (mediana 868: "Bolo inteiro a R$ 80 ou 16 fatias a R$ 8?" 1.166, "Só 1 tarde livre: qual pedido aceitar?" 569) — 4 por semana;
   - **Meta em R$** "Quantos X pra tirar R$ 3.000?" (1.134 no IG; 1.380 no TikTok, o maior do TikTok) e **perda em R$ na 2ª pessoa** ("Você perdeu R$ 4 nesse bolo de pote" 1.310) — 3 por semana;
   - **Mini-história com personagem e escolha** ("Dia 23, 22h: 3 tortas pra amanhã" 1.264; Bia ep. 1 5.078) — 3 por semana.
   - **PAROU**: manchete-afirmação genérica + cupom ("Atenção, confeiteira" 77, "20% off no Natal" 174, "Barba de brinde" 141, "Vendeu 10 vales-presente" 234; mediana do molde 244).
2. **Duração 25-35 s, no máximo 38 s** (os vídeos foram para 40-50 s e o tempo médio no TikTok é de 5-9 s: retenção de 8-15%). Roteiro falado de 55-70 palavras. Cortar o "Olha a conta" e todo contexto antes da tensão.
3. **Frame 0 em movimento e já no conflito**: a bolha do WhatsApp entrando, o personagem reagindo, o número de R$ batendo na tela. Nada de manchete parada no 1º segundo. A 1ª frase falada termina antes de 2 s.
4. **Final que pede resposta**: toda cena `end` termina numa escolha ("Comenta 1 ou 2", "Você aceitaria?") e o último quadro volta ao gancho (loop). Comentários estão perto de zero fora da Bia.
5. **Pauta quente de preço (1 por semana, teste)**: reagir com a conta a um preço que virou notícia ou trend no nicho (ex.: "Barbeiro cobra R$ 637 no corte. Faz sentido? A conta."; produto da moda na confeitaria e quanto sobra). Fonte: notícia ou pesquisa de sábado; nunca usar vídeo, imagem ou nome de outro perfil.
6. **Seguidores**: CTA de série ("segue pra ver o ep. 2") converte mais que "segue pra mais contas". 2 dos 14 vídeos por semana viram "parte 1 / parte 2" (a parte 2 no dia seguinte, mesmo horário), sempre em molde de fala de cliente ou escolha.
7. Nichos: mantém confeitaria 7 · barbearia 4 · salão 2 · loja 1. O molde pesa mais que o nicho: barbearia com fala de cliente fez 812-1.300 no IG e com afirmação 135-151.
8. Meta de acompanhamento: no domingo, contar quantos vídeos da semana passaram de 1.000 em cada rede (base: Instagram 7 de 30 reels desde 09/12, TikTok 1 de 62, YouTube 1 de 88).

## Estrutura de todo vídeo (25-35 s, narrado)
1. **Gancho (0-3 s)**: texto visível no frame 0, até 8 palavras, falado nos 2 primeiros segundos. Mecânicas: R$ exato ("Perdeu R$ 50"), dor direta ("Agenda cheia. Conta vazia."), fala de cliente entre aspas, pergunta de dinheiro, série numerada. **Molde campeão (06/12): pergunta com meta ou resultado — "Quantos cortes pra tirar R$ 3.000 no mês?" (1.200 views) e "Vendeu 40 panetones. Sobrou quanto?" (657). Em teste em outros nichos (t29 loja).**
2. **Contexto**: a situação real (personagem, cliente no WhatsApp, agenda cheia).
3. **Corpo**: 1 ideia por tela, a conta no cupom, re-fisgada no meio ("Parece bom, né?").
4. **Virada**: o número que dói ou a regra em uma frase; o preço certo no app GPS do Preço.
5. **CTA**: pergunta com palavra para comentar + "Curte, compartilha com quem precisa, e segue pra mais contas." Nunca oferta/preço do produto.
Roteiro falado: ~60-80 palavras, números por extenso, a tela resume e a voz explica. No máximo 4 linhas por tabela/cupom.

## Estilo visual atual: "claro" (Rodrigo, 01/12/2026)
Referências em `referencias/estilo-2026-12/`. Motor: `motor/src/Claro.jsx`. No `videos.json`: `"estilo":"claro"`, `"bg":"rosa|creme|blush|branco"`, `"nicho_selo":"CONFEITARIA|BARBEARIA|SALÃO|MEI|LOJA"`.
- Fundo claro com grade/pontinhos, selo GPS do Preço embaixo, legenda karaokê das `words` da narração.
- Cenas: `headline` (manchete gigante `*rosa*`, `_vermelho_`, `+verde+`, personagem `who`: ana, bia, beto, cliente; `mood`), `char` (personagem + cards; `until` em segundos), `receipt` (cupom), `chat` (WhatsApp: `msgs`, `me`), `app` (GPS do Preço), `end` (pergunta + Curte · Compartilha · Segue). `stickers` em qualquer cena. Sincronizar com `"cue":"palavra"` (narrado) ou `"at"` em segundos.
- Rótulos de cupom curtos (até ~18 caracteres) para não quebrar linha.
- Outros estilos disponíveis no motor (`src/Anim.jsx`: bolo fatiado, balança, relógio, moedas, pote) podem voltar como teste se os números pedirem.
Trocar de estilo: o Rodrigo pede no painel ou aqui; a próxima produção semanal aplica.

## Legenda
1ª linha = o gancho. 1-2 frases com a conta. Pergunta para comentar. "Segue o perfil pra mais contas de preço." "Valores de exemplo. Cada negócio tem sua conta." 3-5 hashtags (#precificacao + nicho). Instagram pode ter até 8 hashtags, variando de um post para outro, e "Segue o perfil" sem o @ do próprio perfil (a partir de 14/12; menção e hashtags repetidas podem acionar o filtro de spam). A mesma legenda vale para as 3 redes (no YouTube vira descrição).

## Instagram: stories e posts
- Story 09:00: 3 telas 1080x1920 (se a arte do Rodrigo ocupar a tela 1, a produção faz só as telas 2 e 3, às 09:01 e 09:02) — (1) pergunta/enquete em texto, (2) dica ou chamada para o vídeo do dia, (3) CTA "Segue" ou "Manda CONTA no direct".
- Post 12:30: formato varia (base: 4 carrosséis, 2 imagens, 1 texto por semana; os números decidem). Carrossel: capa com promessa, conta passo a passo, slide final "Comenta CONTA", "salva", "segue". Sem frase genérica para vários nichos.
- Gerador: `python3 motor/estatico/render_static.py producao/semana-AAAA-MM-DD/estaticos.json` (tipos cover, rows, quote, text, list, table, cta, story).

## Produção (como fazer)
- Pasta da semana: `producao/semana-AAAA-MM-DD/` (segunda-feira). Dentro: `videos.json` (14 vídeos: `id` v-AAAAMMDD-a/b ou sequência tNN, `dueAt`, `nicho`, `pilar`, `estilo`, `formato`, `gancho_tipo`, `narrado`, `scenes`, `caption`), `videos/<id>.mp4`, `estaticos.json`, `stories/`, `posts/`, e `publicacoes.json` (o que foi agendado: rede, horário, id do post no Buffer).
- Narração: `cd motor && ELEVEN_API_KEY=... python3 narrate.py ../producao/semana-AAAA-MM-DD <ids>`. Gera a fala do vídeo inteiro numa chamada só (entonação contínua) e corta por cena.
- **Vozes (Rodrigo, 04/12/2026): usar SEMPRE uma destas 3, conforme o vídeo** (config em `motor/voz.json`):
  - Roberta `RGymW84CSmfVugnA5tvA` (feminina, segura): educativos, contas explicadas, confeitaria e salão — padrão.
  - Victor Power `YNOujSUmHtgN6anjqXPf` (masculina, dramática): vídeos de dor/alerta, barbearia.
  - Viviane Mayra `RPK3rjRcGgrmLKag7pHZ` (feminina, tom de anúncio): ferramenta GPS do Preço, datas comerciais, loja/revenda, série numerada.
  - O narrate.py escolhe pelo `pilar`; para forçar, ponha `"voz": "roberta|victor|viviane"` no vídeo. Registre a voz usada (`voz_usada`) para comparar nos números. Sem chave ou erro: guardar a fala em `fala_pendente`, usar `at`/`dur` fixos, `"narrado": false`, e avisar o Rodrigo.
- Render: `cd motor && npm install (se faltar) && CHROME_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell node render.mjs ../producao/semana-AAAA-MM-DD [ids]`. Prévia: `node still.mjs <pasta> <id> 5.0,9.5 <saida>`.
- Conferir frames de todo vídeo (texto cortado/sobreposto) e, se narrado, a faixa de voz (ffprobe).
- Toda conta conferida em Python. Margem: preço = custo ÷ (1 − margem). Markup ≠ margem.

## Vídeos prontos de fora (Rodrigo, 04/12/2026)
Vídeos feitos pelo Rodrigo (ex.: em outro projeto do Claude Code) entram por `producao/entrada/` (ver o LEIA.md de lá): têm prioridade sobre os vídeos novos,
ocupam um dos 14 horários da semana (no horário pedido no .txt ou no próximo livre), vão para as 3 redes e depois são movidos para `producao/entrada/agendados/`.

## Sem oferta nas redes (Rodrigo, 04/12/2026)
Nenhuma publicação orgânica leva oferta ("R$ 97", "Comprar agora", "link aqui embaixo", "clique no botão"). Vídeos prontos que chegam com oferta:
cortar antes da oferta numa pausa da fala (ffmpeg silencedetect) e emendar um final do motor (cena `end`: pergunta + Curte · Compartilha · Segue;
modelo em `producao/entrada/fins/`). Artes com faixa "Comprar agora": `python3 motor/estatico/trocar_faixa_oferta.py <arquivos>` (troca pela faixa
"Salva e segue pra mais contas de preço" + "Segue o perfil", mantém o logo). Sempre conferir os quadros do corte.

## Minissérie "Vendeu tudo, sobrou nada" (Doces da Bia) — Rodrigo, 04/12/2026
Vídeos especiais feitos pelo Rodrigo. Cada episódio sai num horário próprio, fora da grade, **no horário mais nobre de cada rede** (Rodrigo, 04/12): TikTok domingo 9h · Instagram quarta 18h · YouTube sexta 18h
(base: estudos do Buffer de 2026 sobre milhões de posts; revisar com os números da própria conta). Ep. 1: TikTok 06/12 9h, Instagram 09/12 18h,
YouTube 11/12 18h. Legenda pedindo para comentar 1, 2 ou 3 (o público escolhe o caminho) e "segue pra ver o próximo episódio". Não usar personagens
nem temas da minissérie nos vídeos automáticos. Os próximos episódios entram por `producao/entrada/` (com `quando:` no .txt).
- **Rodrigo, 24/12**: "Ana" no Instagram = a série da Bia (desenho). A fila da Ana Confeiteira (23-30/12) fica como está. Repostar episódios da Bia que renderam pouco em outro horário: Ep. 2 (346 views) reagendado no Instagram para sáb 26/12 15:00 (Buffer `6b2d227fb187c1e57cc52d46`), legenda avisando que o Ep. 3 vem aí. **Eps. 3 e 4 da Bia ainda não existem no repositório**: assim que chegarem em `producao/entrada/`, agendar no Instagram (quarta 18h ou próximo horário livre) com post de aviso na véspera.

## Minissérie da barbearia (Barbearia do Beto) — Rodrigo, 11/12/2026
Série no formato da Bia (história com personagens, gancho no fim, público escolhe o caminho comentando 1, 2 ou 3), mas **produzida
automaticamente** pela tarefa de produção semanal. **Só TikTok e YouTube** (nunca Instagram, que fica com a Bia e confeitaria).
- 1 episódio por semana, fora da grade (não conta nos 14 vídeos): **YouTube quarta 18:00 · TikTok sábado 09:00**. Ep. 1 na semana de 14/12 (YouTube 16/12, TikTok 19/12).
- 45-60 s, narrado (voz Victor Power), estilo "claro", protagonista `who: "beto"` (barbeiro), mais clientes e colegas da galeria. Cada episódio: abre com o resultado da votação do anterior, uma conta de preço de barbearia dentro da história (corte, comissão x aluguel de cadeira, fiado, reajuste, combo barba), termina em suspense + "O que o Beto faz? Comenta 1, 2 ou 3".
- O próximo episódio segue a opção mais comentada no TikTok (ler os comentários pelo Windsor `tiktok_organic`; sem leitura, a produção escolhe e diz no painel).
- Continuidade em `serie-barbearia/` (`BIBLIA.md` com personagens e o que já aconteceu; `episodios.json`). Legenda TikTok sem @; YouTube com `isAiGenerated: true`.
- O Beto passa a ser **exclusivo da série**: vídeos automáticos de barbearia usam outro personagem.
- Teste de 4 episódios: segue se a média no TikTok passar de 230 views ou o tempo médio assistido ficar acima de 10 s.

## Painel
`controle/painel/` — escala de 7 dias atrás a 7 dias à frente nas 3 redes, com os vídeos tocando, números por rede e o botão para o Claude reavaliar. Regerar: ver `controle/painel/LEIA.md`.

## Tarefas automáticas
| Tarefa | Quando | Faz |
|---|---|---|
| GPS · Produção semanal (todas as redes) | domingo 14h | analisa a semana, ajusta esta estratégia, produz e agenda tudo da semana seguinte (inclui 1 episódio da Barbearia do Beto), atualiza o painel |
| GPS · Reavaliar agora (botão do painel) | sob demanda | o mesmo ciclo quando o Rodrigo aperta o botão, com o pedido dele |
| GPS · YouTube série de histórias | ter e sex 17h41 | episódio da Ana |
