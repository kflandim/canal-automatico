"""Gera um mp3 por roteiro (roteiros/*.txt -> audio/*.mp3) com Edge TTS.
Uso: python voz/gerar_voz.py [arquivo.txt ...]   (sem argumentos: todos os roteiros sem mp3)
Voz: variavel VOZ (padrao pt-BR-AntonioNeural). Velocidade: variavel VELOCIDADE (padrao +5%)."""
import asyncio, os, sys, pathlib
import edge_tts

RAIZ = pathlib.Path(__file__).resolve().parent.parent
VOZ = os.environ.get("VOZ", "pt-BR-AntonioNeural")
VELOCIDADE = os.environ.get("VELOCIDADE", "+5%")

async def gerar(txt: pathlib.Path):
    saida = RAIZ / "audio" / (txt.stem + ".mp3")
    blocos = [b.strip() for b in txt.read_text(encoding="utf-8").split("\n\n") if b.strip()]
    with open(saida, "wb") as f:
        for b in blocos:  # um bloco por vez: textos longos (capitulos) nao estouram limite
            com = edge_tts.Communicate(b, VOZ, rate=VELOCIDADE)
            async for ch in com.stream():
                if ch["type"] == "audio":
                    f.write(ch["data"])
    print("OK:", saida.name, f"({len(blocos)} blocos)")

async def main():
    (RAIZ / "audio").mkdir(exist_ok=True)
    alvos = [pathlib.Path(a) for a in sys.argv[1:]] or [
        t for t in sorted((RAIZ / "roteiros").glob("*.txt")) if not (RAIZ / "audio" / (t.stem + ".mp3")).exists()]
    for t in alvos:
        await gerar(t)

asyncio.run(main())
