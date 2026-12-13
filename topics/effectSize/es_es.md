---
id: effectSize
lang: es_es
title: Tamaño de efecto
template: concept
status: published
---

## Qué es

Una medida de **cuánto** están asociadas las variables, no solo de si lo están. En tablas 2×2 Stat-z muestra la razón de momios o el riesgo relativo, según la opción elegida, con su intervalo de confianza al lado. Con variables numéricas no hay un índice aparte, como la d de Cohen: el tamaño del efecto se lee en la diferencia entre las medias (o medianas) de los grupos, en la unidad de la propia variable, y en una correlación, en la propia r.

## Cómo leerlo aquí

El valor 1 es la ausencia de efecto: una razón de 1 significa que la probabilidad (o el riesgo) es la misma en ambos grupos. Un intervalo que **no** contiene el 1 apunta en la misma dirección que un p por debajo del alfa, porque ambos se construyen al mismo nivel.

## Error común

Confundir la razón de momios con el riesgo relativo. Cuando el desenlace es frecuente, la razón de momios exagera bastante el riesgo relativo, y es este último el que corresponde a la lectura intuitiva de "cuántas veces más probable".

## Cuándo desconfiar

Solo tiene sentido en tablas 2×2 y desaparece si la opción de tamaños de efecto está desactivada. Con pocos casos el intervalo se vuelve muy ancho: una razón de 4 con intervalo de 0,9 a 18 no sostiene ninguna conclusión práctica.

## Ejemplo con la hoja de práctica

Es el ejemplo del chi-cuadrado con Mostrar tamaño de efecto activado, en las opciones del Elemento: aparecen dos columnas al lado de los grupos. La Odds Ratio compara las chances de responder Sí entre los grupos, frente a la fila No, marcada Ref; por encima de 1, caminar es más probable en el grupo intervención. El intervalo no contiene el 1, como dice el valor p en negrita, pero es muy ancho: solo una persona del control camina, así que el efecto es claro y su tamaño, impreciso.
