# Estratégia GPS do Preço — fonte única da verdade

Tudo o que as tarefas automáticas e o Claude precisam para produzir, publicar e melhorar o conteúdo.
Mudou alguma regra? Muda **aqui** (o painel mostra este arquivo). Aprendizados: `controle/APRENDIZADOS.md`.
Temas já usados: `controle/HISTORICO-TEMAS.md`. Atualizado: 27/12/2026 à tarde (ciclo semanal: Comece aqui feito, teste parte 1/parte 2 e pauta quente, novos personagens Rafa e Lu, parou a dor sem conflito no frame 0). Antes: 27/12/2026 (Rodrigo: Instagram só com confeitaria + CTA de direct "Comenta CONTA"). Antes: 23/12/2026 (virada de estilo pedida pelo Rodrigo: só 4 moldes, 25-35 s, frame 0 em movimento). Antes: 20/12/2026 (ciclo semanal: fala de cliente vira regra; mini-história só na confeitaria; confeitaria 7, loja 1; Shorts duplicados pela tarefa antiga).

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
| 12:00 | **Vídeo A do dia** | TikTok + YouTube Shorts sempre; Instagram Reels **só se for confeitaria** |
| 12:30 (ter, qui, sáb) | Carrossel com a conta do Reel do dia (só confeitaria) | Instagram |
| 20:00 | **Vídeo B do dia** | TikTok + YouTube Shorts sempre; Instagram Reels **só se for confeitaria** |
| ter e sex ~18:00 | Episódio da série "Ana Confeiteira" | YouTube (tarefa própria, `serie-ana/`) |
- **Ana no Instagram (Rodrigo, 22/12)**: eps. 1 a 8 da Ana, um por dia de 23/12 a 30/12: Reel 18:00, Story 18:01 (20 s + tela "episódio completo no Reel") e aviso do próximo episódio às 21:00 **em story** (desde 27/12: os avisos no feed tinham ~10 views e enchiam a grade; eps. 5-7 trocados no Buffer). Plano e ids em `serie-ana/instagram/publicacoes-instagram.json`. Não usar esses horários na produção.
Por semana: 14 vídeos no TikTok e no YouTube, 10 Reels de confeitaria no Instagram (= 38 publicações de vídeo), 7 stories, 3 carrosséis, 2 episódios da Ana.
- **Avisos ("amanhã tem episódio", "vem aí") nunca vão para o feed**: só story.
- Horário de vídeo que não é de confeitaria fica **vazio no Instagram** (de propósito, não é falha). Não preencher com outro nicho.
Mudar a frequência: só se a média de views das últimas 2 semanas se mantiver (para subir) ou o Rodrigo pedir.

## Instagram só com confeitaria (Rodrigo, 27/12/2026)
A bio do Instagram promete "Ajudo confeiteiras a precificar sem trabalhar de graça" e o link é o teste do GPS do Preço Confeitaria. Quem chega por um Reel de barbearia, salão ou loja não se identifica com o perfil, e a confeiteira que visita vê conteúdo que não é dela. Números do Instagram (14-19/12): confeitaria 718 de média, barbearia 270, loja 144.
- **Tudo no Instagram é de confeitaria**: Reels, stories, posts de feed, e as séries Ana e Bia (já são). Barbearia, salão e loja saem **só no TikTok e no YouTube**. A Barbearia do Beto já era assim.
- Stories e posts de feed do Instagram: sempre sobre confeitaria, mesmo que o vídeo do dia no TikTok seja de outro nicho.
- Esta mudança de mix foi pedida pelo Rodrigo: vale de uma vez, sem a regra de "no máximo 2 vídeos de mudança por nicho por semana".

