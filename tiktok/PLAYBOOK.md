# Playbook TikTok — @metodo.tabelagps

Fonte da verdade para planejar, produzir e aprender com os vídeos do TikTok.
Atualizar a seção "Aprendizados" toda semana com os números reais.

## Cadência
- 2 vídeos por dia, 12:00 e 20:00 (horário de Brasília, -03:00).
- Subir para 3/dia (adicionar 07:30) só se a média de views das últimas 2 semanas se mantiver.
- Buffer pago desde 26/11/2026: sem o limite de 10 posts na fila. Manter ~5 dias programados (horizonte da rotina diária).

## YouTube Shorts
- Canal YouTube "Rodrigo Ramis" no Buffer: `6b0589658541f09ecb8938ca`.
- Os mesmos vídeos do TikTok viram Shorts às 12:09 e 20:09 (tarefa própria, mode shareNow, não ocupa a fila).
- Na análise de segunda, incluir os números do canal YouTube (Buffer) e comparar com o TikTok.

## PADRÃO VISUAL (Rodrigo, 01/12/2026) — vale para TODO vídeo novo: TikTok, Reels e YouTube (inclusive a série da Ana)
Referências: `referencias/estilo-2026-12/` (4 vídeos). Piloto: `tiktok/piloto-claro/` (c01-cento). No `videos.json`, use
`"estilo": "claro"`, `"bg": "rosa"|"creme"|"blush"|"branco"`, `"nicho_selo": "CONFEITARIA"|"BARBEARIA"|"SALÃO"|"MEI"`.
- Fundo claro com grade ou pontinhos; selo GPS do Preço fixo embaixo; legenda karaokê (balão branco, palavra falada escura, números em verde) — sai sozinha das `words` do narrate.py.
- Cenas (motor `src/Claro.jsx`), todas sincronizadas com `"cue": "palavra"`:
  - `headline`: manchete gigante em caixa alta (`*rosa*`, `_vermelho_`, `+verde+`) + personagem (`who`: ana, bia, beto, cliente; `mood`/`moods`: neutral, happy, sad, tired, shock).
  - `char`: personagem com cards em cima (`cards`: `{big:{label,value,tone}}`, `{rows:[{l,v,tone}]}`, `{kind:"agenda"}`; `until` para sumir).
  - `receipt`: cupom "CUSTO REAL · EXEMPLO" montando linha a linha + `total`.
  - `chat`: conversa de WhatsApp (`msgs` com `me`, `typing` digitando).
  - `app`: tela do GPS do Preço com cronômetro e cards (custo, piso, preço sugerido).
  - `end`: pergunta + Curte · Compartilha · Segue (YouTube: `"follow": "Se inscreve"`) + "Segue pra não perder a próxima conta". **Sem oferta/preço do produto** (Rodrigo: a oferta das referências era só exemplo).
  - `stickers` em qualquer cena: adesivo inclinado ("NO CHUTE", "Trabalhou de graça").
- Roteiro: gancho de dor/história em 1 frase falada + manchete; personagem/situação real (cliente pedindo desconto, agenda cheia e conta vazia); a conta no cupom; a virada no app; fim com pergunta + curte/compartilha/segue. 25-35 s, narrado.
- Toda semana, compare os vídeos novos com os antigos (views e retenção média) e registre aqui o que funciona por plataforma.

## Pilares (mix semanal de 14 vídeos)
| Pilar | Qtde | Horário preferido |
|---|---|---|
| Dor (gancho de dor + virada) | 5 | 20:00 |
| Educativo (conta animada, calcule junto) | 5 | 12:00 |
| Ferramenta / Método Tabela GPS | 2 | 12:00 |
| Série numerada ("Erro de preço nº X") | 2 | alterna |

## Mix de nichos (definido pelo Rodrigo em 26/11) — confeitaria em foco, variando com pequenos negócios
| Nicho | Vídeos/semana (de 21) |
|---|---|
| Confeitaria (foco; novelinha e venda sempre aqui) | 9 |
| Barbearia | 3 |
| Salão de beleza | 3 |
| Produtos / revenda | 3 |
| Pequenos negócios em geral / MEI | 3 |
Os pilares (dor, educativo, ferramenta, série) se distribuem dentro dos nichos. Revisar o % a cada 2 semanas pelos números.

