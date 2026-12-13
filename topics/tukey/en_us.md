---
id: tukey
lang: en_us
title: Tukey
template: method
status: published
---

## What this test answers

It compares every pair of groups after a significant ANOVA, answering which pairs differ — which is what the ANOVA itself does not say.

## What the null hypothesis claims

For each pair, that the two groups have the same mean. Every pair is its own hypothesis, tested jointly with the rest.

## How to read the p-value here

The footer lists the pairs that differ, each with its p-value, already corrected for how many comparisons were made. It is normal for the ANOVA to be significant and for no pair to survive here: the correction is the price of looking at every pair.

## When to be suspicious

The comparisons only appear when the ANOVA was significant; comparing pairs without that step would inflate false positives. Tukey assumes comparable variances, the same assumption as ANOVA — when it does not hold, Stat-z uses Games-Howell.

## Example with the practice spreadsheet

This is the ANOVA example: income bands in the columns and the pressure at visit 1 in the bold row. The ANOVA p-value says some band differs; Tukey's comparisons, listed in the footer, say which pairs do, each with its own p-value, already adjusted for the number of pairs compared.
