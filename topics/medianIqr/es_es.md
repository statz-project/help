---
id: medianIqr
lang: es_es
title: Mediana ± RIC
template: concept
status: published
---

## Qué es

El valor que parte el grupo por la mitad, junto con el rango intercuartílico: la distancia entre el cuartil inferior y el superior, es decir, la banda donde está el 50% central de los casos.

## Cómo leerlo aquí

Es el resumen que acompaña a las pruebas de rangos y el que mejor describe grupos asimétricos o con valores extremos. Los cuartiles usan la convención de tipo 7, la misma que R, así que los valores coinciden con ese software.

## Error común

Esperar que la mediana esté a medio camino entre el mínimo y el máximo. Parte por la mitad el **recuento** de casos, no la escala: en un grupo asimétrico queda lejos del centro del rango de valores.

## Cuándo desconfiar

La mediana ignora el tamaño de los valores extremos, lo que es una ventaja para describir y una pérdida cuando la magnitud importa. Con pocos casos salta de forma abrupta al añadir o quitar un valor.