### Banco de temas — confeitaria (sinais de busca, nov/2026)
- Bento cake: "o bolo que mais cresce em 2026" — quanto cobrar num bolo pequeno que dá o mesmo trabalho.
- Bolo de pote: custo por unidade, margem, por que R$ 8 pode dar prejuízo.
- Brigadeiro e doces "pelo cento": preço do cento x unidade, embalagem/forminha esquecida.
- Bolo de andar / encomenda de festa: horas de trabalho, decoração, entrega.
- Natal (até 24/12): panetone, chocotone, cesta de Natal, encomendas — "faça a conta antes de abrir encomenda".
- iFood/delivery: embutir taxa do app e promoção que a confeiteira banca.
- "Multiplicar por 3" (regra popular que falha) e "planilha/calculadora grátis" (demanda alta: muitos sites oferecem).
- Gás, luz e forno: o custo invisível da confeitaria caseira.

### Banco de temas — barbearia
- "Quantos cortes para tirar um salário mínimo" (pauta viral em portais).
- Comissão x aluguel de cadeira: qual sobra mais.
- Barbeiro que cobra caro (casos virais) — preço é posicionamento, não só custo.
- Combo corte + barba, assinatura/plano mensal: quando compensa.
- Lâmina, produto, maquininha e tempo de cadeira por corte.

## Estrutura de cada vídeo (20-25 s)
1. **Gancho (0-3 s)** — texto já visível no frame 0, no máximo 8 palavras.
   Usar uma destas mecânicas: número exato em R$ ("sobrou R$ 0?"), acusação/dor direta
   ("Agenda cheia. Conta vazia."), frase de cliente entre aspas ("Faz por R$ 50?"),
   promessa numerada ("O preço certo em 3 passos"), série ("Erro de preço nº 2").
2. **Contexto (3-7 s)** — nomeia o problema na situação real (salão, barbearia, confeitaria).
3. **Corpo (7-18 s)** — no máximo 3 telas, 1 ideia por tela, números animados.
   Uma "re-fisgada" no meio ("Parece pouco, né?", "Mas o pior...", "E quanto mais vende, mais perde").
4. **Virada / payoff** — o número que dói ou a regra em uma frase ("Desconto sai do lucro, não do preço").
5. **CTA (fim do vídeo, Rodrigo 01/12/2026)** — pergunta com palavra-chave para comentário + chamada para
   **curtir, compartilhar e seguir** em TODO vídeo (TikTok, Reels e YouTube). Falado: "<pergunta>? Comenta ... Curte,
   compartilha com quem precisa, e segue pra mais contas." (YouTube: "...e se inscreve"). Na tela, a cena `cta` já mostra
   a fileira Curte · Compartilha · Segue (`"follow": "Se inscreve"` no YouTube; `"actions": false` só desliga se o Rodrigo pedir).
   Séries: "...e segue pro nº X".

