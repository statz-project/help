---
id: mannWhitney
lang: es_es
title: Mann–Whitney
template: method
status: published
---

## Qué responde esta prueba

Compara dos grupos por el orden de sus valores, y no por sus medias, respondiendo si uno de los grupos tiende a presentar valores más altos que el otro.

## Qué afirma la hipótesis nula

Que, al extraer un valor de cada grupo, cualquiera de los dos tiene la misma probabilidad de ser el mayor — es decir, que ambos grupos se distribuyen igual.

## Cómo leer el valor p aquí

Se lee igual que en la prueba t: la probabilidad de un contraste al menos tan extremo como el suyo si la hipótesis nula fuera cierta, en negrita por debajo del alfa del elemento. Como la prueba solo usa el orden e ignora la magnitud, el tamaño de la diferencia se lee en la mediana y el IQR de la tabla.

## Cuándo desconfiar

Stat-z elige Mann-Whitney cuando al menos uno de los grupos no supera la comprobación de normalidad, algo frecuente en muestras pequeñas. Con pocos valores por grupo, el menor valor p que la prueba puede producir ya es alto: un resultado no significativo aquí suele significar datos insuficientes, no ausencia de diferencia.

## Ejemplo con la hoja de práctica

Las columnas son los grupos y la fila en negrita son los minutos de caminata, una variable asimétrica: pocas personas caminan mucho más que las demás, los valores no pasan la verificación de normalidad y Stat-z usa Mann-Whitney en lugar de la t. El valor p compara las posiciones de cada grupo en el ordenamiento, no las medias.

Debajo, Mediana ± RIC describe cada grupo, y Media ± DE viene justo después, para comparar. La media queda muy por encima de la mediana, empujada por quienes caminan mucho más que los demás de su grupo. La fila n da el tamaño de cada grupo. Las tres vienen de Estadísticas (por grupo), en las opciones del Elemento.
