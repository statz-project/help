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

É o resumo que acompanha os testes de postos, e o que descreve melhor grupos assimétricos ou com valores extremos. Quando um quartil cai entre dois valores observados, ele é interpolado entre os dois, conforme a sua posição: a convenção padrão de muitos programas de estatística e planilhas.

## Equívoco comum

Esperar que a mediana esteja no meio entre o mínimo e o máximo. Ela divide a **contagem** de casos ao meio, não a escala: em um grupo assimétrico ela fica bem longe do centro da faixa de valores.

## Quando desconfiar

A mediana ignora o tamanho dos valores extremos, o que é uma vantagem para descrever e uma perda quando a magnitude importa. Com poucos casos ela salta de forma abrupta ao acrescentar ou remover um valor.

## Exemplo com a planilha de prática

Os minutos de caminhada são assimétricos: a maioria caminha pouco e alguns caminham muito, como mostra o máximo, bem acima do resto. Por isso a tabela traz Mediana ± IQR e, logo abaixo, Média ± DP: os poucos que caminham muito puxam a média bem acima da mediana, e o DP é tão grande quanto a própria média.

A mediana e o IQR descrevem melhor a pessoa típica, devido aos valores extremos; escolha-os em Estatísticas (univariado), nas opções do Elemento. A linha Valores ausentes conta o participante que faltou à visita 3.
