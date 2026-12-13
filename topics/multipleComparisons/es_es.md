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

Las comparaciones post-hoc, en el pie de la tabla, ya vienen corregidas: Tukey y Games-Howell corrigen por construcción, y Dunn aplica el método elegido en Ajuste post-hoc (Kruskal), en el panel de opciones del Elemento. Sus valores p ya tienen en cuenta cuántas comparaciones se hicieron.

## Error común

Creer que la corrección está mal porque la ANOVA fue significativa y ningún par sobrevivió. Ese es el comportamiento esperado: la prueba de conjunto y los pares responden preguntas distintas, con potencias distintas.

## Cuándo desconfiar

La corrección cubre los pares dentro de **un** análisis. Si compara muchas relaciones en el mismo elemento, o repite el elemento con distintos recortes hasta que algo resulte significativo, ninguna corrección automática cubre eso.

## Ejemplo con la hoja de práctica

Es el ejemplo del ANOVA. El valor p en la fila en negrita dice que algún nivel de ingresos difiere; el pie de la tabla lista entonces los pares que difieren, según las comparaciones de Tukey. El valor p de cada par ya viene corregido por los tres pares comparados, así que puede leerse contra el alfa tal como está.
