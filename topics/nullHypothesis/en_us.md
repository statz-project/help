---
id: nullHypothesis
lang: en_us
title: Null hypothesis
template: concept
status: published
---

## What it is

The claim that there is no effect: the groups are alike, the variables are unrelated, the change is zero. Every test in this table measures how incompatible your data are with that claim.

## How to read it here

Each test has its own, and each test’s help topic says which. It never appears written in the table — the p-value is always an answer to it, which is why a p on its own means nothing without knowing what was being denied.

## Common misreading

A test never proves the null hypothesis. "Not significant" means the data did not bring enough evidence against it, which is different from showing it to be true — especially with few cases.

## When to be suspicious

Be wary of conclusions phrased as "the groups are the same" on the strength of a high p. What can be claimed is that the difference, if any, was not detectable with this sample.

## Example with the practice spreadsheet

This is the Fisher's exact test example. Its null hypothesis is that an adverse event is as frequent in one group as in the other, and the p-value answers it. Here the p is above the alpha, so it is not in bold: the data did not bring enough evidence against the null hypothesis. That does not show the groups equal: the difference seen (more adverse events in the intervention group) may be due to chance, and the table cannot rule it out either.
