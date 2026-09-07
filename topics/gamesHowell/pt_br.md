---
id: gamesHowell
lang: pt_br
title: Games-Howell
template: method
status: published
---

## O que este teste responde

Compara todos os pares de grupos depois de uma ANOVA de Welch significativa, sem supor que os grupos tenham a mesma dispersão.

## O que a hipótese nula afirma

Para cada par, que os dois grupos têm a mesma média — a mesma hipótese de Tukey, avaliada com um erro-padrão calculado par a par.

## Como ler o p-valor aqui

A leitura é a de Tukey: um p corrigido por linha. Como cada par usa a própria dispersão, um par de grupos homogêneos pode ficar significativo aqui e não em Tukey, e um par que inclua um grupo muito disperso pode ficar mais conservador.

## Quando desconfiar

A tabela só aparece após uma ANOVA de Welch significativa. Se as variâncias forem de fato semelhantes, o Stat-z nem chega aqui — teria escolhido ANOVA e Tukey. Ver esta tabela é, por si só, um sinal de que os grupos diferem em dispersão.
