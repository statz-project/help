---
id: homoscedasticity
lang: es_es
title: Homocedasticidad
template: concept
status: published
---

## Qué es

La suposición de que los grupos comparados tienen dispersiones parecidas. Una palabra difícil para una idea simple: las desviaciones típicas son del mismo orden de magnitud.

## Cómo leerlo aquí

También se comprueba automáticamente, y el resultado elige entre ANOVA y ANOVA de Welch y, con dos grupos, entre la t ordinaria y la t con corrección de Welch, que conserva el mismo nombre en la tabla.

## Error común

Tratarla como un tecnicismo. Dispersiones muy distintas suelen ser un hallazgo en sí: un tratamiento que funciona para unos y no para otros aumenta la variabilidad aunque la media apenas se mueva.

## Cuándo desconfiar

Compare las desviaciones típicas mostradas antes de concluir a partir del valor p. Si un grupo es mucho más disperso que el resto, describir la comparación solo por las medias oculta la parte más interesante de los datos.

## Ejemplo con la hoja de práctica

Es el ejemplo del ANOVA de Welch. Compare las desviaciones estándar en la fila Media ± DE: crecen del área urbana a la rural, así que las dispersiones no son del mismo orden. Stat-z lo notó y usó el ANOVA de Welch, nombrado en el pie de la tabla, en lugar del ANOVA común. La dispersión creciente también es un hallazgo: las distancias varían mucho más en el área rural.
