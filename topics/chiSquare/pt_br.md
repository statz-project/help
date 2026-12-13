---
id: chiSquare
lang: pt_br
title: Qui-quadrado
template: method
status: published
---

## O que este teste responde

Testa se duas variáveis qualitativas (Q) estão associadas, comparando as contagens observadas na tabela cruzada com uma distribuição teórica que seria esperada se as duas variáveis fossem independentes.

## O que a hipótese nula afirma

Que as duas variáveis são independentes: a distribuição de uma variável não influencia a distribuição da outra.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, indica associação entre as variáveis — sem dizer onde ela está. Os resíduos padronizados, calculados automaticamente, mostram quais caselas se afastam do esperado e em que direção.

## Quando desconfiar

O teste mede associação, não causa nem direção. Com contagens esperadas baixas a aproximação piora, e por isso o Stat-z troca automaticamente para o teste exato de Fisher em tabelas 2×2 com alguma esperada abaixo de 5. Em tabelas maiores essa troca não existe: caselas muito vazias pedem categorias agrupadas.

## Exemplo com a planilha de prática

As colunas são os grupos e as linhas as duas respostas sobre caminhar 150 minutos por semana na visita 3. Cada percentual é da sua coluna, então compare uma linha entre os grupos. As marcas ao lado das contagens mostram onde a tabela se afasta do acaso: `†` mais que o esperado, `*` menos. Aqui o grupo intervenção tem mais caminhantes do que seria esperado ao acaso, e o grupo controle tem menos.
