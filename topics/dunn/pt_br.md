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

O rodapé lista os pares que diferem, cada um com seu p corrigido. O método de correção é escolhido em Ajuste pós-hoc (Kruskal), no painel de opções do Elemento: Bonferroni é o mais conservador, Holm é uniformemente mais potente com o mesmo controle, e "none" desliga a correção.

## Quando desconfiar

As comparações só aparecem após um Kruskal-Wallis significativo. Dunn usa os postos calculados sobre **todos** os grupos, e não apenas sobre os dois comparados, então o resultado de um par depende de quem mais está na análise.

## Exemplo com a planilha de prática

Este é o exemplo de Kruskal-Wallis: as áreas nas colunas e os minutos de caminhada na linha em negrito. Kruskal-Wallis diz que alguma área difere; as comparações de Dunn, no rodapé, dizem quais pares, por postos como Kruskal-Wallis, com p-valores corrigidos pelo número de pares (Bonferroni por padrão).
