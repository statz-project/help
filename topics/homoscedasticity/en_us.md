---
id: homoscedasticity
lang: en_us
title: Homoscedasticity
template: concept
status: published
---

## What it is

The assumption that the compared groups have similar spread. A hard word for a simple idea: the standard deviations are of the same order of magnitude.

## How to read it here

It is checked automatically too, and the answer picks between ANOVA and Welch’s ANOVA — and, for two groups, between the ordinary t and the t with Welch’s correction, which keeps the same name in the table.

## Common misreading

Treating it as a technicality. Very different spreads are usually a finding in themselves: a treatment that works for some and not for others increases variability even when the mean barely moves.

## When to be suspicious

Compare the displayed standard deviations before concluding from the p-value. If one group is far more scattered than the rest, describing the comparison by means alone hides the more interesting part of the data.

## Example with the practice spreadsheet

This is the Welch's ANOVA example. Compare the standard deviations in the Mean ± SD row: they grow from urban to rural, so the spreads are not of the same order. Stat-z noticed it and ran Welch's ANOVA, named in the footer, instead of the ordinary ANOVA. The growing spread is a finding too: distances vary far more in rural areas.
