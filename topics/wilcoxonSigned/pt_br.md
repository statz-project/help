---
id: wilcoxonSigned
lang: pt_br
title: Wilcoxon (postos com sinais)
template: method
status: published
---

## O que este teste responde

Compara duas medidas do mesmo sujeito ordenando as diferenças pelo tamanho e observando se as maiores tendem a ir para um dos lados. É a alternativa ao t pareado quando as diferenças não passam no teste de normalidade.

## O que a hipótese nula afirma

Que as diferenças se distribuem simetricamente em torno de zero: aumentos e reduções ocorrem com a mesma frequência e a mesma magnitude.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, como no t pareado. Com poucos pares o p é calculado de forma exata, e não por aproximação — o que importa justamente onde este teste é mais usado.

## Quando desconfiar

O Stat-z escolhe Wilcoxon quando as diferenças falham no teste de normalidade. Pares cuja diferença é exatamente zero não contribuem, então o n efetivo pode ser menor que o número de linhas. A estatística relatada é W+, a soma dos postos das diferenças positivas; há programas que relatam a menor das duas somas (das positivas ou das negativas), então o número pode não coincidir.

## Exemplo com a planilha de prática

As mesmas pessoas nas visitas 2 e 3, mas aqui as mudanças estão longe da normalidade, então o Stat-z escolhe automaticamente o teste de Wilcoxon pareado no lugar do t pareado. O p-valor diz se as mudanças pendem para um lado: aqui, os dados mostram uma diminuição significativa da pressão sistólica da visita 2 para a visita 3.

As linhas de baixo descrevem cada visita por Mediana ± IQR, o resumo que acompanha um teste de postos, e por Média ± DP, para comparar.

O n indica o número de pares válidos: o participante que faltou à visita 3 não tem par e fica de fora da análise, pois não há como comparar o seu antes e depois.