## Mix de nichos dos 14 vídeos da semana (Rodrigo 27/12: confeitaria 10; antes, 04/12 e 06/12)
| Nicho | Vídeos/semana |
|---|---|
| Confeitaria (foco nº 1; a única no Instagram; 718 de média no IG em 14-19/12) | 10 |
| Barbearia (só TikTok + YouTube; melhor média no TikTok, pico de 1.380) | 3 |
| Loja de produtos / revenda (saiu em 27/12: pior nicho 2 semanas seguidas; t36 174 e t41 113) | 0 |
| Salão (só TikTok + YouTube; t40 make de festa) | 1 |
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
   - **PAROU (27/12)**: dor sem conflito nem pessoa no frame 0 ("Natal inteiro na cozinha por R$ 12 a hora" IG 125, "Dezembro 280 cortes" 203) e "Sobra R$ X" sem cliente nem escolha (bolo gelado 190).
   - **PAROU**: manchete-afirmação genérica + cupom ("Atenção, confeiteira" 77, "20% off no Natal" 174, "Barba de brinde" 141, "Vendeu 10 vales-presente" 234; mediana do molde 244).
2. **Duração 25-35 s, no máximo 38 s** (os vídeos foram para 40-50 s e o tempo médio no TikTok é de 5-9 s: retenção de 8-15%). Roteiro falado de 55-70 palavras. Cortar o "Olha a conta" e todo contexto antes da tensão.
3. **Frame 0 em movimento e já no conflito**: a bolha do WhatsApp entrando, o personagem reagindo, o número de R$ batendo na tela. Nada de manchete parada no 1º segundo. A 1ª frase falada termina antes de 2 s.
4. **Final que pede resposta**: toda cena `end` termina numa escolha ("Comenta 1 ou 2", "Você aceitaria?") e o último quadro volta ao gancho (loop). Comentários estão perto de zero fora da Bia. **Nos Reels de confeitaria, o final segue a "Regra de CTA da confeitaria" (28/12) abaixo.**
5. **Pauta quente de preço (1 por semana, teste)**: reagir com a conta a um preço que virou notícia ou trend no nicho (ex.: "Barbeiro cobra R$ 637 no corte. Faz sentido? A conta."; produto da moda na confeitaria e quanto sobra). Fonte: notícia ou pesquisa de sábado; nunca usar vídeo, imagem ou nome de outro perfil.
6. **Seguidores**: CTA de série ("segue pra ver o ep. 2") converte mais que "segue pra mais contas". 2 dos 14 vídeos por semana viram "parte 1 / parte 2" (a parte 2 no dia seguinte, mesmo horário), sempre em molde de fala de cliente ou escolha.
7. Nichos (27/12): confeitaria 10 · barbearia 3 · salão 1 · loja 0, e no Instagram só confeitaria. O molde pesa mais que o nicho: barbearia com fala de cliente fez 812-1.300 no IG e com afirmação 135-151.
8. Meta de acompanhamento: no domingo, contar quantos vídeos da semana passaram de 1.000 em cada rede (base: Instagram 7 de 30 reels desde 09/12, TikTok 1 de 62, YouTube 1 de 88).
9. **Funil do Instagram (Rodrigo, 27/12)**: no domingo, além das views, medir por semana **seguidores novos e alcance** (Windsor `instagram`, conta `17841413748904784`, campos `follower_count_1d` e `reach_1d`, somar 7 dias) e, por Reel, `media_follows` e `media_profile_visits` (quais vídeos trazem seguidor). `profile_views_1d` e `website_clicks_1d` vêm vazios no Windsor: cliques no link só pelo print do painel do Instagram que o Rodrigo mandar, ou pelos utm `utm_source=instagram` no site. Base (13 a 26/12): **15 seguidores novos em 14 dias** com 17.777 de alcance somado; 25 e 26/12 tiveram o maior alcance (2.700 e 3.036) com 1 e 0 seguidores. Meta: subir seguidores por semana sem perder alcance. Registrar no APRENDIZADOS e no painel.

