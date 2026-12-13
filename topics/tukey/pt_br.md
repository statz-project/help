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

Para cada par, que os dois grupos têm a mesma média. Cada par é uma hipótese própria, testada em conjunto com as demais.

## Como ler o p-valor aqui

O rodapé lista os pares que diferem, cada um com seu p-valor, já corrigido para o número de comparações feitas. É normal a ANOVA ser significativa e nenhum par sobreviver aqui: a correção é o preço de olhar todos os pares.

## Quando desconfiar

As comparações só aparecem quando a ANOVA foi significativa; comparar pares sem esse passo inflaria os falsos positivos. Tukey supõe variâncias semelhantes, a mesma suposição da ANOVA — quando ela não vale, o Stat-z usa Games-Howell.

## Exemplo com a planilha de prática

Este é o exemplo da ANOVA: as faixas de renda nas colunas e a pressão na visita 1 na linha em negrito. O p-valor da ANOVA diz que alguma faixa difere; as comparações de Tukey, listadas no rodapé, dizem quais pares, cada um com o seu p-valor, já ajustado ao número de pares comparados.
