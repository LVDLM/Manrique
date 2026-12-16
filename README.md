# Coplas: diálogo con la Muerte

Juego de diálogo en tres actos sobre las *Coplas a la muerte de su padre* de Jorge Manrique, para Bachillerato. No usa IA ni necesita claves o servidor: basta abrir `index.html` en el navegador.

## Cómo funciona

| Acto | Contenido | Coplas trabajadas |
|---|---|---|
| I. La vida que pasa | Tiempo, río, camino, edad, Fortuna | 1, 3, 5, 8, 10 |
| II. Los que fueron | Muerte igualadora, *ubi sunt*, elogio del maestre | 14, 16, 17, 19, 21, 24, 26, 29 |
| III. En Ocaña | Las tres vidas y el buen morir | 33, 35, 36, 37, 38, 40 |

En los actos I y II se eligen dos de tres sendas, así que cada partida no recorre todas las estrofas.

## Puntuación

Cada sextilla vale 10 puntos: medida y pie quebrado (3), rima (2), figuras (3), ideas y léxico (2). Si el alumno falla, puede enmendar una vez y recuperar la mitad de la diferencia. Las preguntas de repaso valen 5 puntos.

Al reconocer los versos de Manrique se explican la medida, la rima, las figuras y las ideas, resaltadas sobre la estrofa. Antes de la explicación hay un reto opcional de 2 puntos extra, que se cuentan aparte y no alteran el porcentaje. Las explicaciones están en `src/analisis.js`.

## Final de la partida

Primero, la despedida de la Muerte (cuatro, según el resultado) y un epílogo histórico que distingue la ficción de la realidad. Después, «tu cancionero»: las coplas reconocidas y falladas, el criterio a reforzar, doce insignias (las de medida, rima, figuras e ideas, en dos niveles: más del 50 % y todos los puntos) y el informe con ellos.

## Nota para el profesorado

- En el poema, la Muerte habla con **don Rodrigo**. El diálogo con Jorge es una ficción didáctica.
- Las variantes incorrectas («versos de taller») están escritas para el juego y aparecen en cursiva. **No son de Manrique.**
- La valoración de figuras e ideas de cada variante es un criterio editorial: conviene revisarlo (`src/data.js`).
- El texto de las *Coplas* se ha tomado de [textos.info](https://www.textos.info/jorge-manrique/coplas-por-la-muerte-de-su-padre/pdf), con la copla 40 corregida según la [edición crítica de Foulché-Delbosc](https://www.gutenberg.org/ebooks/49333). Conviene cotejarlo con la edición que use el centro.
- El progreso se guarda solo en el navegador del alumno. El resultado se entrega con «Copiar mi informe».

## Retratos

- La Muerte: `src/muerte.png`, procedente de [pngegg](https://www.pngegg.com/es/png-bnrtf), indicada allí como de uso no comercial.
- Jorge Manrique: `src/jorge.webp`, tomado de [Clásicos Hispánicos](https://clasicoshispanicos.com/wp-content/uploads/2021/01/manrique_275web.jpg), indicado como libre de derechos. Se muestra en blanco y negro junto a sus respuestas.

## Editar

Las fuentes están en `src/`. Tras cambiarlas: `python3 src/build.py`.

## Icono y miniatura al compartir

En `img/` están el favicon (`favicon.ico`, `icono-16/32/48/64/180/192/512.png`), el `apple-touch-icon.png` y `miniatura-compartir.png` (1200×630), todos a partir del retrato de la Muerte. `src/build.py` los enlaza en la cabecera de `index.html` (etiquetas `og:` y `twitter:`). Para que la miniatura salga al compartir el enlace hay que activar GitHub Pages (Settings → Pages → rama `main`, carpeta raíz); la dirección esperada es `https://lvdlm.github.io/Manrique/`. Si el repositorio se publica en otra dirección, cambia `BASE` en `src/build.py`.