## Estrutura de todo vídeo (25-35 s, narrado)
1. **Gancho (0-3 s)**: texto visível no frame 0, até 8 palavras, falado nos 2 primeiros segundos. Mecânicas: R$ exato ("Perdeu R$ 50"), dor direta ("Agenda cheia. Conta vazia."), fala de cliente entre aspas, pergunta de dinheiro, série numerada. **Molde campeão (06/12): pergunta com meta ou resultado — "Quantos cortes pra tirar R$ 3.000 no mês?" (1.200 views) e "Vendeu 40 panetones. Sobrou quanto?" (657). Em teste em outros nichos (t29 loja).**
2. **Contexto**: a situação real (personagem, cliente no WhatsApp, agenda cheia).
3. **Corpo**: 1 ideia por tela, a conta no cupom, re-fisgada no meio ("Parece bom, né?").
4. **Virada**: o número que dói ou a regra em uma frase; o preço certo no app GPS do Preço.
5. **CTA**: confeitaria → "Regra de CTA da confeitaria" abaixo (link, voto ou Comenta CONTA). Barbearia e salão → sem mudança: pergunta para comentar + "segue pra mais contas"; nunca mandar para o link. Nunca oferta/preço do produto.
Roteiro falado: ~60-80 palavras, números por extenso, a tela resume e a voz explica. No máximo 4 linhas por tabela/cupom.

## Estilo visual atual: "claro" (Rodrigo, 01/12/2026)
Referências em `referencias/estilo-2026-12/`. Motor: `motor/src/Claro.jsx`. No `videos.json`: `"estilo":"claro"`, `"bg":"rosa|creme|blush|branco"`, `"nicho_selo":"CONFEITARIA|BARBEARIA|SALÃO|MEI|LOJA"`.
- Fundo claro com grade/pontinhos, selo GPS do Preço embaixo, legenda karaokê das `words` da narração.
- Personagens (`who`): ana (confeitaria), bia (só minissérie), beto (só série do Beto), cliente, **rafa** (barbeiro dos vídeos da grade, desde 27/12), **lu** (confeiteira do Comece aqui).
- Cenas: `headline` (manchete gigante `*rosa*`, `_vermelho_`, `+verde+`, personagem `who`: ana, bia, beto, cliente; `mood`), `char` (personagem + cards; `until` em segundos), `receipt` (cupom), `chat` (WhatsApp: `msgs`, `me`), `app` (GPS do Preço), `end` (pergunta + Curte · Compartilha · Segue). `stickers` em qualquer cena. Sincronizar com `"cue":"palavra"` (narrado) ou `"at"` em segundos.
- Rótulos de cupom curtos (até ~18 caracteres) para não quebrar linha.
- Outros estilos disponíveis no motor (`src/Anim.jsx`: bolo fatiado, balança, relógio, moedas, pote) podem voltar como teste se os números pedirem.
Trocar de estilo: o Rodrigo pede no painel ou aqui; a próxima produção semanal aplica.

## Regra de CTA da confeitaria (Rodrigo, 28/12/2026) — SÓ confeitaria
Motivo: 580 visitas ao perfil e só 7 cliques no link em 30 dias. O Reel de confeitaria não pode terminar só com "segue o perfil" ou "comenta". **Vale só para Reels de confeitaria**; barbearia e salão continuam como estão (seguir + votar, nunca o link, porque o teste grátis atual é só de confeitaria).
- **Proporção a cada 10 Reels de confeitaria (5/3/2)**:
  - **5 · link**: fecha com CTA falado e na tela para o link, variando a frase e mantendo "link no perfil" + "teste grátis". Base: "Link no perfil, testa grátis e descobre o preço certo do seu bolo em 2 minutos."
  - **3 · voto**: fecha com o dilema de voto **1, 2 ou 3** (três opções), o formato que gera comentário.
  - **2 · conta**: fecha com "Comenta CONTA" para a automação do direct. **Enquanto a automação estiver DESLIGADA** (ver "CTA de direct"), esses 2 viram **link** (fica 7/3/0) e o registro anota "conta→link".
- **Em todos os Reels de confeitaria, sem exceção**:
  - Legenda com a linha "Testa grátis o GPS do Preço no link do perfil 👆" (logo depois da pergunta ou do CTA).
  - Comentário fixado com o CTA do link para o teste grátis, mesmo quando o CTA falado for voto ou CONTA. Pelo Buffer: `metadata.instagram.firstComment` (ex.: "👆 Testa grátis o GPS do Preço: o link tá no perfil. Descobre o preço certo do seu bolo em 2 minutos."). O Buffer só publica o comentário; **fixar é manual** (o Rodrigo fixa no app) — avisar no painel quais Reels têm comentário para fixar. Se o Buffer recusar o firstComment (recurso pago), avisar o Rodrigo e não tirar a linha da legenda.
  - Nunca prometer resultado de venda nem inventar depoimento.
