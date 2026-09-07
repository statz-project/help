---
id: gamesHowell
lang: es_es
title: Games-Howell
template: method
status: published
---

## Qué responde esta prueba

Compara todos los pares de grupos tras una ANOVA de Welch significativa, sin suponer que los grupos tengan la misma dispersión.

## Qué afirma la hipótesis nula

Para cada par, que los dos grupos tienen la misma media — la hipótesis de Tukey, evaluada con un error estándar calculado par a par.

## Cómo leer el valor p aquí

Se lee como Tukey: un p corregido por fila. Como cada par usa su propia dispersión, un par de grupos homogéneos puede resultar significativo aquí y no en Tukey, y un par que incluya un grupo muy disperso puede salir más conservador.

## Cuándo desconfiar

La tabla solo aparece tras una ANOVA de Welch significativa. Si las varianzas fueran realmente comparables, Stat-z no llegaría aquí: habría elegido ANOVA y Tukey. Ver esta tabla es, en sí, una señal de que los grupos difieren en dispersión.
