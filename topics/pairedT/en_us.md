---
id: pairedT
lang: en_us
title: Paired t-test
template: method
status: published
---

## What this test answers

It compares two measurements of the **same** subject — before and after, left and right, two methods applied to the same case — and answers whether the average change differs from zero.

## What the null hypothesis claims

That the mean difference between the two measurements is zero in the population. Note that the hypothesis is about each pair’s difference, not about the two means separately.

## How to read the p-value here

Bold below the alpha means the change you see is too large to be chance. The magnitude lives in the mean difference and its confidence interval, not in the p.

## When to be suspicious

What has to be roughly normal are the **differences**, not the original measurements — and that is what Stat-z checks before choosing this test; when the differences fail it uses Wilcoxon instead. The pairing must be real: if the two columns come from different subjects, the unpaired analysis is the correct one.
