---
id: dunn
lang: pt_br
title: Dunn
template: method
status: published
---

## O que este teste responde

Compara todos os pares de grupos depois de um Kruskal-Wallis significativo, respondendo quais pares diferem, também pela ordem dos valores.

## O que a hipótese nula afirma

Para cada par, que os dois grupos se distribuem da mesma forma — a hipótese do Kruskal-Wallis aplicada a dois grupos por vez.

## Como ler o p-valor aqui

Cada linha traz um par e seu p corrigido. O método de correção é escolhido nas opções (`adjust_kruskal`): Bonferroni é o mais conservador, Holm é uniformemente mais potente com o mesmo controle, e "none" desliga a correção.

## Quando desconfiar

A tabela só aparece após um Kruskal-Wallis significativo. Dunn usa os postos calculados sobre **todos** os grupos, e não apenas sobre os dois comparados, então o resultado de um par depende de quem mais está na análise.
