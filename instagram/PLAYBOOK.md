# Playbook Instagram — @rodrigo_gpsdopreco (GPS do Preço)

Publicação via Windsor.ai (connector "instagram", account "17841413748904784").
Conteúdo TODOS OS DIAS (segunda a domingo), 3 slots por dia (definido pelo Rodrigo em 24/11/2026):
| Horário (Brasília) | Slot | Formato | Ação Windsor |
|---|---|---|---|
| 09:00 | story | 2-3 telas 1080x1920 (imagem JPEG ou vídeo 3-60 s) | create_story {image_url} ou {video_url}, uma chamada por tela, na ordem |
| 12:30 | post | formato VARIA conforme tendência e resultado: carrossel (2-10 imagens 1080x1350), imagem única, "post só de texto" (frase forte em arte limpa), ou vídeo | 1 imagem → create_image_post; 2+ imagens → create_carousel_post; vídeo → create_video_post |
| 19:00 | reel | vídeo 1080x1920 animado | create_video_post {video_url, caption, share_to_feed: true, thumb_offset: 1500} |

Regras de formato do post: alternar formatos na semana (ex.: 3 carrosséis, 2 imagens/frases, 2 de outro formato em teste) e deixar os dados decidirem o mix nas semanas seguintes.
Stories: sem legenda e sem figurinhas via API. Usar sequência curta: (1) pergunta/enquete em texto ("Responde no direct: você cobra pela sua hora?"), (2) bastidor/dica rápida ou chamada para o post/reel do dia, (3) CTA "Segue e ativa o sininho" ou "Manda CONTA no direct". Sempre texto grande e legível.
Todo conteúdo pede para seguir (no CTA da arte/vídeo e na legenda: "Segue @rodrigo_gpsdopreco pra mais contas de preço").

## Agenda (fonte para as tarefas de publicação)
`instagram/agenda.json` — lista de itens:
`{"date": "AAAA-MM-DD", "slot": "story|post|reel", "format": "carrossel|imagem|texto|video|story", "urls": [...], "caption": "..."}` (story: urls na ordem, caption vazia)
URLs sempre jsDelivr com hash do commit: `https://cdn.jsdelivr.net/gh/ramislrodrigo-Insta/gps-midia@<sha>/<caminho>`.
Arquivos em `instagram/semana-AAAA-MM-DD/{stories,posts,reels}`.
Estáticos: `python3 instagram/engine/render_static.py instagram/semana-AAAA-MM-DD/estaticos.json` (tipos cover, rows, quote, text, list, table, cta, story).
Reels: `reels/videos.json` + `narrate.py` + `render.mjs` do tiktok/engine → `reels/videos/rN.mp4`.

## Identidade visual
Igual à semana `semana-2026-11-23` (raiz do repo): fundo azul-escuro, amarelo #F7B731, títulos condensados (Anton),
texto Inter, selo "GPS do Preço", "valores de exemplo", @rodrigo_gpsdopreco.
Reels animados: usar o motor `tiktok/engine` (trocar o @ do rodapé para @rodrigo_gpsdopreco via prop se necessário).
Reels com o Rodrigo falando: só se ele enviar o vídeo gravado.
Reels animados saem NARRADOS por padrão (voz clonada do Rodrigo no ElevenLabs, `narrate.py`), com as mesmas regras da seção Produção do tiktok/PLAYBOOK.md. Sem a chave ou com erro: reel sem narração e aviso na notificação.

## Conteúdo
- Mesmo mix de nichos do TikTok (confeitaria 50%, barbearia 20%, salão 15%, geral 15%).
- Post imagem/frase: uma frase forte + pergunta. Carrossel: capa com promessa, conta passo a passo, slide final com CTA "Comenta CONTA" (calculadora grátis), "salva" e "segue".
- Reel: PADRÃO VISUAL "claro" do tiktok/PLAYBOOK.md (Rodrigo, 01/12/2026, referências em referencias/estilo-2026-12/); gancho/corpo/CTA como no tiktok/PLAYBOOK.md (narrado; o fim pede comentário + curtir + compartilhar + seguir, Rodrigo 01/12/2026).
- Legendas: gancho na 1ª linha, a conta, CTA, "Valores de exemplo.", 5-8 hashtags.
- Conferir toda conta numérica com Python.

## Aprendizados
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

## Histórico de temas
- 23-27/11: bolo x3, escova, panetone, vizinho, corte de R$ 30 (reels/carrosséis); posts: preço te pagando, faturar≠lucrar, medo de aumentar, copiar concorrente, vender mais ganhar menos.
- 30/11-06/12 (reels narrados): bolo de 2 andares R$ 150 (conf) · comissão x aluguel de cadeira, 71 cortes (barb) · cesta de Natal R$ 120 sobra 0 (conf) · pé e mão R$ 50 sobra R$ 2 (salão) · gás do forno R$ 203/mês (conf) · quem paga seu 13º (MEI) · caixa de brownie amigo secreto R$ 35 (conf). Posts: 5 custos esquecidos do bolo (car) · tabela preço com lucro (img) · combo corte+barba R$ 55 por minuto (car) · "preço baixo fideliza o desconto" (texto) · 4 regras encomenda de Natal (car) · "faz mais barato que eu indico" (img) · kit de Natal revenda R$ 40 (car).
