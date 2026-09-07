---
id: pearson
lang: pt_br
title: Correlação de Pearson
template: method
status: published
---

## O que este teste responde

Mede a força e a direção da associação **linear** entre duas variáveis numéricas, resumida em um coeficiente r entre −1 e 1.

## O que a hipótese nula afirma

Que não há associação linear entre as duas variáveis na população, isto é, que o r verdadeiro é zero e o valor observado veio da variação amostral.

## Como ler o p-valor aqui

O p diz se há evidência de associação; o r diz o quanto ela importa. Leia os dois: com muitos pares, um r de 0,1 pode ser significativo e irrelevante. O intervalo de confiança ao lado é construído no nível que corresponde ao alfa escolhido.

## Quando desconfiar

r só enxerga o que é linear: uma relação forte em forma de U pode dar r próximo de zero. Alguns pontos extremos deslocam o coeficiente sozinhos, e o Stat-z só usa Pearson quando ambas as variáveis passam no teste de normalidade — caso contrário, calcula Spearman.
