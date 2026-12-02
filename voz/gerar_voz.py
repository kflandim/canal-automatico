"""Gera um mp3 por roteiro (roteiros/*.txt -> audio/*.mp3) com Edge TTS.
Uso: python voz/gerar_voz.py [arquivo.txt ...]   (sem argumentos: todos os roteiros sem mp3)
Voz: variavel VOZ (padrao pt-BR-AntonioNeural). Velocidade: variavel VELOCIDADE (padrao +5%)."""
import asyncio, os, sys, pathlib, json
import edge_tts

RAIZ = pathlib.Path(__file__).resolve().parent.parent
VOZ = os.environ.get("VOZ", "pt-BR-AntonioNeural")
VELOCIDADE = os.environ.get("VELOCIDADE", "+5%")

async def gerar(txt: pathlib.Path):
    saida = RAIZ / "audio" / (txt.stem + ".mp3")
    blocos = [b.strip() for b in txt.read_text(encoding="utf-8").split("\n\n") if b.strip()]
    palavras, inicio, marcas = [], 0.0, []
    with open(saida, "wb") as f:
        for b in blocos:  # um bloco por vez: textos longos (capitulos) nao estouram limite
            marcas.append(round(inicio, 3))
            com = edge_tts.Communicate(b, VOZ, rate=VELOCIDADE, boundary="WordBoundary")
            n = 0
            async for ch in com.stream():
                if ch["type"] == "audio":
                    f.write(ch["data"]); n += len(ch["data"])
                elif ch["type"] == "WordBoundary":
                    palavras.append({"t": round(inicio + ch["offset"] / 1e7, 3), "d": round(ch["duration"] / 1e7, 3), "w": ch["text"]})
            inicio += n / 6000.0  # mp3 CBR 48 kbps => 6000 bytes por segundo
    (RAIZ / "audio" / (txt.stem + ".json")).write_text(json.dumps({"dur": round(inicio, 3), "blocks": marcas, "words": palavras}, ensure_ascii=False), encoding="utf-8")
    print("OK:", saida.name, f"({len(blocos)} blocos, {len(palavras)} palavras, {inicio:.1f}s)")

async def main():
    (RAIZ / "audio").mkdir(exist_ok=True)
    alvos = [pathlib.Path(a) for a in sys.argv[1:]] or [
        t for t in sorted((RAIZ / "roteiros").glob("*.txt")) if not (RAIZ / "audio" / (t.stem + ".json")).exists()]
    for t in alvos:
        await gerar(t)

asyncio.run(main())
