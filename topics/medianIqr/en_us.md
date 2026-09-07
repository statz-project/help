---
id: medianIqr
lang: en_us
title: Median ± IQR
template: concept
status: published
---

## What it is

The value that splits the group in half, alongside the interquartile range: the distance between the lower and upper quartile, that is, the band holding the middle 50% of cases.

## How to read it here

It is the summary that accompanies rank tests, and the one that better describes skewed groups or groups with extreme values. The quartiles use the type 7 convention, the same as R, so the values match that software.

## Common misreading

Expecting the median to sit midway between the minimum and the maximum. It splits the **count** of cases in half, not the scale: in a skewed group it lands well away from the centre of the value range.

## When to be suspicious

The median ignores how large the extreme values are, which is an advantage for describing and a loss when magnitude matters. With few cases it jumps abruptly as one value is added or removed.
