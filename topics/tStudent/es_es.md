---
id: tStudent
lang: es_es
title: t de Student
template: method
status: published
---

## Qué responde esta prueba

Compara la media de una variable numérica entre exactamente dos grupos y responde si la diferencia observada es demasiado grande para explicarse solo por el azar, en el muestreo.

## Qué afirma la hipótesis nula

Que ambos grupos proceden de poblaciones con la misma media. La prueba nunca demuestra esa igualdad: solo mide hasta qué punto sus datos son incompatibles con ella.

## Cómo leer el valor p aquí

Es la probabilidad de observar una diferencia al menos tan grande como la suya si las medias fueran iguales. Por debajo del alfa del elemento (0,05 por defecto) el valor aparece en negrita — eso indica evidencia contra la igualdad, no el tamaño de la diferencia, que se lee en las medias y desviaciones de la propia tabla. En términos simples, un p en negrita dice que la diferencia entre las medias de los grupos es estadísticamente significativa.

## Cuándo desconfiar

Stat-z solo llega a la prueba t cuando ambos grupos superan la comprobación de normalidad; si las varianzas difieren, ya aplica la corrección de Welch sin cambiar el nombre de la prueba. Desconfíe si los grupos no son independientes — las medidas de las mismas personas en distintos momentos piden el análisis pareado — o si hay pocos valores con valores extremos marcados, situación en la que la media deja de representar al grupo.

## Ejemplo con la hoja de práctica

Cada columna es un nivel de la respuesta, Grupo, y la fila en negrita es la predictora, la presión en la visita 3. El valor p está en esa fila: en negrita, por debajo del alfa, dice que las dos medias difieren más de lo que explicaría el azar. El tamaño de la diferencia se lee en la fila Media ± DE, bajo cada grupo, y la fila n da el tamaño de cada grupo, sin el participante que faltó a la visita 3.
