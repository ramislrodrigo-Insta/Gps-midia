# Painel de controle

**Link:** https://claude.ai/artifact/RJT3w31r2GXXwcJBHVap8e (artifact "Controle GPS do Preço"; atualizar SEMPRE este mesmo link, nunca criar outro).

**Ao vivo (06/12/2026):** ao abrir, o painel lê o Buffer pelo conector "Buffer" do Rodrigo (`list_posts`, mesma janela de 15 dias, paginando)
e refaz a escala com status, horários, erros e números de agora; repete a cada 5 min enquanto está aberto. Capacidades publicadas:
`assets` + `mcp` (Claude Code Remote `fire_trigger`, Buffer `list_posts`); ao republicar, NÃO passe `capabilities` (mantém as duas).
Os dados embutidos (passos abaixo) servem só para os vídeos/imagens tocarem no painel e de reserva se o conector falhar; post novo
sem mídia embutida aparece com a miniatura do Buffer. Filtros: tipo (vídeo/post/story) e rede (TikTok/Instagram/YouTube).

O painel mostra a escala de 7 dias atrás até 7 dias à frente (TikTok, Instagram, YouTube), com os vídeos tocando, os números por rede,
a estratégia atual, o último aprendizado e o botão "Reavaliar e melhorar agora" (dispara a tarefa `trig_01LcH2CFWAezVXFMmi6Hq2vQ`
com o pedido escrito pelo Rodrigo).

## Como atualizar (na raiz do repo)
1. Buffer → `controle/painel/buffer-snapshot.json`: `list_posts` (organização `6b057ec86fac996102352894`, todas as redes, `includeMetrics: true`,
   status sent/scheduled/sending/error, `dueAt` de hoje−7 dias 00:00 até hoje+8 dias 00:00, -03:00; paginar). Gravar com Python no formato
   `{"generated_at", "posts":[{id, channel(tiktok|instagram|youtube), status, due, sent, first_line, text, media:[urls], media_kind(video|image|none), duration_ms, error, metrics:{tipo:valor}, metrics_updated}]}`.
   Copie os valores exatamente; nunca invente.
2. `python3 controle/painel/gerar.py dados` → `dados.json` (casa cada post com o arquivo do repositório pela 1ª linha da legenda ou pela URL).
   Linhas "SEM MÍDIA LOCAL" = post sem arquivo encontrado (aparece no painel sem vídeo; investigar se for recente).
3. `python3 controle/painel/gerar.py midia` → versões leves em `controle/painel/.cache/` e a lista `LOTE n [...]` do que falta subir.
4. Para cada lote: ferramenta Artifact, `url` do painel, `asset: true`, `file_paths` = o lote. Monte um JSON `{"controle/painel/.cache/<arquivo>": "/_blob/<id>"}`
   com as URLs devolvidas e rode `python3 controle/painel/gerar.py manifesto <esse.json>` (grava em `midia.json`; mídias já enviadas não sobem de novo).
5. `python3 controle/painel/gerar.py html` → `painel.html`; publique com a ferramenta Artifact passando `url` do painel e `file_path` = `controle/painel/painel.html`
   (leia o artifact antes com action read se a sessão ainda não o leu). Não passe `capabilities` (mantém assets + botão).
6. Commit de `dados.json`, `midia.json`, `buffer-snapshot.json`, `painel.html` (a pasta `.cache/` fica fora do git).

Arquivos: `template.html` (layout), `config.json` (id da tarefa do botão, lista de tarefas, links), `gerar.py`.
