---
id: mannWhitney
lang: pt_br
title: Mann-Whitney
template: method
status: published
---

## O que este teste responde

Compara dois grupos pela ordem dos valores, e não pelas médias, respondendo se um dos grupos tende a apresentar valores mais altos que o outro.

## O que a hipótese nula afirma

Que, ao sortear um valor de cada grupo, qualquer um deles tem a mesma chance de ser o maior — ou seja, que os dois grupos se distribuem da mesma forma.

## Como ler o p-valor aqui

A leitura é a mesma do teste t: a probabilidade de um contraste ao menos tão extremo quanto o seu se a hipótese nula fosse verdadeira, em negrito abaixo do alfa do elemento. Como o teste usa apenas a ordem e ignora a magnitude, é na mediana e no IQR da tabela que você lê o tamanho da diferença.

## Quando desconfiar

O Stat-z escolhe Mann-Whitney quando ao menos um dos grupos falha no teste de normalidade, o que é frequente em amostras pequenas. Com poucos valores por grupo, o menor p-valor que o teste consegue produzir já é alto: um resultado não significativo aqui costuma significar dados insuficientes, e não ausência de diferença.

## Exemplo com a planilha de prática

As colunas são os grupos e a linha em negrito são os minutos de caminhada, uma variável assimétrica: poucas pessoas caminham muito mais que as demais, os valores não passam na verificação de normalidade e o Stat-z usa Mann-Whitney no lugar do t. O p-valor compara as posições de cada grupo no ordenamento, não as médias.

Abaixo, Mediana ± IQR descreve cada grupo, e Média ± DP vem logo depois, para comparar. A média fica bem acima da mediana, puxada por quem caminha muito mais que os demais dentro do grupo. A linha n dá o tamanho de cada grupo. As três vêm de Estatísticas (por grupo), nas opções do Elemento.
