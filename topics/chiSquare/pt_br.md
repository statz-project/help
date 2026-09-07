---
id: chiSquare
lang: pt_br
title: Qui-quadrado
template: method
status: published
---

## O que este teste responde

Testa se duas variáveis categóricas estão associadas, comparando as contagens observadas na tabela cruzada com as que seriam esperadas se as duas fossem independentes.

## O que a hipótese nula afirma

Que as duas variáveis são independentes: saber a categoria de uma não muda a distribuição da outra. Sob essa hipótese, cada casela teria a contagem esperada calculada a partir dos totais das margens.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, indica associação entre as variáveis — sem dizer onde ela está. Ative os resíduos padronizados para ver quais caselas se afastam do esperado e em que direção.

## Quando desconfiar

O teste mede associação, não causa nem direção. Com contagens esperadas baixas a aproximação piora, e por isso o Stat-z troca automaticamente para o teste exato de Fisher em tabelas 2×2 com alguma esperada abaixo de 5. Em tabelas maiores essa troca não existe: caselas muito vazias pedem categorias agrupadas.