## Legenda
- TODO vídeo pede para seguir: no CTA da tela ("…e segue pra mais contas") e na legenda ("Segue o perfil pra mais contas de preço."). Nunca escrever @metodo.tabelagps na legenda: o Buffer corta no ponto e marca o perfil errado (@metodo).
- 1ª linha = o gancho. Depois 1-2 frases com a conta. Pergunta para comentar. "Valores de exemplo."
- 3 a 5 hashtags específicas (#precificacao + nicho do vídeo).

## Fontes de tendência (a cada planejamento)
1. Buscas web por precificação / confeitaria / salão / barbearia / MEI no TikTok (títulos das páginas "discover").
2. Relatórios semanais de formatos de negócios (ex.: tryvolume.app/working/business-and-marketing).
3. Números da própria conta via Buffer (mais confiável — peso cresce com o tempo).
TikTok bloqueia leitura direta de vídeos; não inventar números de outros perfis.

## Produção
- Roteiros em `tiktok/semana-AAAA-MM-DD/videos.json` (cenas: hook, text, rows, big, steps, cta).
- **Animações com metáfora visual (Rodrigo, 30/11/2026)**: não fazer reel só de tabela. Todo reel tem pelo menos 1-2 cenas animadas (src/Anim.jsx), escolhendo a que combina com a conta:
  - `cake` (bolo fatiado: preço = bolo inteiro, cada custo é uma fatia que sai, o centro mostra a sobra): `{type:'cake', title, sub, total, slices:[{label, value, kind, at|cue}], rest:{label, tone, at|cue}}`.
  - `scale` (balança: duas opções lado a lado, pende para a maior): `{type:'scale', title, sub, left:{label, value, at|cue}, right:{...}}`.
  - `clock` (relógio girando horas e somando dinheiro): `{type:'clock', title, sub, hours, at, spin, hoursLabel, hoursFmt:'min'?, rate?, moneyLabel?, flame?, result:{label, value, tone, at|cue}?}`.
  - `coins` drain (moedas do lucro voando para a chama): `{type:'coins', mode:'drain', pre, value, prefix, at, count, stackLabel, sinkLabel, post}`; stacks (pilhas comparando valores): `{type:'coins', mode:'stacks', title, stacks:[{label, value, tone, at|cue}]}`.
  - `jar` (pote em camadas) continua valendo. Qualquer cena aceita `stamp: {text, at|cue, tone}` (carimbo). Cenas animadas ligam o granulado de fundo.
  - Prévia rápida de frames: `node still.mjs <pasta> <id> 5.0,9.5 <saida>`.
- **Narração é padrão (Rodrigo, 27/11/2026)**: todo vídeo novo sai narrado com a voz clonada do Rodrigo ("Rr") no ElevenLabs, no modelo do piloto `tiktok/piloto/videos.json` (p01).
  - Cada cena ganha `"say"`: a fala, escrita como se fala (números por extenso: "dez reais e trinta e seis"), batendo com os números da tela. A tela resume; a voz explica.
  - Roteiro inteiro com ~60-75 palavras para o vídeo ficar em 25-30 s (o p01, com 95 palavras, deu 37 s).
  - Gancho falado nos 2 primeiros segundos; CTA falado pede o comentário e o "segue".
  - Antes do render: `cd tiktok/engine && ELEVEN_API_KEY=... python3 narrate.py ../semana-AAAA-MM-DD <ids>` (grava voz em public/voz/, legenda palavra a palavra e ajusta `dur`). Use `"cue": "palavra"` para sincronizar elementos com a fala.
  - Conferir no MP4 que há faixa de áudio com voz (ffprobe/volumedetect) e ouvir/ler as legendas em 2-3 frames.
  - Sem `ELEVEN_API_KEY` no ambiente ou erro na API: renderizar sem narração (sem `say`), marcar `"narrado": false` e avisar o Rodrigo na notificação. Nunca gravar a chave no repositório.
- Render: `cd tiktok/engine && npm install && CHROME_PATH=<chrome-headless-shell> node render.mjs ../semana-AAAA-MM-DD [ids]`.
- Commitar os MP4 e usar a URL jsDelivr com o hash do commit no Buffer:
  `https://cdn.jsdelivr.net/gh/ramislrodrigo-Insta/gps-midia@<sha>/tiktok/<semana>/videos/<id>.mp4`.
  Se o Buffer responder "Video could not be read", usar
  `https://raw.githubusercontent.com/ramislrodrigo-Insta/gps-midia/<sha>/tiktok/<semana>/videos/<id>.mp4`.
- Chrome no ambiente: `/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
  (fontes Google bloqueadas: o motor usa fontes embutidas em src/fonts.css).
- Buffer: canal TikTok `6b0580eb8541f09ecb88e8bd`, org `6b057ec86fac996102352894`. Sempre `customScheduled` com `dueAt` em -03:00.
- Conferir toda conta antes de publicar. Margem: preço = custo ÷ (1 - margem).

## Aprendizados
- 2026-12-03: ElevenLabs respondeu 401 ("Invalid API key") com a chave das instruções. t27-t28 saíram sem narração (`narrado: false`, falas em `fala_pendente`, timings fixos). Com chave nova: renomear `fala_pendente` → `say`, trocar `at` por `cue`, rodar narrate.py, renderizar e trocar no Buffer.
- 2026-12-01 (Rodrigo): todo vídeo sai narrado e termina pedindo comentário + curtir + compartilhar + seguir/se inscrever (TikTok, Instagram, YouTube). Conferido em 01/12: fila do TikTok t15-t22 e reels r3-r7 já narrados; t14 (cento) estava sem voz e foi narrado e trocado no Buffer antes de sair. CTAs de t14-t22 e r3-r7 regravados com a nova chamada. `narrate.py` aceita `NARRATE_SCENES=last` para regravar só o CTA.
- 2026-12-01 (Rodrigo): animações mais dinâmicas, com figuras e personagens, não só texto e tabela. Ele vai mandar um vídeo de referência; usar HyperFrames (pacote npm `hyperframes`, HTML→MP4, roda local) ou melhorar o motor Remotion para chegar nesse estilo. Analisar os vídeos toda semana: separar os melhores ganchos e corpos (views, retenção média) e repetir a estrutura.
- 2026-12-01 (Buffer, retenção): TikTok, os animados seguem com 1,5-2 s de retenção média; exceções: "Agenda cheia. Conta vazia." 5,3 s e os vídeos antigos com o Rodrigo (2-5 s). Melhor em views: "Vendeu 40 panetones. Sobrou quanto?" (656, 3x a média de ~220): tema de Natal + pergunta de dinheiro no gancho. Reels do Instagram têm poucas views (3-20), mas retenção bem maior (5-17 s). YouTube: Shorts com 5-61 views; Ana ep1 48.
- 2026-11-24: primeira leva (t01-t10, 25 a 29/11) programada. Sem dados ainda.

- 2026-11-24: Rodrigo definiu confeitaria como foco nº 1 ("produto da bola da vez"), com vídeos específicos também de barbearia.

- 2026-11-26: Rodrigo assinou o Buffer pago; acabou o limite de 10 agendados.
- 2026-11-25: motor corrigido: o gancho agora aparece inteiro no frame 0 (antes entrava com fade de ~3-6 frames; t01-t10 saíram assim). Vale a partir do t11.

- 2026-11-27: Rodrigo aprovou narração como padrão (TikTok e Reels) depois do piloto p01. Comparar views/retenção narrado x sem narração nas próximas análises.

- 2026-11-29: Rodrigo forneceu a chave do ElevenLabs; está nas instruções das tarefas agendadas (TikTok, Instagram semanal, série Ana), nunca no repositório. t15-t18 refeitos narrados (26-31 s). Tabelas com 5 linhas sobrepõem a legenda falada: em vídeo narrado, no máximo 4 linhas por tabela.
- 2026-11-27 (YouTube): Ana Confeiteira vs Shorts comuns (Buffer, 27/11 17h45). Ep1 sem narração 48 views (2 curtidas); ep1 narrado 37 views; Shorts comuns de 25-26/11: 22, 11, 12, 12 (média ~14). Episódios têm ~3x as views, mas com 1 dia a mais no ar e amostra mínima; ainda sem comentários. Narração não superou a versão muda no ep1 (pode ser canibalização do mesmo tema). Ep2 (narrado) publicado 27/11 17h42. Rever na próxima sexta.
- 2026-11-30 (análise semanal, Buffer 30/11): t01-t10 (25-29/11) tiveram de 195 a 248 views (média 221) e retenção média de 2,2 s em vídeos de 21-22 s; 0 comentários, 0-3 curtidas. As views quase iguais indicam que nenhum saiu do lote inicial do TikTok. Destaque: t08 "Agenda cheia. Conta vazia." (dor emocional curta, sem tabela) teve 234 views e 5,3 s de retenção média (2,4x a média). Os vídeos mais vistos foram t09 "quanto vale sua hora" (248) e t04 "Faz por R$ 50?" (239). O pior foi t07 "Método Tabela GPS em 3 passos": 202 views, 1,46 s e 0 curtidas. Os vídeos antigos feitos à mão, com título emocional ("Empresário falido", "Atenção confeitarias"), também seguraram mais (5-7 s). t11/t12 ainda sem métricas. Narrado x sem narração: os primeiros narrados saem em 02/12, então ainda não há comparação. Shorts no YouTube: 11-23 views.
  - Manter: dor/acusação curta no gancho, CTA de comentário e Natal na confeitaria (panetone, trufas, cestas e doces natalinos são as buscas da temporada).
  - Testar (no máximo 2 variáveis): (1) narração, que já está na fila; (2) 1 vídeo de dor emocional curta por dia às 20:00, no estilo t08, com metáfora animada antes de qualquer tabela.
  - Mudar: a primeira cena depois do gancho passa a ser animação (bolo, balança, relógio), não tabela, porque a retenção cai antes dos 2 s.
  - Parar: o formato "Método em N passos" de lista seca (pior vídeo). A ferramenta volta como prova dentro de uma conta, não como lista.
  - Mix de nichos sem mudança (dados insuficientes: só 10 vídeos, todos sem tração).

## Histórico de temas (não repetir em menos de 3 semanas)
- t01 4 partes do preço · t02 sobrou R$ 0 · t03 taxa da maquininha · t04 desconto R$ 10 = 83% do lucro
- t05 Erro nº1 esquecer salário (bolo) · t06 Black Friday 30% off · t07 Método Tabela GPS 3 passos
- t08 agenda cheia, conta vazia · t09 quanto vale sua hora · t10 Erro nº2 copiar o vizinho
- t11 bolo de pote a R$ 8 (confeitaria, educativo) · t12 40 panetones, sobrou quanto? (confeitaria, dor, Natal)
- t13 quantos cortes pra tirar R$ 3.000 (barbearia, educativo) · t14 cento de brigadeiro a R$ 100, sobrou R$ 0 (confeitaria, dor)
- t15 progressiva a R$ 120, sobra R$ 5 (salão, educativo) · t16 multiplicou por 3? perdeu R$ 12, bento cake (confeitaria, dor) — narrados em 29/11 (refeitos com a chave)
- t17 somou 50%, lucro não é 50% (revenda, educativo, markup x margem) · t18 bolo de R$ 50 no app, caiu R$ 37 (confeitaria, dor, delivery) — narrados em 29/11 (refeitos com a chave)
- t19 comissão ou aluguel de cadeira? abaixo de 65 cortes a comissão ganha (barbearia, educativo) · t20 Erro nº3 esqueceu o gás (confeitaria, série) — narrados em 29/11
- t21 kit de trufas a R$ 35, sobra R$ 5 (confeitaria, educativo, Natal, bolo + relógio) · t22 dezembro lotado, janeiro no vermelho (salão/barbearia, dor emocional, balança) — narrados em 30/11
- t23 cesta de Natal a R$ 120, sobra R$ 3 (confeitaria, educativo, Natal) · t24 faturou R$ 5 mil, cadê o dinheiro? salário fixo (MEI, dor emocional) — estilo claro, narrados em 01/12
- t25 bolo de andar a R$ 250, perde R$ 20 (confeitaria, educativo, festa de fim de ano) · t26 2 anos sem reajuste, R$ 600 a menos por mês (barbearia, dor emocional) — estilo claro, narrados em 02/12
- t27 50 lembrancinhas de Natal a R$ 5, perdeu R$ 50 (confeitaria, educativo, encomenda corporativa, chat) · t28 12 horas de unha, R$ 10 por hora (salão/manicure, dor emocional) — estilo claro, SEM narração (chave ElevenLabs inválida em 03/12); falas guardadas em `fala_pendente` para regravar
