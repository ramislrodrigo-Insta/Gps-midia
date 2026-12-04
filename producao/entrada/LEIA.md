# Entrada de vídeos prontos (feitos fora da produção automática)

Coloque aqui o vídeo pronto (vertical 9:16, .mp4, até 3 min) e, ao lado, um .txt com o MESMO nome contendo a legenda.
Opcional na 1ª linha do .txt: `quando: 2026-12-10 12:00` (dia e horário desejados) e `redes: tiktok, instagram, youtube`.

Exemplo:
- `bolo-de-pote-v2.mp4`
- `bolo-de-pote-v2.txt` → 
  ```
  quando: 2026-12-10 20:00
  Bolo de pote a R$ 8? ...legenda completa...
  ```

A produção semanal (domingo) e o botão "Reavaliar" do painel agendam esses vídeos PRIMEIRO, nas 3 redes, no horário pedido
(ou no próximo horário livre de 12:00/20:00), e depois movem os arquivos para `producao/entrada/agendados/`.
Sem .txt, o Claude escreve a legenda pelo padrão da estratégia.
