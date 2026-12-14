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
head = ('<!doctype html>\n<html lang="es">\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<style>body{margin:0}[hidden]{display:none!important}</style>\n')
(d.parent / "index.html").write_text(head + body, encoding="utf-8")
