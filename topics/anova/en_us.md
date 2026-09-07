---
id: anova
lang: en_us
title: ANOVA
template: method
status: published
---

## What this test answers

It compares the means of three or more groups at once and answers whether at least one of them differs from the rest. It is an omnibus test: it does not say which groups differ.

## What the null hypothesis claims

That every group has the same population mean, and that the spread among the observed means is only the variation you would expect from within each group.

## How to read the p-value here

Below the element's alpha, a bold p-value says the groups are not all alike — without naming the pair responsible. That is why Stat-z adds the Tukey table when this happens: it compares the pairs, and it is where you read which difference carries the result.

## When to be suspicious

Stat-z only uses ANOVA when every group passes the normality check and their variances are comparable; when the variances differ it switches to Welch's ANOVA automatically. A group that is very small or very spread out pulls the result more than its size suggests, so compare the standard deviations in the table as well.
