---
id: normality
lang: es_es
title: Normalidad
template: concept
status: published
---

## Qué es

La suposición de que los valores, en un histograma, forman aproximadamente una curva de campana: la mayoría cerca de la media, y cada vez menos a medida que se alejan de ella, por igual a ambos lados. En esta tabla es lo que decide entre una prueba de medias y una de rangos.

## Cómo leerlo aquí

Usted no la ve: Stat-z la comprueba por su cuenta, con la prueba de Lilliefors al 5%, y elige el método según el resultado. Por eso el mismo par de variables puede aparecer con t en un elemento y con Mann-Whitney en otro.

## Error común

Creer que la variable entera debe ser normal. Lo que se evalúa es cada grupo comparado y, en el caso pareado, las **diferencias** entre las dos medidas, no las medidas en sí.

## Cuándo desconfiar

Por debajo de tres valores la normalidad no es evaluable y Stat-z toma la vía no paramétrica. Un grupo con todos los valores iguales también se rechaza: es degenerado, no normal.

## Ejemplo con la hoja de práctica

Es el ejemplo de Mann-Whitney. La verificación de normalidad no aparece en la tabla, solo su resultado: los minutos de caminata no la pasaron, y por eso el pie de la tabla nombra Mann-Whitney en lugar de la t. Las dos filas de resumen muestran el porqué: en cada grupo la media queda muy por encima de la mediana, empujada por unas pocas personas que caminan mucho más que las demás de su grupo.
