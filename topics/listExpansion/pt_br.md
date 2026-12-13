---
id: listExpansion
lang: pt_br
title: Variáveis de lista
template: concept
status: published
---

## O que é

Uma variável de lista guarda várias respostas na mesma célula — "quais sintomas você teve?" com três marcados. Ela não pode ser cruzada diretamente, porque um caso pertence a várias categorias ao mesmo tempo.

## Como ler aqui

O Stat-z expande a lista em uma variável binária por item: cada item vira uma pergunta "sim/não" analisada separadamente, e o cabeçalho da tabela nomeia os dois eixos para que se saiba qual item está em jogo.

## Equívoco comum

Somar as porcentagens esperando 100%. Cada item é independente dos demais: quem marcou três itens é contado em três linhas, então os totais somam mais que o número de casos.

## Quando desconfiar

Itens marcados por pouquíssimos casos entram como grupos minúsculos; a opção de contagem mínima existe para deixá-los de fora. Cada item expandido é um teste a mais, então valem aqui os cuidados de comparações múltiplas.

## Exemplo com a planilha de prática

Condições de saúde é uma coluna de lista: uma célula pode ter várias condições. O Stat-z a expande em um par de linhas sim/não por condição, cada uma com o nome da coluna, e compara os grupos em cada condição com seu próprio teste e seu próprio p-valor. Quem tem duas condições conta em dois blocos, então os blocos não somam o número de pessoas. Quatro condições são quatro testes: leia um p em negrito com o cuidado das comparações múltiplas.
