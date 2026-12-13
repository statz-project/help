---
id: chiSquare
lang: es_es
title: Chi-cuadrado
template: method
status: published
---

## Qué responde esta prueba

Comprueba si dos variables cualitativas (Q) están asociadas, comparando los recuentos observados en la tabla cruzada con una distribución teórica, la que cabría esperar si ambas variables fueran independientes.

## Qué afirma la hipótesis nula

Que las dos variables son independientes: la distribución de una no influye en la distribución de la otra.

## Cómo leer el valor p aquí

En negrita por debajo del alfa indica asociación entre las variables, sin decir dónde está. Los residuos estandarizados, calculados automáticamente, muestran qué casillas se apartan de lo esperado y en qué dirección.

## Cuándo desconfiar

La prueba mide asociación, no causa ni dirección. Con recuentos esperados bajos la aproximación empeora, por lo que Stat-z cambia automáticamente a la prueba exacta de Fisher en tablas 2×2 con alguna esperada por debajo de 5. En tablas mayores ese cambio no existe: las casillas muy vacías piden categorías agrupadas.

## Ejemplo con la hoja de práctica

Las columnas son los grupos y las filas las dos respuestas sobre caminar 150 minutos por semana en la visita 3. Cada porcentaje es de su columna, así que compare una fila entre los grupos. Las marcas junto a los conteos muestran dónde la tabla se aparta del azar: `†` más de lo esperado, `*` menos. Aquí el grupo intervención tiene más caminantes de lo que se esperaría por azar, y el grupo control tiene menos.
