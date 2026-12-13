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

El pie de la tabla enumera los pares que difieren, cada uno con su p corregido. El método de corrección se elige en Ajuste post-hoc (Kruskal), en el panel de opciones del Elemento: Bonferroni es el más conservador, Holm es uniformemente más potente con el mismo control, y "none" desactiva la corrección.

## Cuándo desconfiar

Las comparaciones solo aparecen tras un Kruskal-Wallis significativo. Dunn usa rangos calculados sobre **todos** los grupos, no solo sobre los dos comparados, así que el resultado de un par depende de quién más esté en el análisis.

## Ejemplo con la hoja de práctica

Este es el ejemplo de Kruskal-Wallis: las áreas en las columnas y los minutos de caminata en la fila en negrita. Kruskal-Wallis dice que algún área difiere; las comparaciones de Dunn, en el pie de la tabla, dicen qué pares, por rangos como Kruskal-Wallis, con valores p corregidos por el número de pares (Bonferroni por defecto).
