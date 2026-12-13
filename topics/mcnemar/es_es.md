---
id: mcnemar
lang: es_es
title: McNemar
template: method
status: published
---

## Qué responde esta prueba

Compara dos medidas categóricas del mismo sujeto — antes y después, dos evaluadores — y responde si hubo cambio en una dirección más que en la otra.

## Qué afirma la hipótesis nula

Que los cambios son simétricos: hay tantos sujetos que pasaron de "sí" a "no" como los que hicieron el camino inverso.

## Cómo leer el valor p aquí

En negrita por debajo del alfa indica un cambio sistemático en un sentido. Solo los casos **discordantes** informan la prueba: quien respondió igual las dos veces no contribuye, por numeroso que sea.

## Cuándo desconfiar

Un p no significativo junto a muchos casos concordantes suele reflejar pocos discordantes, no estabilidad demostrada. Con pocos discordantes Stat-z calcula la probabilidad exacta; por encima de eso usa la aproximación con corrección de continuidad.

## Ejemplo con la hoja de práctica

Las mismas personas respondiendo la misma pregunta en dos visitas: si caminan 150 minutos por semana. Cada columna es una visita, y sus porcentajes son de esa visita. McNemar mira solo a las personas cuya respuesta cambió y pregunta si más cambiaron en un sentido que en el otro: aquí, muchas más personas empezaron a caminar de las que dejaron.

La n indica el número de personas que respondieron en los dos momentos: si una persona respondió en el primero y no en el segundo, queda fuera del análisis, pues no hay cómo comparar su antes y después.
