---
id: kruskalWallis
lang: pt_br
title: Kruskal-Wallis
template: method
status: published
---

## O que este teste responde

Compara três ou mais grupos pela ordem dos valores, respondendo se ao menos um deles tende a apresentar valores mais altos que os outros. É o equivalente da ANOVA quando as médias não são o resumo adequado.

## O que a hipótese nula afirma

Que todos os grupos se distribuem da mesma forma, de modo que a posição de um valor no ranking geral não depende do grupo a que ele pertence.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, indica que os grupos não são todos iguais, sem apontar quais. Quando isso ocorre, o Stat-z acrescenta a tabela de Dunn com as comparações par a par, já corrigida para o número de comparações feitas.

## Quando desconfiar

O Stat-z escolhe este teste quando ao menos um grupo falha no teste de normalidade. Por trabalhar com postos, ele detecta bem deslocamentos entre grupos, mas confunde-se quando os grupos têm a mesma mediana e dispersões muito diferentes — leia a mediana e o IQR de cada grupo antes de descrever o resultado.

## Exemplo com a planilha de prática

Uma coluna por área, e os minutos de caminhada na linha em negrito. Os minutos são assimétricos, então o Stat-z compara as áreas por postos com Kruskal-Wallis no lugar da ANOVA. Um p-valor significativo diz que ao menos uma área se afasta das outras; o rodapé nomeia os pares que diferem, pelas comparações de Dunn.

Mediana ± IQR descreve cada área; Média ± DP vem logo abaixo, para comparar. A média fica acima da mediana quando algumas pessoas caminharam muito mais que as demais do grupo. A linha n dá o número de pessoas em cada área. As três vêm de Estatísticas (por grupo), nas opções do Elemento.
