---
id: spearman
lang: en_us
title: Spearman correlation
template: method
status: published
---

## What this test answers

It measures whether two numeric variables rise together, using the rank order of the values rather than the values themselves. It detects any **monotonic** relationship, not just a linear one.

## What the null hypothesis claims

That there is no monotonic association between the two variables: where a case sits in one variable’s ranking tells you nothing about where it sits in the other’s.

## How to read the p-value here

It reads as Pearson does — p for the evidence, coefficient for the magnitude — but the coefficient describes agreement between orderings, not a line. A value of 0.8 means the rankings are very alike, not that one variable is 0.8 of the other.

## When to be suspicious

Stat-z picks Spearman when at least one of the two variables fails the normality check. Working on ranks makes it resistant to extreme values, but it also discards magnitude: two samples with the same ordering and very different scales give the same coefficient.
