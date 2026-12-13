---
id: cochranQ
lang: pt_br
title: Q de Cochran
template: method
status: published
---

## O que este teste responde

Estende o McNemar para três ou mais medidas categóricas binárias do mesmo sujeito, respondendo se a proporção de "sim" muda entre elas.

## O que a hipótese nula afirma

Que a proporção de respostas positivas é a mesma em todas as medidas, e que as diferenças observadas entre elas são variação amostral.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, indica que as proporções não são todas equivalentes, sem apontar qual momento se destaca. Compare as proporções exibidas para localizar a mudança.

## Quando desconfiar

Só se aplica a variáveis binárias. Como no Friedman, o sujeito com qualquer medida ausente sai da análise inteira, e sujeitos que responderam igual em todas as medidas não contribuem para a estatística.

## Exemplo com a planilha de prática

A mesma pergunta de sim ou não em três visitas, uma coluna cada. Só contam as pessoas que responderam nas três, por isso n é um a menos que a planilha. Um p-valor significativo diz que a proporção de caminhantes muda ao longo das visitas, não entre quais: compare os percentuais das colunas para ver onde.
