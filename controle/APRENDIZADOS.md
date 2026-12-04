# Aprendizados — todas as redes

A produção semanal acrescenta uma entrada datada no TOPO a cada domingo (ou quando o botão do painel for apertado):
números da semana por rede, por nicho, por formato/estilo, melhores e piores ganchos, e a decisão MANTER / TESTAR / MUDAR / PARAR.
Nunca inventar números; dados do Buffer (`list_posts` com `includeMetrics`).

## 2026-12-04 — reestruturação (Rodrigo)
- Tudo publica pelo Buffer, inclusive Instagram (stories, posts e reels). Windsor sai da publicação.
- Um vídeo vai para as 3 redes (TikTok, Reels, Shorts) no mesmo horário: 12:00 e 20:00.
- Mix de vídeos: confeitaria 5, barbearia 3, loja/revenda 3, educativos (margem, markup, valor percebido) 3 por semana.
- Antes de produzir cada semana: avaliar os números e focar no formato, tipo de vídeo e desenho que estiverem funcionando melhor.
- ElevenLabs: chave nova em 04/12 (a anterior foi recusada). O Rodrigo achou as narrações ruins: a partir de agora, vozes Roberta / Victor Power / Viviane Mayra conforme o vídeo (motor/voz.json) e a fala do vídeo inteiro gerada de uma vez (sem picotar por cena). t27 (Roberta) e t28 (Victor) refeitos assim e trocados no Buffer. Comparar nos números: voz nova x voz clonada antiga.
- Pesquisa de concorrentes: o Rodrigo autorizou o Claude a observar perfis do nicho no navegador do computador dele (tarefa de sábado; só observar).

## Histórico TikTok / YouTube Shorts (até 04/12)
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

## Histórico Instagram (até 04/12)
- 2026-11-24: playbook criado. Semana 23-27/11 publicada pelas tarefas antigas.

- 2026-11-27: Rodrigo aprovou narração como padrão nos reels.

- 2026-11-29 — análise 15-29/11 (Windsor, puxado hoje 17:39 UTC; conta com 3 seguidores, amostra minúscula):
  - Alcance médio por formato: reel 7,8 (n=5) · carrossel 3,0 (n=4) · imagem/frase 2,0 (n=4). Views: reel 8,6 · carrossel 5,0 · imagem 2,0.
  - Melhor peça: reel "bolo × 3" (confeitaria, 24/11): alcance 15, 19 views, 17,7 s de retenção média, 50% pulam nos 3 s. Confeitaria = maior alcance médio por nicho (7,3).
  - Piores: frases genéricas multi-nicho ("copiar concorrente", "vender mais e ganhar menos"): alcance 1. Carrossel barbearia 27/11: alcance 0.
  - 0 salvamentos, 0 compartilhamentos, 0 comentários em 13 peças. Reels: retenção média 11,7 s, skip 46%.
  - Nada publicado em 28-29/11 (agenda.json vazia) e sem dados de stories. Todos os reels até 27/11 eram SEM narração: a semana 30/11 é a 1ª narrada (comparar na próxima análise).
  - Benchmarks 2026 (Metricool, Socialinsider, eMarketer): reels trazem alcance; carrosséis e perguntas trazem engajamento e salvamentos. Conta pequena cresce por alcance → reel diário é prioridade.
  - MANTER: reel diário 19h, gancho com R$ no frame 0, confeitaria em foco (4 de 7 reels).
  - MUDAR: mix do post de 2 carrosséis + 5 frases para 4 carrosséis + 2 imagens + 1 texto. Frase só 1x/semana e com um nicho claro.
  - TESTAR (semana 30/11): (1) imagem "tabela de consulta" pra salvar (p2, ter); (2) CTA com palavra do tema (CESTA, KIT, COMISSÃO/ALUGUEL) x "comenta o seu preço" x "CONTA".
  - PARAR: frase genérica para vários nichos ao mesmo tempo.
  - Datas da semana: Cyber Monday (30/11), 13º caindo, encomendas de Natal, amigo secreto e confraternizações.
  - Produção: ids de reel com prefixo da semana nos áudios (voz/ig1130-r1-01.mp3) para não sobrescrever vozes de outras semanas.
