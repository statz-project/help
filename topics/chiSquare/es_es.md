---
id: chiSquare
lang: es_es
title: Chi-cuadrado
template: method
status: published
---

## Qué responde esta prueba

Comprueba si dos variables categóricas están asociadas, comparando los recuentos observados en la tabla cruzada con los que cabría esperar si ambas fueran independientes.

## Qué afirma la hipótesis nula

Que las dos variables son independientes: conocer la categoría de una no cambia la distribución de la otra. Bajo esa hipótesis, cada casilla tendría el recuento esperado calculado a partir de los totales marginales.

## Cómo leer el valor p aquí

En negrita por debajo del alfa indica asociación entre las variables, sin decir dónde está. Active los residuos estandarizados para ver qué casillas se apartan de lo esperado y en qué dirección.

## Cuándo desconfiar

La prueba mide asociación, no causa ni dirección. Con recuentos esperados bajos la aproximación empeora, por lo que Stat-z cambia automáticamente a la prueba exacta de Fisher en tablas 2×2 con alguna esperada por debajo de 5. En tablas mayores ese cambio no existe: las casillas muy vacías piden categorías agrupadas.
