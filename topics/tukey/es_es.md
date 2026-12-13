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

Para cada par, que los dos grupos tienen la misma media. Cada par es una hipótesis propia, contrastada junto con las demás.

## Cómo leer el valor p aquí

El pie de la tabla enumera los pares que difieren, cada uno con su valor p, ya corregido por el número de comparaciones realizadas. Es normal que la ANOVA sea significativa y ningún par sobreviva aquí: la corrección es el precio de mirar todos los pares.

## Cuándo desconfiar

Las comparaciones solo aparecen cuando la ANOVA fue significativa; comparar pares sin ese paso inflaría los falsos positivos. Tukey supone varianzas comparables, la misma suposición que la ANOVA; cuando no se cumple, Stat-z usa Games-Howell.

## Ejemplo con la hoja de práctica

Este es el ejemplo del ANOVA: los niveles de ingresos en las columnas y la presión en la visita 1 en la fila en negrita. El valor p del ANOVA dice que algún nivel difiere; las comparaciones de Tukey, enumeradas en el pie de la tabla, dicen qué pares, cada uno con su valor p, ya ajustado al número de pares comparados.
