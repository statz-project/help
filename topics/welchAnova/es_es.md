---
id: welchAnova
lang: es_es
title: ANOVA de Welch
template: method
status: published
---

## Qué responde esta prueba

Responde la misma pregunta que la ANOVA — si al menos un grupo difiere de los demás — sin suponer que todos tengan la misma dispersión.

## Qué afirma la hipótesis nula

Que todos los grupos tienen la misma media poblacional. La diferencia con la ANOVA ordinaria no está en la hipótesis, sino en cómo la prueba pondera cada grupo: aquí los más dispersos pesan menos.

## Cómo leer el valor p aquí

Se lee como en la ANOVA: en negrita por debajo del alfa indica que los grupos no son todos iguales, sin decir cuáles. El post-hoc correspondiente es el de Games-Howell, que tampoco supone varianzas iguales y por eso puede discrepar de Tukey con los mismos datos.

## Cuándo desconfiar

Stat-z llega aquí cuando los grupos superan la comprobación de normalidad pero sus varianzas difieren, lo que suele ser un hallazgo en sí mismo y no un tecnicismo: grupos con dispersiones muy distintas a veces cuentan una historia más interesante que la comparación de medias. Conviene leer las desviaciones de la tabla antes de concluir a partir del valor p.

## Ejemplo con la hoja de práctica

Una columna por área, y la distancia a un parque en la fila en negrita. Observe las desviaciones estándar: crecen del área urbana a la rural, las varianzas son desiguales y Stat-z usa el ANOVA de Welch, que no las supone iguales. El valor p dice que las medias de las áreas difieren; el pie de la tabla enumera qué pares, según las comparaciones de Games-Howell.
