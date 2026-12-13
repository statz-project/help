---
id: pearson
lang: es_es
title: Correlación de Pearson
template: method
status: published
---

## Qué responde esta prueba

Mide la fuerza y la dirección de la asociación **lineal** entre dos variables numéricas, resumida en un coeficiente r entre −1 y 1. Cuanto más cerca de +1, más fuerte la relación directa (cuando una crece, la otra también crece); cuanto más cerca de −1, más fuerte la relación inversa (cuando una crece, la otra disminuye); cerca de 0, no hay relación lineal.

## Qué afirma la hipótesis nula

Que no hay asociación lineal entre las dos variables en la población, es decir, que la r verdadera es cero y el valor observado procede de la variación muestral.

## Cómo leer el valor p aquí

El p indica si hay evidencia de asociación; la r indica cuánto importa. Lea ambos: con muchos pares, una r de 0,1 puede ser significativa e irrelevante. El intervalo de confianza contiguo se construye al nivel que corresponde a su alfa.

## Cuándo desconfiar

La r solo ve lo lineal: una relación fuerte en forma de U puede dar una r próxima a cero. Unos pocos puntos extremos pueden desplazar el coeficiente por sí solos, y Stat-z solo usa Pearson cuando ambas variables superan la comprobación de normalidad; en caso contrario calcula Spearman automáticamente.

## Ejemplo con la hoja de práctica

La fila en negrita une la predictora, la edad, con la respuesta, la presión en la visita 1. Debajo, n es el número de personas con ambos valores, r la correlación (positiva: la presión sube con la edad) y el IC el rango de valores plausibles para r. El valor p dice que r difícilmente es cero; la fuerza de la relación se lee en r.
