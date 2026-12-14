"""Genera ../index.html a partir de las fuentes. Uso: python3 src/build.py"""
from pathlib import Path
d = Path(__file__).parent
js = "".join((d / f).read_text(encoding="utf-8") for f in ["metrica.js", "data.js", "juego.js", "app.js"])
body = (d / "plantilla.html").read_text(encoding="utf-8").replace("/*SCRIPT*/", js)
head = ('<!doctype html>\n<html lang="es">\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<style>body{margin:0}[hidden]{display:none!important}</style>\n')
(d.parent / "index.html").write_text(head + body, encoding="utf-8")
