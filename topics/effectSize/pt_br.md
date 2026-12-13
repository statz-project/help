---
id: effectSize
lang: pt_br
title: Tamanho de efeito
template: concept
status: published
---

## O que é

Uma medida de **quanto** as variáveis estão associadas, e não apenas de se estão. Em tabelas 2×2 o Stat-z exibe a razão de chances ou o risco relativo, conforme a opção escolhida, com o intervalo de confiança ao lado. Com variáveis numéricas não há um índice à parte, como o d de Cohen: o tamanho do efeito se lê na diferença entre as médias (ou medianas) dos grupos, na unidade da própria variável, e numa correlação, no próprio r.

## Como ler aqui

O valor 1 é a ausência de efeito: uma razão de 1 significa que a chance (ou o risco) é a mesma nos dois grupos. Um intervalo que **não** contém 1 aponta na mesma direção que um p abaixo do alfa, porque os dois são construídos no mesmo nível.

## Equívoco comum

Confundir razão de chances com risco relativo. Quando o desfecho é frequente, a razão de chances exagera bastante o risco relativo — e é a segunda que costuma corresponder à leitura intuitiva de "quantas vezes mais provável".

## Quando desconfiar

Só faz sentido em tabelas 2×2, e desaparece se a opção de tamanhos de efeito estiver desligada. Com poucos casos o intervalo fica muito largo: uma razão de 4 com intervalo de 0,9 a 18 não sustenta conclusão prática.

## Exemplo com a planilha de prática

É o exemplo do qui-quadrado com Mostrar tamanho de efeito ligado, nas opções do Elemento: duas colunas aparecem ao lado dos grupos. A Odds Ratio compara as chances de responder Sim entre os grupos, contra a linha Não, marcada Ref; acima de 1, caminhar é mais provável no grupo intervenção. O intervalo não contém o 1, como o p-valor em negrito, mas é muito largo: só uma pessoa do controle caminha, então o efeito é claro e o seu tamanho, impreciso.
