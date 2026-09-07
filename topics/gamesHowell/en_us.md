---
id: gamesHowell
lang: en_us
title: Games-Howell
template: method
status: published
---

## What this test answers

It compares every pair of groups after a significant Welch ANOVA, without assuming the groups are equally spread out.

## What the null hypothesis claims

For each pair, that the two groups have the same mean — Tukey’s hypothesis, evaluated with a standard error computed pair by pair.

## How to read the p-value here

It reads as Tukey does: one corrected p per row. Because each pair uses its own spread, a pair of homogeneous groups can turn significant here where Tukey said otherwise, and a pair including a very scattered group can come out more conservative.

## When to be suspicious

The table only appears after a significant Welch ANOVA. If the variances really were comparable, Stat-z would never reach here — it would have chosen ANOVA and Tukey. Seeing this table is itself a sign that the groups differ in spread.
