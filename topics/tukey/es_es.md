---
id: tukey
lang: es_es
title: Tukey
template: method
status: published
---

## Qué responde esta prueba

Compara todos los pares de grupos tras una ANOVA significativa, respondiendo qué pares difieren, que es lo que la ANOVA no dice.

## Qué afirma la hipótesis nula

Para cada par, que los dos grupos tienen la misma media. Cada fila de la tabla es una hipótesis propia, contrastada junto con las demás.

## Cómo leer el valor p aquí

Cada fila muestra el par comparado y su valor p, ya corregido por el número de comparaciones realizadas. Es normal que la ANOVA sea significativa y ningún par sobreviva aquí: la corrección es el precio de mirar todos los pares.

## Cuándo desconfiar

La tabla solo aparece cuando la ANOVA fue significativa; comparar pares sin ese paso inflaría los falsos positivos. Tukey supone varianzas comparables, la misma suposición que la ANOVA; cuando no se cumple, Stat-z usa Games-Howell.
