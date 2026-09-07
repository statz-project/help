---
id: wilcoxonSigned
lang: en_us
title: Wilcoxon signed-rank
template: method
status: published
---

## What this test answers

It compares two measurements of the same subject by ranking the differences by size and seeing whether the larger ones tend to fall on one side.

## What the null hypothesis claims

That the differences are distributed symmetrically around zero: increases and decreases happen equally often and by equal amounts.

## How to read the p-value here

Bold below the alpha, as in the paired t. With few pairs the p is computed exactly rather than by approximation — which matters precisely where this test is most used.

## When to be suspicious

Stat-z picks Wilcoxon when the differences fail the normality check. Pairs whose difference is exactly zero contribute nothing, so the effective n can be smaller than the number of rows. The reported statistic is W+ (R’s V), a convention that differs from implementations reporting the smaller of the two.
