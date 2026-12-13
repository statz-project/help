---
id: fisherExact
lang: pt_br
title: Teste exato de Fisher
template: method
status: published
---

## O que este teste responde

Responde a mesma pergunta do qui-quadrado em uma tabela 2×2 — se as duas variáveis estão associadas —, mas calculando a probabilidade exata em vez de uma aproximação.

## O que a hipótese nula afirma

Que as duas variáveis são independentes. Fixados os totais das margens, o teste enumera todas as tabelas possíveis e soma a probabilidade daquelas ao menos tão extremas quanto a sua.

## Como ler o p-valor aqui

A leitura é a do qui-quadrado, em negrito abaixo do alfa. Como o p vem de uma contagem exata, ele é confiável mesmo com poucos casos — que é justamente a situação em que o Stat-z o escolhe.

## Quando desconfiar

O Stat-z usa Fisher quando a tabela é 2×2 e alguma contagem esperada fica abaixo de 5. Ele resolve a aproximação, não a escassez: com poucos casos o intervalo de confiança da razão de chances costuma ser largo demais para sustentar uma conclusão prática, ainda que o p seja pequeno.

## Exemplo com a planilha de prática

Eventos adversos são raros e um grupo não tem nenhum, então algumas contagens esperadas são pequenas demais para o qui-quadrado e o Stat-z usa o teste exato de Fisher. Aqui o p-valor fica acima do alfa, por isso não está em negrito: com tão poucos eventos, a diferença observada entre os grupos (houve mais eventos adversos no grupo intervenção) pode ser devida ao acaso. Isso não prova que os grupos são iguais, só que uma amostra tão pequena não permite dizer.
