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

Es el resumen que acompaña a las pruebas de rangos y el que mejor describe grupos asimétricos o con valores extremos. Cuando un cuartil cae entre dos valores observados, se interpola entre ambos, según su posición: la convención por defecto de muchos programas de estadística y hojas de cálculo.

## Error común

Esperar que la mediana esté a medio camino entre el mínimo y el máximo. Parte por la mitad el **recuento** de casos, no la escala: en un grupo asimétrico queda lejos del centro del rango de valores.

## Cuándo desconfiar

La mediana ignora el tamaño de los valores extremos, lo que es una ventaja para describir y una pérdida cuando la magnitud importa. Con pocos casos salta de forma abrupta al añadir o quitar un valor.

## Ejemplo con la hoja de práctica

Los minutos de caminata son asimétricos: la mayoría camina poco y unos pocos caminan mucho, como muestra el máximo, muy por encima del resto. Por eso la tabla trae Mediana ± RIC y, justo debajo, Media ± DE: los pocos que caminan mucho empujan la media muy por encima de la mediana, y la DE es tan grande como la propia media.

La mediana y el RIC describen mejor a la persona típica, debido a los valores extremos; elíjalos en Estadísticas (univariado), en las opciones del Elemento. La fila Valores ausentes cuenta al participante que faltó a la visita 3.
