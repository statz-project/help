---
id: welchAnova
lang: pt_br
title: ANOVA de Welch
template: method
status: published
---

## O que este teste responde

Responde a mesma pergunta da ANOVA — se ao menos um dos grupos difere dos demais — mas sem supor que todos tenham a mesma dispersão.

## O que a hipótese nula afirma

Que todos os grupos têm a mesma média populacional. A diferença em relação à ANOVA comum não está na hipótese, e sim em como o teste pondera cada grupo: aqui os mais dispersos pesam menos.

## Como ler o p-valor aqui

A leitura é a da ANOVA: em negrito abaixo do alfa, indica que os grupos não são todos iguais, sem dizer quais. O post-hoc correspondente é o de Games-Howell, que também não supõe variâncias iguais e por isso pode discordar de Tukey nos mesmos dados.

## Quando desconfiar

O Stat-z chega aqui quando os grupos passam no teste de normalidade mas as variâncias diferem — o que costuma ser um sinal em si, e não um detalhe técnico: grupos com dispersões muito distintas às vezes contam uma história mais interessante que a comparação de médias. Vale olhar os desvios na tabela antes de concluir pelo p-valor.

## Exemplo com a planilha de prática

Uma coluna por área, e a distância até um parque na linha em negrito. Repare nos desvios-padrão: crescem da área urbana à rural, as variâncias são desiguais e o Stat-z usa a ANOVA de Welch, que não as supõe iguais. O p-valor diz que as médias das áreas diferem; o rodapé lista quais pares, pelas comparações de Games-Howell.
