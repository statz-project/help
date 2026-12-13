---
id: wilcoxonSigned
lang: es_es
title: Wilcoxon (rangos con signo)
template: method
status: published
---

## Qué responde esta prueba

Compara dos medidas del mismo sujeto ordenando las diferencias por tamaño y observando si las mayores tienden a caer de un lado. Es la alternativa a la t pareada cuando las diferencias no superan la comprobación de normalidad.

## Qué afirma la hipótesis nula

Que las diferencias se distribuyen simétricamente alrededor de cero: los aumentos y las reducciones ocurren con la misma frecuencia y la misma magnitud.

## Cómo leer el valor p aquí

En negrita por debajo del alfa, como en la t pareada. Con pocos pares el p se calcula de forma exacta y no por aproximación, lo que importa justo donde más se usa esta prueba.

## Cuándo desconfiar

Stat-z elige Wilcoxon cuando las diferencias no superan la comprobación de normalidad. Los pares cuya diferencia es exactamente cero no contribuyen, así que la n efectiva puede ser menor que el número de filas. El estadístico informado es W+, la suma de los rangos de las diferencias positivas; algunos programas informan la menor de las dos sumas (de las positivas o de las negativas), así que el número puede no coincidir.

## Ejemplo con la hoja de práctica

Las mismas personas en las visitas 2 y 3, pero aquí los cambios están lejos de la normalidad, así que Stat-z elige automáticamente la prueba de Wilcoxon de rangos con signo en lugar de la t pareada. El valor p dice si los cambios se inclinan hacia un lado: aquí, los datos muestran una disminución significativa de la presión sistólica de la visita 2 a la visita 3.

Las filas de abajo describen cada visita por Mediana ± RIC, el resumen que acompaña a una prueba de rangos, y por Media ± DE, para comparar.

La n indica el número de pares válidos: el participante que faltó a la visita 3 no tiene par y queda fuera del análisis, pues no hay cómo comparar su antes y después.
