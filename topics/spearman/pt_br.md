---
id: spearman
lang: pt_br
title: Correlação de Spearman
template: method
status: published
---

## O que este teste responde

Mede se duas variáveis numéricas crescem juntas, usando a ordem dos valores em vez dos valores em si. Detecta qualquer relação **monótona**, não apenas a linear. O coeficiente também vai de −1 a +1: perto de +1, quando uma cresce a outra também tende a crescer; perto de −1, quando uma cresce a outra tende a diminuir; perto de 0, não há relação monótona.

## O que a hipótese nula afirma

Que não há associação monótona entre as duas variáveis: a posição de um caso no ranking de uma variável não informa nada sobre sua posição na outra.

## Como ler o p-valor aqui

A leitura é a de Pearson — p para a evidência, coeficiente para a magnitude — mas o coeficiente descreve a concordância entre as ordens, não uma reta. Um valor de 0,8 significa rankings muito parecidos, não que uma variável seja 0,8 da outra.

## Quando desconfiar

O Stat-z escolhe Spearman quando ao menos uma das duas variáveis falha no teste de normalidade. Por usar postos, ele resiste a valores extremos, mas também descarta a magnitude: duas amostras com o mesmo ordenamento e escalas muito diferentes produzem o mesmo coeficiente.

## Exemplo com a planilha de prática

Os minutos de caminhada são assimétricos, então o Stat-z correlaciona os seus postos com Spearman no lugar de Pearson. Leia r como em Pearson: aqui é negativo, pois a pressão na visita 3 cai quando os minutos sobem. n conta as pessoas com os dois valores, uma a menos que a planilha, porque um participante faltou à visita 3.
