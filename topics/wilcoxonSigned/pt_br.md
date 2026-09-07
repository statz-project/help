---
id: wilcoxonSigned
lang: pt_br
title: Wilcoxon (postos com sinais)
template: method
status: published
---

## O que este teste responde

Compara duas medidas do mesmo sujeito ordenando as diferenças pelo tamanho e observando se as maiores tendem a ir para um dos lados.

## O que a hipótese nula afirma

Que as diferenças se distribuem simetricamente em torno de zero: aumentos e reduções ocorrem com a mesma frequência e a mesma magnitude.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, como no t pareado. Com poucos pares o p é calculado de forma exata, e não por aproximação — o que importa justamente onde este teste é mais usado.

## Quando desconfiar

O Stat-z escolhe Wilcoxon quando as diferenças falham no teste de normalidade. Pares cuja diferença é exatamente zero não contribuem, então o n efetivo pode ser menor que o número de linhas. A estatística relatada é W+ (o V do R), convenção que difere de implementações que reportam o menor dos dois.