- **Ana e Bia**: mantêm o voto 1, 2 ou 3 e **nunca revelam quem ganhou**; o link vai na legenda e no comentário fixado. Contam no registro como "voto".
- **Onde vale cada versão**: o CTA de link e o de CONTA só fazem sentido no Instagram. Esses Reels têm **versão Instagram** (`<id>-ig`, só a cena `end` e a fala final trocadas, `NARRATE_SCENES=last`); TikTok e YouTube recebem a versão com voto.
- **No roteiro e no `videos.json`**: campo `"cta": "link|voto|conta"` em todo vídeo de confeitaria, e no topo de cada roteiro entregue a linha "CTA: link | voto | Comenta CONTA" + a conta dos últimos 10 Reels de confeitaria (ex.: "últimos 10: link 5 · voto 3 · conta 2").
- **Registro**: `controle/CTA-CONFEITARIA.md` (um Reel de confeitaria do Instagram por linha, em ordem de publicação). Antes de escolher o CTA de um Reel novo, ler as últimas 9 linhas e escolher o que mantém 5/3/2 na janela de 10. Começa na produção de 03/01/2027 (a semana de 28/12 foi feita antes da regra, toda com "1 ou 2").

## CTA de direct "Comenta CONTA" (Rodrigo, 27/12/2026)
O único caminho de compra hoje é o link da bio, e muita gente assiste sem seguir nem clicar (42,7 mil views em 30 dias, 223 seguidores). A ponte é um comentário com uma palavra: quem comenta **CONTA** recebe no direct o link do teste grátis do GPS do Preço Confeitaria. Sem oferta nem preço no post: o link só vai no direct, para quem pediu. A palavra é a mesma dos stories ("Manda CONTA no direct"), para usar uma automação só. Texto do fluxo: `controle/AUTOMACAO-DIRECT.md`.
- **STATUS: DESLIGADO.** O Rodrigo precisa montar a automação (ManyChat ou similar) e avisar no painel ou no chat. Enquanto estiver DESLIGADO, nenhum vídeo, legenda ou story pede "Comenta CONTA" (seria um pedido sem resposta). Quando o Rodrigo confirmar, trocar para LIGADO aqui.
- **Com LIGADO**, nos Reels de confeitaria do Instagram:
  - **2 de cada 10** Reels de confeitaria (desde 28/12; antes eram 5) terminam com "Comenta CONTA que eu te mando a calculadora grátis" na fala e na tela, de preferência os de molde meta em R$ ou perda em R$. Proporção completa na "Regra de CTA da confeitaria".
  - Como a automação só existe no Instagram, esses vídeos têm uma **versão Instagram** (`<id>-ig`): mesma peça, só a cena `end` e a fala final trocadas (`NARRATE_SCENES=last` no narrate.py). TikTok e YouTube recebem a versão normal, com "Comenta 1 ou 2".
  - Legenda: a linha "Comenta CONTA que eu te mando a calculadora grátis 👇" só nos Reels de CTA "conta". A linha do link ("Testa grátis o GPS do Preço no link do perfil 👆") vai em todos.
  - Stories: a tela 3 usa "Manda CONTA no direct" pelo menos 4 vezes por semana.
  - Medir no domingo: comentários com CONTA, cliques no link e seguidores novos por semana.

