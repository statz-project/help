---
id: chiSquare
lang: en_us
title: Chi-square
template: method
status: published
---

## What this test answers

It tests whether two qualitative (Q) variables are associated, by comparing the counts observed in the cross-tab with a theoretical distribution, the one expected if the two variables were independent.

## What the null hypothesis claims

That the two variables are independent: the distribution of one does not influence the distribution of the other.

## How to read the p-value here

Bold below the alpha means the variables are associated — without saying where. The standardized residuals, computed automatically, show which cells depart from expectation, and in which direction.

## When to be suspicious

The test measures association, not cause and not direction. With low expected counts the approximation degrades, which is why Stat-z switches automatically to Fisher’s exact test for 2×2 tables with any expected count below 5. There is no such switch for larger tables: very sparse cells call for merged categories instead.

## Example with the practice spreadsheet

The columns are the groups and the rows the two answers to whether the person walks 150 minutes a week at visit 3. Each percentage is of its column, so compare a row across the groups. The marks beside the counts show where the table departs from chance: `†` more than expected, `*` fewer. Here the intervention group has more walkers than chance would lead you to expect, and the control group has fewer.
