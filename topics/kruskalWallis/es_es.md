---
id: kruskalWallis
lang: es_es
title: Kruskal–Wallis
template: method
status: published
---

## Qué responde esta prueba

Compara tres o más grupos por el orden de sus valores, respondiendo si al menos uno tiende a presentar valores más altos que los demás. Es el equivalente de la ANOVA cuando la media no es el resumen adecuado.

## Qué afirma la hipótesis nula

Que todos los grupos se distribuyen igual, de modo que la posición de un valor en el ranking general no depende del grupo del que procede.

## Cómo leer el valor p aquí

En negrita por debajo del alfa indica que los grupos no son todos iguales, sin señalar cuáles. Cuando ocurre, Stat-z añade la tabla de Dunn con las comparaciones por pares, ya corregida por el número de comparaciones realizadas.

## Cuándo desconfiar

Stat-z elige esta prueba cuando al menos un grupo no supera la comprobación de normalidad. Al trabajar con rangos detecta bien los desplazamientos entre grupos, pero se confunde cuando los grupos comparten la mediana y difieren sobre todo en dispersión — lea la mediana y el IQR de cada grupo antes de describir el resultado.

## Ejemplo con la hoja de práctica

Una columna por área, y los minutos de caminata en la fila en negrita. Los minutos son asimétricos, así que Stat-z compara las áreas por rangos con Kruskal-Wallis en lugar del ANOVA. Un valor p significativo dice que al menos un área se aparta de las demás; el pie de la tabla nombra los pares que difieren, según las comparaciones de Dunn.

Mediana ± RIC describe cada área; Media ± DE viene justo debajo, para comparar. La media queda por encima de la mediana cuando algunas personas caminaron mucho más que las demás de su grupo. La fila n da el número de personas en cada área. Las tres vienen de Estadísticas (por grupo), en las opciones del Elemento.
