"""Genera ../index.html a partir de las fuentes. Uso: python3 src/build.py"""
from pathlib import Path
d = Path(__file__).parent
import base64

# Retrato de la Muerte: si existe src/muerte.jpg, .png o .webp se usa en lugar del dibujo
for nombre, mime in [("muerte.jpg", "jpeg"), ("muerte.png", "png"), ("muerte.webp", "webp"), ("muerte.svg", "svg+xml")]:
    if (d / nombre).exists():
        datos = base64.b64encode((d / nombre).read_bytes()).decode()
        break
js = f'const RETRATO="data:image/{mime};base64,{datos}";\n' + "".join((d / f).read_text(encoding="utf-8") for f in ["metrica.js", "data.js", "juego.js", "app.js"])
body = (d / "plantilla.html").read_text(encoding="utf-8").replace("/*SCRIPT*/", js)
head = ('<!doctype html>\n<html lang="es">\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<style>body{margin:0}[hidden]{display:none!important}</style>\n')
(d.parent / "index.html").write_text(head + body, encoding="utf-8")