## Legenda
1ª linha = o gancho. 1-2 frases com a conta. Pergunta para comentar. "Segue o perfil pra mais contas de preço." "Valores de exemplo. Cada negócio tem sua conta." 3-5 hashtags (#precificacao + nicho). Instagram pode ter até 8 hashtags, variando de um post para outro, e "Segue o perfil" sem o @ do próprio perfil (a partir de 14/12; menção e hashtags repetidas podem acionar o filtro de spam). A mesma legenda vale para as 3 redes (no YouTube vira descrição). **Confeitaria no Instagram**: + a linha "Testa grátis o GPS do Preço no link do perfil 👆" e o comentário fixado com o link (ver "Regra de CTA da confeitaria"). Barbearia e salão: nunca citam o link.

## Instagram: stories e posts
- **Cor (Rodrigo, 27/12)**: stories, carrosséis, capas e avisos do Instagram no **tema rosa** (o padrão do `render_static.py` desde 27/12: fundo rosa com grade, texto vinho, destaque rosa), a mesma cara dos Reels "claro" de confeitaria. O azul-escuro antigo só com `"tema": "escuro"`.
- Story 09:00: 3 telas 1080x1920 (se a arte do Rodrigo ocupar a tela 1, a produção faz só as telas 2 e 3, às 09:01 e 09:02) — (1) pergunta/enquete em texto, (2) dica ou chamada para o vídeo do dia, (3) CTA "Segue" (o "Manda CONTA no direct" só com a automação LIGADA: ver "CTA de direct").
- Post 12:30 (desde 27/12): **3 carrosséis por semana (terça, quinta e sábado)**, cada um com a conta do Reel de confeitaria do dia contada passo a passo (quem viu o Reel salva a conta; quem chega pelo carrossel vai ver o Reel). Nada de imagem única nem post de texto: em 14 dias os posts de feed tiveram 1 a 17 views. Carrossel: capa com a promessa, a conta, slide final "salva" + "segue" (+ "Comenta CONTA" só com a automação LIGADA). Nos outros 4 dias, sem post de feed.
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

## Reel "Comece aqui" para fixar (Rodrigo, 27/12) — FEITO em 27/12 (`producao/semana-2026-12-28/videos/comece-aqui.mp4`, Instagram seg 28/12 20:00; personagem Lu). Não produzir de novo
Reel de confeitaria de 25-35 s que apresenta o perfil para quem chega: (1) gancho de dor no frame 0 ("Você vende bolo e não sabe quanto sobra?"), (2) a conta que quase ninguém faz (ingredientes + embalagem + gás/luz + a hora dela) com um bolo de exemplo conferido em Python, (3) o preço certo no app GPS do Preço, (4) "Aqui toda semana tem uma conta dessas. Segue o perfil e testa grátis pelo link." Molde: perda em R$ na 2ª pessoa. Personagem nova (não a Ana nem a Bia). Agendar **só no Instagram** num horário de vídeo que ficou vazio no Instagram na semana de 28/12, com legenda que termina em "Link do teste grátis no perfil". Id `comece-aqui`. Depois de sair, o Rodrigo fixa no lugar da Bia Ep. 2.

## Destaques do Instagram (27/12)
Capas e telas em `instagram/destaques/` (gerado por `estaticos.json`): capas COMECE AQUI, CONTAS, O APP, CLIENTES; stories "Comece aqui" (3 telas) e "O app" (3 telas, com link do teste na tela 3) agendados para 27/12 às 21:10 e 21:20. O Rodrigo cria os destaques no app. "Clientes" só com depoimento real enviado pelo Rodrigo.

## Painel
`controle/painel/` — escala de 7 dias atrás a 7 dias à frente nas 3 redes, com os vídeos tocando, números por rede e o botão para o Claude reavaliar. Regerar: ver `controle/painel/LEIA.md`.

## Tarefas automáticas
| Tarefa | Quando | Faz |
|---|---|---|
| GPS · Produção semanal (todas as redes) | domingo 14h | analisa a semana, ajusta esta estratégia, produz e agenda tudo da semana seguinte (inclui 1 episódio da Barbearia do Beto), atualiza o painel. No Instagram só agenda confeitaria |
| GPS · Reavaliar agora (botão do painel) | sob demanda | o mesmo ciclo quando o Rodrigo aperta o botão, com o pedido dele |
| GPS · YouTube série de histórias | ter e sex 17h41 | episódio da Ana |
