---
id: homoscedasticity
lang: pt_br
title: Homocedasticidade
template: concept
status: published
---

## O que é

A suposição de que os grupos comparados têm dispersões parecidas. Uma palavra difícil para uma ideia simples: os desvios-padrão são da mesma ordem de grandeza.

## Como ler aqui

Também é verificada automaticamente, e o resultado escolhe entre ANOVA e ANOVA de Welch — e, no caso de dois grupos, entre o t comum e o t com correção de Welch, que mantém o mesmo nome na tabela.

## Equívoco comum

Tratá-la como um detalhe técnico. Dispersões muito diferentes costumam ser um achado por si: um tratamento que funciona para uns e não para outros aumenta a variabilidade, mesmo quando a média mal se move.

## Quando desconfiar

Compare os desvios-padrão exibidos antes de concluir pelo p-valor. Se um grupo é muito mais disperso que os outros, descrever a comparação apenas pelas médias esconde a parte mais interessante dos dados.

## Exemplo com a planilha de prática

É o exemplo da ANOVA de Welch. Compare os desvios-padrão na linha Média ± DP: eles crescem da área urbana para a rural, então as dispersões não são da mesma ordem. O Stat-z percebeu isso e usou a ANOVA de Welch, nomeada no rodapé, no lugar da ANOVA comum. A dispersão crescente também é um achado: as distâncias variam muito mais na área rural.
