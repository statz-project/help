---
id: pairedT
lang: es_es
title: t pareada
template: method
status: published
---

## Qué responde esta prueba

Compara dos medidas del **mismo** sujeto — antes y después, derecha e izquierda, dos métodos aplicados a los mismos sujetos — y responde si el cambio medio difiere de cero.

## Qué afirma la hipótesis nula

Que la diferencia media entre ambas medidas es cero en la población. Observe que la hipótesis es sobre la diferencia de cada par, no sobre las dos medias por separado.

## Cómo leer el valor p aquí

En negrita por debajo del alfa indica que el cambio observado es demasiado grande para ser azar. La magnitud está en la diferencia media y su intervalo de confianza, no en el p.

## Cuándo desconfiar

Lo que debe ser aproximadamente normal son las **diferencias**, no las medidas originales, y eso es lo que Stat-z comprueba antes de elegir esta prueba; si las diferencias no lo superan, usa Wilcoxon. El emparejamiento debe ser real: si las dos columnas proceden de sujetos distintos, el análisis correcto es el no pareado.

## Ejemplo con la hoja de práctica

Aquí no hay predictora: las dos respuestas son las mismas personas medidas dos veces, la presión en las visitas 1 y 2, y la prueba trabaja con el cambio de cada persona. El valor p en la fila en negrita dice si el cambio medio difiere de cero; la fila Media ± DE muestra la media de cada visita, y la diferencia entre ellas es ese cambio. Aquí, los datos muestran una disminución significativa de la presión sistólica de la visita 1 a la visita 2.

La n indica el número de pares válidos: si una persona fue observada en el primer momento y no en el segundo, queda fuera del análisis, pues no hay cómo comparar su antes y después.
