---
id: fisherExact
lang: es_es
title: Prueba exacta de Fisher
template: method
status: published
---

## Qué responde esta prueba

Responde la misma pregunta que el chi-cuadrado en una tabla 2×2 — si las dos variables están asociadas — pero calculando la probabilidad exacta en lugar de una aproximación.

## Qué afirma la hipótesis nula

Que las dos variables son independientes. Fijados los totales marginales, la prueba enumera todas las tablas posibles y suma la probabilidad de aquellas al menos tan extremas como la suya.

## Cómo leer el valor p aquí

Se lee como el chi-cuadrado, en negrita por debajo del alfa. Como el p procede de un recuento exacto, es fiable incluso con pocos casos, que es justo la situación en la que Stat-z lo elige.

## Cuándo desconfiar

Stat-z usa Fisher cuando la tabla es 2×2 y algún recuento esperado queda por debajo de 5. Eso resuelve la aproximación, no la escasez: con pocos casos el intervalo de confianza de la razón de momios suele ser demasiado ancho para sostener una conclusión práctica, por pequeño que sea el p.

## Ejemplo con la hoja de práctica

Los eventos adversos son raros y un grupo no tiene ninguno, así que algunos conteos esperados son demasiado pequeños para el chi-cuadrado y Stat-z usa la prueba exacta de Fisher. Aquí el valor p queda por encima del alfa, por eso no está en negrita: con tan pocos eventos, la diferencia observada entre los grupos (hubo más eventos adversos en el grupo intervención) puede deberse al azar. Eso no prueba que los grupos sean iguales, solo que una muestra tan pequeña no permite decirlo.
