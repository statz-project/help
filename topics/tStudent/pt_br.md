---
id: tStudent
lang: pt_br
title: t de Student
template: method
status: published
---

## O que este teste responde

Compara a média de uma variável numérica entre exatamente dois grupos e responde se a diferença observada é grande demais para ser explicada apenas pelo acaso, na amostragem.

## O que a hipótese nula afirma

Que os dois grupos vêm de populações com a mesma média. O teste nunca prova essa igualdade: ele mede apenas o quanto os seus dados são incompatíveis com ela.

## Como ler o p-valor aqui

É a probabilidade de observar uma diferença ao menos tão grande quanto a sua caso as médias fossem iguais. Abaixo do alfa do elemento (0,05 por padrão) o valor aparece em negrito — isso indica evidência contra a igualdade, e não o tamanho da diferença, que você lê nas médias e desvios da própria tabela. Em termos simples, um p em negrito diz que a diferença entre as médias dos grupos é estatisticamente significativa.

## Quando desconfiar

O Stat-z só chega ao t quando os dois grupos passam no teste de normalidade; se as variâncias diferem, ele já aplica a correção de Welch sem trocar o nome do teste. Desconfie se os grupos não forem independentes — medidas das mesmas pessoas em diferentes momentos pedem a análise pareada — ou se houver poucos valores com extremos marcantes, situação em que a média deixa de representar o grupo.

## Exemplo com a planilha de prática

Cada coluna é um nível da resposta, Grupo, e a linha em negrito é a preditora, a pressão na visita 3. O p-valor fica nessa linha: em negrito, abaixo do alfa, ele diz que as duas médias diferem mais do que o acaso explicaria. O tamanho da diferença se lê na linha Média ± DP, sob cada grupo, e a linha n dá o tamanho de cada grupo, sem o participante que faltou à visita 3.
