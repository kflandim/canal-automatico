# canal-automatico
Fabrica automatica de videos: roteiro -> voz (Edge TTS, GitHub Actions) -> animacao (motor/) -> postagem.
- `roteiros/*.txt`: roteiros (blocos separados por linha em branco). Ao entrar um roteiro novo, o Actions gera `audio/<nome>.mp3`.
- `motor/b5..b7`: renderizadores Canvas/Playwright dos videos ja feitos (b5 = base, b6 e b7 = variantes).
- `voz/gerar_voz.py`: gerador de voz.

## Estilo
- `styles/historico-prompt.txt`: prompt de estilo "histórico" (colagem de papel, brilho neon, granulado). O tópico dentro dele é de um vídeo antigo; só vale a direção visual.
- `styles/historico-referencia.png`: folha de referência (quadros + paleta #EBC687 #090706 #D89939 #A87837 #233A54).
