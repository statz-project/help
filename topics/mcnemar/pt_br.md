---
id: mcnemar
lang: pt_br
title: McNemar
template: method
status: published
---

## O que este teste responde

Compara duas medidas categóricas do mesmo sujeito — antes e depois, dois avaliadores — e responde se houve mudança em uma direção mais do que na outra.

## O que a hipótese nula afirma

Que as mudanças são simétricas: quem passou de "sim" para "não" é tão frequente quanto quem fez o caminho inverso.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, indica mudança sistemática em um dos sentidos. Só os casos **discordantes** informam o teste: quem respondeu igual nas duas medidas não contribui, por mais numeroso que seja.

## Quando desconfiar

Um p não significativo com muitos casos concordantes costuma refletir poucos discordantes, e não estabilidade demonstrada. Com poucos discordantes o Stat-z calcula a probabilidade exata; com mais, usa a aproximação com correção de continuidade.

## Exemplo com a planilha de prática

As mesmas pessoas respondendo à mesma pergunta em duas visitas: se caminham 150 minutos por semana. Cada coluna é uma visita, e os seus percentuais são dessa visita. McNemar olha só para as pessoas cuja resposta mudou e pergunta se mais mudaram num sentido que no outro: aqui, muito mais pessoas começaram a caminhar do que pararam.

O n indica o número de pessoas que responderam nos dois momentos: se uma pessoa respondeu no primeiro e não no segundo, ela não entra na análise, pois não há como comparar o seu antes e depois.
