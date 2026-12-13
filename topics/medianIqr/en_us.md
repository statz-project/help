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

It is the summary that accompanies rank tests, and the one that better describes skewed groups or groups with extreme values. When a quartile falls between two observed values, it is interpolated between them, by its position: the default convention of many statistics programs and spreadsheets.

## Common misreading

Expecting the median to sit midway between the minimum and the maximum. It splits the **count** of cases in half, not the scale: in a skewed group it lands well away from the centre of the value range.

## When to be suspicious

The median ignores how large the extreme values are, which is an advantage for describing and a loss when magnitude matters. With few cases it jumps abruptly as one value is added or removed.

## Example with the practice spreadsheet

The minutes walked are skewed: most people walk little and a few walk a lot, as the maximum, far above the rest, shows. So the table shows Median ± IQR and, right below it, Mean ± SD: the few long walkers pull the mean well above the median, and the SD is as large as the mean itself.

The median and its IQR describe the typical person better, because of the extreme values; choose them in Statistics (univariate), in the Element's options. The Missing values row counts the participant who missed visit 3.
