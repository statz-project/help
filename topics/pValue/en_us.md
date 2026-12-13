---
id: pValue
lang: en_us
title: p-value
template: concept
status: published
---

## What it is

The probability of getting a result at least as extreme as yours **if the null hypothesis were true**. It measures how incompatible your data are with that hypothesis; it is not the probability that the hypothesis is false.

## How to read it here

Every p-value in the table carries a superscript pointing at the legend entry for the test that produced it — an element with several relationships uses several tests, because each relationship has its own test and its own hypothesis. Values below the element's alpha are shown in bold; the alpha is yours to set in the options, with 0.05 as the most widely used default.

## Common misreading

A small p-value does not mean a large effect, and a large one does not prove there is no difference. With plenty of data, trivial differences turn significant; with little data, important ones go unnoticed. The size of the effect lives in the means, medians and confidence intervals in the table, not in the p.

## When to be suspicious

Be suspicious when the p sits near the alpha: 0.049 and 0.051 are practically the same evidence and only one of them is bold. Be suspicious too when the element compares many relationships — the more comparisons, the greater the chance that one looks significant by luck.

## Example with the practice spreadsheet

This is the Student's t-test example. The p-value sits on the variable's bold row, with a superscript the footer resolves: the test that produced it. It is in bold because it is below the Element's alpha. It says the difference is unlikely to be chance, not how large it is: that you read in the Mean ± SD row, under each group.
