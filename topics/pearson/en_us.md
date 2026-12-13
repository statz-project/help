---
id: pearson
lang: en_us
title: Pearson correlation
template: method
status: published
---

## What this test answers

It measures the strength and direction of the **linear** association between two numeric variables, summarised in a coefficient r between −1 and 1. The closer r is to +1, the stronger the direct relationship (as one rises, so does the other); the closer to −1, the stronger the inverse one (as one rises, the other falls); near 0, there is no linear relationship.

## What the null hypothesis claims

That there is no linear association between the two variables in the population — that the true r is zero and the value you see came from sampling variation.

## How to read the p-value here

The p tells you whether there is evidence of association; the r tells you how much it matters. Read both: with many pairs an r of 0.1 can be significant and irrelevant. The confidence interval beside it is built at the level matching your alpha.

## When to be suspicious

r only sees what is linear: a strong U-shaped relationship can produce an r near zero. A few extreme points can move the coefficient on their own, and Stat-z only uses Pearson when both variables pass the normality check — otherwise it computes Spearman automatically.

## Example with the practice spreadsheet

The bold row pairs the predictor, age, with the response, the pressure at visit 1. Below it, n is the number of people with both values, r the correlation (positive: the pressure rises with age) and the CI the range of plausible values for r. The p-value says r is unlikely to be zero; how strong the link is, you read from r.
