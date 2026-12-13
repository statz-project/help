---
id: spearman
lang: es_es
title: Correlación de Spearman
template: method
status: published
---

## Qué responde esta prueba

Mide si dos variables numéricas crecen juntas, usando el orden de los valores en lugar de los valores mismos. Detecta cualquier relación **monótona**, no solo la lineal. El coeficiente también va de −1 a +1: cerca de +1, cuando una crece la otra también tiende a crecer; cerca de −1, cuando una crece la otra tiende a disminuir; cerca de 0, no hay relación monótona.

## Qué afirma la hipótesis nula

Que no hay asociación monótona entre las dos variables: la posición de un caso en el ranking de una no informa nada sobre su posición en la otra.

## Cómo leer el valor p aquí

Se lee como Pearson — p para la evidencia, coeficiente para la magnitud — pero el coeficiente describe la concordancia entre los órdenes, no una recta. Un valor de 0,8 significa rankings muy parecidos, no que una variable sea 0,8 de la otra.

## Cuándo desconfiar

Stat-z elige Spearman cuando al menos una de las dos variables no supera la comprobación de normalidad. Al usar rangos resiste a los valores extremos, pero también descarta la magnitud: dos muestras con el mismo orden y escalas muy distintas dan el mismo coeficiente.

## Ejemplo con la hoja de práctica

Los minutos de caminata son asimétricos, así que Stat-z correlaciona sus rangos con Spearman en lugar de Pearson. Lea r como en Pearson: aquí es negativo, pues la presión en la visita 3 baja cuando los minutos suben. n cuenta las personas con ambos valores, una menos que la hoja, porque un participante faltó a la visita 3.
