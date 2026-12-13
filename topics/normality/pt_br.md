---
id: normality
lang: pt_br
title: Normalidade
template: concept
status: published
---

## O que é

A suposição de que os valores, num histograma, formam aproximadamente uma curva em sino: a maioria perto da média, e cada vez menos à medida que se afastam dela, igualmente para os dois lados. É ela que decide, nesta tabela, entre um teste de médias e um teste de postos.

## Como ler aqui

Você não a vê: o Stat-z a verifica sozinho, com o teste de Lilliefors a 5%, e escolhe o método a partir do resultado. É por isso que a mesma dupla de variáveis pode aparecer com t em um elemento e Mann-Whitney em outro.

## Equívoco comum

Achar que a variável inteira precisa ser normal. O que é avaliado é cada grupo comparado — e, no caso pareado, as **diferenças** entre as duas medidas, não as medidas em si.

## Quando desconfiar

Abaixo de três valores a normalidade não é avaliável e o Stat-z segue pelo caminho não paramétrico. Um grupo com todos os valores iguais também é recusado: é degenerado, não normal.

## Exemplo com a planilha de prática

É o exemplo de Mann-Whitney. A verificação de normalidade não aparece na tabela, só o seu resultado: os minutos de caminhada não passaram, e por isso o rodapé nomeia Mann-Whitney no lugar do t. As duas linhas de resumo mostram o porquê: em cada grupo a média fica bem acima da mediana, puxada por poucas pessoas que caminham muito mais que as demais do grupo.
