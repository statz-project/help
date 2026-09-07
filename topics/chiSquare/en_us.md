---
id: chiSquare
lang: en_us
title: Chi-square
template: method
status: published
---

## What this test answers

It tests whether two categorical variables are associated, by comparing the counts observed in the cross-tab with the counts you would expect if the two were independent.

## What the null hypothesis claims

That the two variables are independent: knowing one category tells you nothing about the distribution of the other. Under that hypothesis each cell would hold the expected count computed from the margin totals.

## How to read the p-value here

Bold below the alpha means the variables are associated — without saying where. Turn on standardized residuals to see which cells depart from expectation, and in which direction.

## When to be suspicious

The test measures association, not cause and not direction. With low expected counts the approximation degrades, which is why Stat-z switches automatically to Fisher’s exact test for 2×2 tables with any expected count below 5. There is no such switch for larger tables: very sparse cells call for merged categories instead.
