---
id: standardizedResiduals
lang: pt_br
title: Resíduos
template: concept
status: published
---

## O que é

A distância entre o que cada casela efetivamente observou e o que ela teria se as variáveis não tivessem associação (uma distribuição ao acaso), em unidades padronizadas. É o que transforma um qui-quadrado significativo em uma frase sobre caselas específicas.

## Como ler aqui

As caselas marcadas com símbolo são as que se afastam do esperado: um símbolo indica contagem acima do previsto, o outro abaixo. O corte segue o alfa do elemento, então apertar ou afrouxar o alfa muda quais caselas ficam marcadas.

## Equívoco comum

Tratar cada casela marcada como um teste independente. Os resíduos localizam a associação já detectada pelo qui-quadrado; não são vários testes com significância própria.

## Quando desconfiar

Uma tabela significativa pode não ter casela alguma marcada, quando o afastamento se distribui por muitas caselas em vez de se concentrar. Os símbolos são um recurso de tabela e não aparecem em modo gráfico.

## Exemplo com a planilha de prática

É o exemplo do qui-quadrado. As marcas ao lado das contagens são os resíduos padronizados: `†` onde a célula tem mais pessoas do que a independência preveria, `*` onde tem menos. Aqui elas marcam as quatro células: mais caminhantes no grupo intervenção e menos no controle, que é onde a associação está. O rodapé explica os símbolos.
