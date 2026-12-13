---
id: fisherExact
lang: en_us
title: Fisher’s exact test
template: method
status: published
---

## What this test answers

It answers the same question as chi-square on a 2×2 table — whether the two variables are associated — but by computing the exact probability instead of an approximation.

## What the null hypothesis claims

That the two variables are independent. Holding the margin totals fixed, the test enumerates every possible table and adds up the probability of those at least as extreme as yours.

## How to read the p-value here

It reads as chi-square does, bold below the alpha. Because the p comes from an exact count it is trustworthy even with few cases — which is precisely the situation where Stat-z reaches for it.

## When to be suspicious

Stat-z uses Fisher when the table is 2×2 and some expected count falls below 5. That fixes the approximation, not the scarcity: with few cases the confidence interval around the odds ratio is usually far too wide to support a practical conclusion, however small the p.

## Example with the practice spreadsheet

Adverse events are rare and one group has none, so some expected counts are too small for chi-square and Stat-z runs Fisher's exact test. Here the p-value is above the alpha, so it is not in bold: with so few events, the difference seen between the groups (more adverse events in the intervention group) may be due to chance. That is not evidence that the groups are equal, only that a sample this small cannot tell.
