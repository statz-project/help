---
id: multipleComparisons
lang: en_us
title: Multiple comparisons
template: concept
status: published
---

## What it is

Every test carries a chance of flagging a difference that is not there. Run several and those chances accumulate: at an alpha of 0.05 with ten independent comparisons, the probability of at least one false positive is over 40%.

## How to read it here

The post-hoc tables arrive corrected: Tukey and Games-Howell correct by construction, and Dunn applies the method chosen in `adjust_kruskal`. The p-values in those rows already account for how many comparisons were made.

## Common misreading

Thinking the correction is wrong because the ANOVA was significant and no pair survived. That is expected behaviour: the omnibus test and the pairs answer different questions, with different power.

## When to be suspicious

The correction covers the pairs within **one** analysis. If you compare many relationships in the same element, or repeat the element on different subsets until something turns significant, no automatic correction covers that.
