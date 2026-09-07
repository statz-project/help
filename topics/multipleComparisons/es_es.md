---
id: multipleComparisons
lang: es_es
title: Comparaciones múltiples
template: concept
status: published
---

## Qué es

Cada prueba tiene una probabilidad de señalar una diferencia inexistente. Al hacer varias, esas probabilidades se acumulan: con alfa de 0,05 y diez comparaciones independientes, la probabilidad de al menos un falso positivo supera el 40%.

## Cómo leerlo aquí

Las tablas post-hoc ya vienen corregidas: Tukey y Games-Howell corrigen por construcción, y Dunn aplica el método elegido en `adjust_kruskal`. Los valores p de esas filas ya tienen en cuenta cuántas comparaciones se hicieron.

## Error común

Creer que la corrección está mal porque la ANOVA fue significativa y ningún par sobrevivió. Ese es el comportamiento esperado: la prueba de conjunto y los pares responden preguntas distintas, con potencias distintas.

## Cuándo desconfiar

La corrección cubre los pares dentro de **un** análisis. Si compara muchas relaciones en el mismo elemento, o repite el elemento con distintos recortes hasta que algo resulte significativo, ninguna corrección automática cubre eso.
