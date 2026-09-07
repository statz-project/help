---
id: medianIqr
lang: pt_br
title: Mediana ± IQR
template: concept
status: published
---

## O que é

O valor que divide o grupo ao meio, acompanhado da amplitude interquartil: a distância entre o quartil inferior e o superior, isto é, a faixa onde estão os 50% centrais dos casos.

## Como ler aqui

É o resumo que acompanha os testes de postos, e o que descreve melhor grupos assimétricos ou com valores extremos. Os quartis usam a convenção do tipo 7, a mesma do R, então os valores conferem com os daquele software.

## Equívoco comum

Esperar que a mediana esteja no meio entre o mínimo e o máximo. Ela divide a **contagem** de casos ao meio, não a escala: em um grupo assimétrico ela fica bem longe do centro da faixa de valores.

## Quando desconfiar

A mediana ignora o tamanho dos valores extremos, o que é uma vantagem para descrever e uma perda quando a magnitude importa. Com poucos casos ela salta de forma abrupta ao acrescentar ou remover um valor.
