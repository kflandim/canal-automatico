# canal-automatico
Fabrica automatica de videos: roteiro -> voz (Edge TTS, GitHub Actions) -> animacao (motor/) -> postagem.
- `roteiros/*.txt`: roteiros (blocos separados por linha em branco). Ao entrar um roteiro novo, o Actions gera `audio/<nome>.mp3`.
- `motor/b5..b7`: renderizadores Canvas/Playwright dos videos ja feitos (b5 = base, b6 e b7 = variantes).
- `voz/gerar_voz.py`: gerador de voz.
