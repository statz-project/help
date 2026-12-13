---
id: kruskalWallis
lang: en_us
title: Kruskal–Wallis
template: method
status: published
---

## What this test answers

It compares three or more groups by rank order, answering whether at least one of them tends to produce higher values than the others. It is the counterpart of ANOVA for when the mean is not the right summary.

## What the null hypothesis claims

That all groups follow the same distribution, so that where a value lands in the overall ranking does not depend on which group it came from.

## How to read the p-value here

Bold below the alpha means the groups are not all alike, without naming which. When that happens Stat-z adds the Dunn table of pairwise comparisons, already corrected for the number of comparisons made.

## When to be suspicious

Stat-z picks this test when at least one group fails the normality check. Working on ranks, it detects shifts between groups well, but it gets confused when groups share a median and differ mainly in spread — read each group's median and IQR before describing the result.

## Example with the practice spreadsheet

One column per area, and the minutes walked in the bold row. The minutes are skewed, so Stat-z compares the areas by rank with Kruskal-Wallis instead of ANOVA. A significant p-value says at least one area sits apart; the footer names the pairs that differ, from Dunn's comparisons.

Median ± IQR describes each area; Mean ± SD comes right below it, for comparison. The mean sits above the median when a few people walked far more than the rest of their group. The n row gives the number of people in each area. All three come from Statistics (by group), in the Element's options.
