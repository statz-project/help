---
id: dunn
lang: es_es
title: Dunn
template: method
status: published
---

## Qué responde esta prueba

Compara todos los pares de grupos tras un Kruskal-Wallis significativo, respondiendo qué pares difieren, también por el orden de los valores.

## Qué afirma la hipótesis nula

Para cada par, que los dos grupos siguen la misma distribución — la hipótesis de Kruskal-Wallis aplicada a dos grupos a la vez.

## Cómo leer el valor p aquí

Cada fila muestra un par y su p corregido. El método de corrección se elige en las opciones (`adjust_kruskal`): Bonferroni es el más conservador, Holm es uniformemente más potente con el mismo control, y "none" desactiva la corrección.

## Cuándo desconfiar

La tabla solo aparece tras un Kruskal-Wallis significativo. Dunn usa rangos calculados sobre **todos** los grupos, no solo sobre los dos comparados, así que el resultado de un par depende de quién más esté en el análisis.
