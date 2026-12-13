---
id: wilcoxonSigned
lang: en_us
title: Wilcoxon signed-rank
template: method
status: published
---

## What this test answers

It compares two measurements of the same subject by ranking the differences by size and seeing whether the larger ones tend to fall on one side. It is the alternative to the paired t-test when the differences fail the normality check.

## What the null hypothesis claims

That the differences are distributed symmetrically around zero: increases and decreases happen equally often and by equal amounts.

## How to read the p-value here

Bold below the alpha, as in the paired t. With few pairs the p is computed exactly rather than by approximation — which matters precisely where this test is most used.

## When to be suspicious

Stat-z picks Wilcoxon when the differences fail the normality check. Pairs whose difference is exactly zero contribute nothing, so the effective n can be smaller than the number of rows. The reported statistic is W+, the sum of the ranks of the positive differences; some programs report the smaller of the two sums (of the positive or of the negative ones), so the number may not match.

## Example with the practice spreadsheet

The same people at visits 2 and 3, but here the changes are far from normal, so Stat-z automatically picks the Wilcoxon signed-rank test instead of the paired t-test. The p-value says whether the changes lean to one side: here, the data show a significant drop in systolic pressure from visit 2 to visit 3.

The rows below describe each visit by Median ± IQR, the summary that goes with a rank test, and by Mean ± SD, for comparison.

The n is the number of valid pairs: the participant who missed visit 3 has no pair and is left out of the analysis, as there is no before and after to compare.
