---
id: tukey
lang: pt_br
title: Tukey
template: method
status: published
---

## O que este teste responde

Compara todos os pares de grupos depois de uma ANOVA significativa, respondendo quais pares diferem — que é o que a ANOVA não diz.

## O que a hipótese nula afirma

Para cada par, que os dois grupos têm a mesma média. Cada linha da tabela é uma hipótese própria, testada em conjunto com as demais.

## Como ler o p-valor aqui

Cada linha traz o par comparado e seu p-valor, já corrigido para o número de comparações feitas. É normal a ANOVA ser significativa e nenhum par sobreviver aqui: a correção é o preço de olhar todos os pares.

## Quando desconfiar

A tabela só aparece quando a ANOVA foi significativa; comparar pares sem esse passo inflaria os falsos positivos. Tukey supõe variâncias semelhantes, a mesma suposição da ANOVA — quando ela não vale, o Stat-z usa Games-Howell.
