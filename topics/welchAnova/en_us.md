---
id: welchAnova
lang: en_us
title: Welch’s ANOVA
template: method
status: published
---

## What this test answers

It answers the same question as ANOVA — whether at least one group differs from the rest — without assuming that all of them are equally spread out.

## What the null hypothesis claims

That every group has the same population mean. The difference from ordinary ANOVA is not in the hypothesis but in how the test weights each group: here the more scattered ones count for less.

## How to read the p-value here

It reads as in ANOVA: bold below the alpha means the groups are not all alike, without saying which. The matching post-hoc is Games-Howell, which likewise does not assume equal variances and can therefore disagree with Tukey on the same data.

## When to be suspicious

Stat-z gets here when the groups pass the normality check but their variances differ — which is often a finding in itself rather than a technicality: groups with very different spreads sometimes tell a more interesting story than a comparison of means. It is worth reading the standard deviations in the table before concluding from the p-value.

## Example with the practice spreadsheet

One column per area, and the distance to a park in the bold row. Look at the standard deviations: they grow from urban to rural, so the variances are unequal and Stat-z runs Welch's ANOVA, which does not assume them equal. The p-value says the areas' means differ; the footer lists which pairs, from the Games-Howell comparisons.
