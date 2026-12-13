---
id: confidenceInterval
lang: en_us
title: Confidence interval
template: concept
status: published
---

## What it is

The range of values compatible with your data for the quantity being estimated — a difference, an odds ratio, a correlation. It says what the p-value does not: the **size** of the effect and how precisely it was measured.

## How to read it here

The level follows the element’s alpha: at 0.05 the interval is 95%, at 0.10 it is 90%. The two then speak about the same threshold, instead of a fixed interval sitting next to an adjustable test.

## Common misreading

Reading the interval as "there is a 95% chance the true value is in here". The correct statement is about the procedure: if the study were repeated many times, intervals built this way would contain the true value 95% of the time.

## When to be suspicious

A wide interval is a warning even with a small p: the difference is there, but its size is still uncertain. Reporting the interval beats reporting the p whenever the decision depends on how much the effect is worth in practice.

## Example with the practice spreadsheet

This is the Pearson correlation example. Below r, the CI gives the range of correlations compatible with the data: it stays clear of zero, as the bold p-value says, but it is wide, from a modest link to a strong one. With more people it would narrow. Its level follows the Element's alpha.
