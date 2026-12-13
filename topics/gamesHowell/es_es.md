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

Se lee como Tukey: un p corregido por par. Como cada par usa su propia dispersión, un par de grupos homogéneos puede resultar significativo aquí y no en Tukey, y un par que incluya un grupo muy disperso puede salir más conservador.

## Cuándo desconfiar

Las comparaciones solo aparecen tras una ANOVA de Welch significativa. Si las varianzas fueran realmente comparables, Stat-z no llegaría aquí: habría elegido ANOVA y Tukey. Ver estas comparaciones es, en sí, una señal de que los grupos difieren en dispersión.

## Ejemplo con la hoja de práctica

Este es el ejemplo del ANOVA de Welch: las áreas en las columnas y la distancia a un parque en la fila en negrita, cuya dispersión crece del área urbana a la rural. Con varianzas desiguales, Stat-z compara los pares con Games-Howell en lugar de Tukey; el pie de la tabla enumera los pares que difieren, cada uno con su valor p.
