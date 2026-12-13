---
id: cochranQ
lang: en_us
title: Cochran’s Q
template: method
status: published
---

## What this test answers

It extends McNemar to three or more binary categorical measurements of the same subject, answering whether the proportion of "yes" changes across them.

## What the null hypothesis claims

That the proportion of positive responses is the same at every measurement, and that the differences you see between them are sampling variation.

## How to read the p-value here

Bold below the alpha means the proportions are not all equivalent, without pointing at which occasion stands out. Compare the displayed proportions to locate the change.

## When to be suspicious

It applies to binary variables only. As with Friedman, a subject missing any one measurement drops out of the whole analysis, and subjects who answered identically at every measurement contribute nothing to the statistic.

## Example with the practice spreadsheet

The same yes-or-no question at three visits, one column each. Only the people who answered at all three count, which is why n is one fewer than the spreadsheet. A significant p-value says the share of walkers changes across the visits, not between which ones: compare the columns' percentages to see where.
