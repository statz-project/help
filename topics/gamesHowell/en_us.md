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

It reads as Tukey does: one corrected p per pair. Because each pair uses its own spread, a pair of homogeneous groups can turn significant here where Tukey said otherwise, and a pair including a very scattered group can come out more conservative.

## When to be suspicious

The comparisons only appear after a significant Welch ANOVA. If the variances really were comparable, Stat-z would never reach here — it would have chosen ANOVA and Tukey. Seeing these comparisons is itself a sign that the groups differ in spread.

## Example with the practice spreadsheet

This is the Welch's ANOVA example: the areas in the columns and the distance to a park in the bold row, whose spread grows from urban to rural. With unequal variances, Stat-z compares the pairs with Games-Howell instead of Tukey; the footer lists the pairs that differ, each with its p-value.
