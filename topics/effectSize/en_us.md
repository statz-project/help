---
id: effectSize
lang: en_us
title: Effect size
template: concept
status: published
---

## What it is

A measure of **how much** the variables are associated, not merely whether they are. On 2×2 tables Stat-z shows the odds ratio or the risk ratio, whichever the option selects, with its confidence interval beside it. With numeric variables there is no separate index, such as Cohen's d: the size of the effect is read in the difference between the groups' means (or medians), in the variable's own unit, and in a correlation, in r itself.

## How to read it here

The value 1 is no effect: a ratio of 1 means the odds (or the risk) are the same in both groups. An interval that does **not** contain 1 points the same way as a p below the alpha, because both are built at the same level.

## Common misreading

Confusing the odds ratio with the risk ratio. When the outcome is common the odds ratio overstates the risk ratio substantially — and it is the latter that matches the intuitive reading of "how many times more likely".

## When to be suspicious

It only makes sense on 2×2 tables, and it disappears when the effect-size option is off. With few cases the interval turns very wide: a ratio of 4 spanning 0.9 to 18 supports no practical conclusion.

## Example with the practice spreadsheet

This is the chi-square example with Show effect size on, in the Element's options: two columns appear beside the groups. The odds ratio compares the groups' odds of answering Yes, against the No row marked Ref; above 1, walking is more likely in the intervention group. Its interval does not contain 1, as the bold p-value says, but it is very wide: only one person in the control group walks, so the effect is clear and its size imprecise.
