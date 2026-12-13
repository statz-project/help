---
id: anova
lang: es_es
title: ANOVA
template: method
status: published
---

## Qué responde esta prueba

Compara las medias de tres o más grupos a la vez y responde si al menos uno difiere de los demás. Es una prueba de conjunto: no dice qué grupos difieren.

## Qué afirma la hipótesis nula

Que todos los grupos tienen la misma media poblacional y que la dispersión entre las medias observadas es solo la variación esperable dentro de cada grupo.

## Cómo leer el valor p aquí

Por debajo del alfa del elemento, un valor p en negrita indica que los grupos no son todos iguales, sin señalar el par responsable. Por eso Stat-z añade las comparaciones de Tukey al pie de la tabla cuando esto ocurre: comparan los pares y muestran qué diferencia sostiene el resultado.

## Cuándo desconfiar

Stat-z solo usa ANOVA cuando todos los grupos superan la comprobación de normalidad y tienen varianzas comparables; si las varianzas difieren, cambia automáticamente a la ANOVA de Welch, o a Kruskal-Wallis si algún grupo no supera la comprobación de normalidad. Un grupo muy pequeño o muy disperso influye en el resultado más de lo que su tamaño sugiere, así que compare también las desviaciones de la tabla.

## Ejemplo con la hoja de práctica

Una columna por nivel de ingresos, la respuesta, y la presión en la visita 1 en la fila en negrita. Un valor p significativo dice que la media de al menos un nivel difiere de las otras, no cuál. El pie de la tabla lo responde: enumera los pares de niveles que difieren, según las comparaciones de Tukey.
