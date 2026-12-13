---
id: anova
lang: pt_br
title: ANOVA
template: method
status: published
---

## O que este teste responde

Compara as médias de três ou mais grupos de uma só vez e responde se ao menos um deles difere dos demais. É um teste de conjunto: ele não diz quais grupos diferem.

## O que a hipótese nula afirma

Que todos os grupos têm a mesma média populacional, e que a variação entre as médias observadas é apenas a variação que se espera dentro de cada grupo.

## Como ler o p-valor aqui

Abaixo do alfa do elemento, o p-valor em negrito indica que os grupos não são todos iguais — sem apontar o par responsável. É por isso que, quando esse resultado aparece, o Stat-z acrescenta as comparações de Tukey ao rodapé, que comparam os pares e mostram qual diferença sustenta o resultado.

## Quando desconfiar

O Stat-z só usa ANOVA quando todos os grupos passam no teste de normalidade e têm variâncias semelhantes; se as variâncias diferirem, ele troca automaticamente para a ANOVA de Welch, ou para Kruskal-Wallis, se algum grupo não passa no teste de normalidade. Um grupo muito pequeno ou muito disperso influencia o resultado mais do que o seu tamanho sugere, então compare também os desvios na tabela.

## Exemplo com a planilha de prática

Uma coluna por faixa de renda, a resposta, e a pressão na visita 1 na linha em negrito. Um p-valor significativo diz que a média de ao menos uma faixa difere das outras, não qual. O rodapé responde: lista os pares de faixas que diferem, pelas comparações de Tukey.
