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

Por debajo del alfa del elemento, un valor p en negrita indica que los grupos no son todos iguales, sin señalar el par responsable. Por eso Stat-z añade la tabla de Tukey cuando esto ocurre: compara los pares y es donde se lee qué diferencia sostiene el resultado.

## Cuándo desconfiar

Stat-z solo usa ANOVA cuando todos los grupos superan la comprobación de normalidad y tienen varianzas comparables; si las varianzas difieren, cambia automáticamente a la ANOVA de Welch. Un grupo muy pequeño o muy disperso influye en el resultado más de lo que su tamaño sugiere, así que compare también las desviaciones de la tabla.
