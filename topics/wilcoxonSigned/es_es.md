---
id: wilcoxonSigned
lang: es_es
title: Wilcoxon (rangos con signo)
template: method
status: published
---

## Qué responde esta prueba

Compara dos medidas del mismo sujeto ordenando las diferencias por tamaño y observando si las mayores tienden a caer de un lado.

## Qué afirma la hipótesis nula

Que las diferencias se distribuyen simétricamente alrededor de cero: los aumentos y las reducciones ocurren con la misma frecuencia y la misma magnitud.

## Cómo leer el valor p aquí

En negrita por debajo del alfa, como en la t pareada. Con pocos pares el p se calcula de forma exacta y no por aproximación, lo que importa justo donde más se usa esta prueba.

## Cuándo desconfiar

Stat-z elige Wilcoxon cuando las diferencias no superan la comprobación de normalidad. Los pares cuya diferencia es exactamente cero no contribuyen, así que la n efectiva puede ser menor que el número de filas. El estadístico informado es W+ (la V de R), convención distinta de las implementaciones que informan el menor de los dos.
