"""Genera ../index.html a partir de las fuentes. Uso: python3 src/build.py"""
from pathlib import Path
d = Path(__file__).parent
import base64

# Retratos: src/muerte.* y src/jorge.* (jpg, png o webp). Si no hay retrato de Jorge, se omite.
def retrato(nombre):
    for ext, mime in [("jpg", "jpeg"), ("png", "png"), ("webp", "webp")]:
        f = d / f"{nombre}.{ext}"
        if f.exists():
            return f"data:image/{mime};base64,{base64.b64encode(f.read_bytes()).decode()}"
    return ""


js = f'const RETRATO="{retrato("muerte")}",RETRATO_JORGE="{retrato("jorge")}";\n' + "".join(
    (d / f).read_text(encoding="utf-8") for f in ["metrica.js", "data.js", "analisis.js", "juego.js", "app.js"])
body = (d / "plantilla.html").read_text(encoding="utf-8").replace("/*SCRIPT*/", js)
BASE = "https://lvdlm.github.io/Manrique/"  # GitHub Pages del repositorio
icono = "data:image/png;base64," + base64.b64encode((d.parent / "img/icono-64.png").read_bytes()).decode()
compartir = (
    f'<link rel="icon" type="image/png" href="{icono}">\n'
    '<link rel="icon" type="image/png" sizes="32x32" href="img/icono-32.png">\n'
    '<link rel="apple-touch-icon" href="img/apple-touch-icon.png">\n'
    '<meta property="og:type" content="website">\n'
    '<meta property="og:title" content="Coplas: un diálogo con la Muerte">\n'
    '<meta property="og:description" content="Juego sobre las Coplas a la muerte de su padre, de Jorge Manrique: elige las sextillas que suenan a Manrique y aprende cómo está hecho el poema.">\n'
    f'<meta property="og:image" content="{BASE}img/miniatura-compartir.png">\n'
    '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
    '<meta name="twitter:card" content="summary_large_image">\n'
    f'<meta name="twitter:image" content="{BASE}img/miniatura-compartir.png">\n')
head = ('<!doctype html>\n<html lang="es">\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<style>body{margin:0}[hidden]{display:none!important}</style>\n' + compartir)
(d.parent / "index.html").write_text(head + body, encoding="utf-8")
