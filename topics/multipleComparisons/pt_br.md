---
id: multipleComparisons
lang: pt_br
title: Comparações múltiplas
template: concept
status: published
---

## O que é

Cada teste tem uma chance de acusar diferença onde não há. Fazendo vários testes, essas chances se acumulam: com alfa de 0,05 e dez comparações independentes, a probabilidade de ao menos um falso positivo passa de 40%.

## Como ler aqui

As tabelas de post-hoc já vêm corrigidas: Tukey e Games-Howell corrigem por construção, e Dunn aplica o método escolhido em `adjust_kruskal`. Os p-valores dessas linhas já levam em conta quantas comparações foram feitas.

## Equívoco comum

Achar que a correção está errada porque a ANOVA foi significativa e nenhum par sobreviveu. Isso é o comportamento esperado: o teste de conjunto e os pares respondem perguntas diferentes, com poderes diferentes.

## Quando desconfiar

A correção cobre os pares dentro de **uma** análise. Se você comparar muitas relações no mesmo elemento, ou repetir o elemento com recortes diferentes até algo ficar significativo, nenhuma correção automática cobre isso.
