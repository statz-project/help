---
id: dunn
lang: en_us
title: Dunn
template: method
status: published
---

## What this test answers

It compares every pair of groups after a significant Kruskal-Wallis, answering which pairs differ, again by rank order.

## What the null hypothesis claims

For each pair, that the two groups follow the same distribution — the Kruskal-Wallis hypothesis applied to two groups at a time.

## How to read the p-value here

The footer lists the pairs that differ, each with its corrected p. The correction method is chosen in Post-hoc adjustment (Kruskal), in the Element's options panel: Bonferroni is the most conservative, Holm is uniformly more powerful at the same control, and "none" turns the correction off.

## When to be suspicious

The comparisons only appear after a significant Kruskal-Wallis. Dunn uses ranks computed over **all** the groups, not just the two being compared, so a pair’s result depends on who else is in the analysis.

## Example with the practice spreadsheet

This is the Kruskal-Wallis example: the areas in the columns and the minutes walked in the bold row. Kruskal-Wallis says some area differs; Dunn's comparisons, in the footer, say which pairs, by rank as Kruskal-Wallis does, with p-values corrected for the number of pairs (Bonferroni by default).
