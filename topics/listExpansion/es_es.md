---
id: listExpansion
lang: es_es
title: Variables de lista
template: concept
status: published
---

## Qué es

Una variable de lista guarda varias respuestas en la misma celda: "¿qué síntomas tuvo?" con tres marcados. No puede cruzarse directamente, porque un caso pertenece a varias categorías a la vez.

## Cómo leerlo aquí

Stat-z expande la lista en una variable binaria por ítem: cada ítem se convierte en una pregunta de sí/no analizada por separado, y la cabecera de la tabla nombra ambos ejes para saber qué ítem está en juego.

## Error común

Sumar los porcentajes esperando el 100%. Cada ítem es independiente de los demás: quien marcó tres ítems se cuenta en tres filas, así que los totales superan el número de casos.

## Cuándo desconfiar

Los ítems marcados por muy pocos casos entran como grupos diminutos; la opción de recuento mínimo existe para dejarlos fuera. Cada ítem expandido es una prueba más, así que aquí valen las cautelas sobre comparaciones múltiples.

## Ejemplo con la hoja de práctica

Condiciones de salud es una columna de lista: una celda puede tener varias condiciones. Stat-z la expande en un par de filas sí/no por condición, cada una con el nombre de la columna, y compara los grupos en cada condición con su propia prueba y su propio valor p. Quien tiene dos condiciones cuenta en dos bloques, así que los bloques no suman el número de personas. Cuatro condiciones son cuatro pruebas: lea un p en negrita con el cuidado de las comparaciones múltiples.
