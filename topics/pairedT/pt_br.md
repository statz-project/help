---
id: pairedT
lang: pt_br
title: t pareado
template: method
status: published
---

## O que este teste responde

Compara duas medidas do **mesmo** sujeito — antes e depois, direita e esquerda, dois métodos aplicados aos mesmos sujeitos — e responde se a mudança média difere de zero.

## O que a hipótese nula afirma

Que a diferença média entre as duas medidas é zero na população. Note que a hipótese é sobre a diferença de cada par, não sobre as duas médias separadamente.

## Como ler o p-valor aqui

Em negrito abaixo do alfa, indica que a mudança observada é grande demais para ser acaso. A magnitude está na diferença média e no intervalo de confiança, não no p.

## Quando desconfiar

O que precisa ser aproximadamente normal são as **diferenças**, não as medidas originais — e é isso que o Stat-z verifica antes de escolher este teste; se as diferenças falharem, ele usa Wilcoxon. O pareamento tem de ser real: se as duas colunas vierem de sujeitos distintos, a análise correta é a não pareada.

## Exemplo com a planilha de prática

Aqui não há preditora: as duas respostas são as mesmas pessoas medidas duas vezes, a pressão nas visitas 1 e 2, e o teste trabalha com a mudança de cada pessoa. O p-valor na linha em negrito diz se a mudança média difere de zero; a linha Média ± DP mostra a média de cada visita, e a diferença entre elas é essa mudança. Aqui, os dados mostram uma diminuição significativa da pressão sistólica da visita 1 para a visita 2.

O n indica o número de pares válidos: se uma pessoa foi observada no primeiro momento e não no segundo, ela não entra na análise, pois não há como comparar o seu antes e depois.
