---
id: tStudent
lang: en_us
title: Student’s t-test
template: method
status: published
---

## What this test answers

It compares the mean of a numeric variable between exactly two groups, and answers whether the difference you see is too large to be explained by chance alone, in the sampling.

## What the null hypothesis claims

That both groups come from populations with the same mean. The test never proves that equality: it only measures how incompatible your data are with it.

## How to read the p-value here

It is the probability of seeing a difference at least as large as yours if the means were equal. Below the element's alpha (0.05 by default) the value is shown in bold — that signals evidence against equality, not the size of the difference, which you read from the means and standard deviations in the table itself. In plain terms, a bold p says the difference between the group means is statistically significant.

## When to be suspicious

Stat-z only reaches the t-test when both groups pass the normality check; when the variances differ it already applies Welch's correction without changing the name of the test. Be suspicious if the groups are not independent — measurements of the same people at different moments call for the paired analysis — or if there are few values with pronounced outliers, where the mean stops representing the group.

## Example with the practice spreadsheet

Each column is a level of the response, Group, and the bold row is the predictor, the pressure at visit 3. The p-value sits on that bold row: in bold, below the alpha, it says the two means differ by more than chance would explain. How far apart they are, you read in the Mean ± SD row, under each group, and the n row gives each group's size, without the participant who missed visit 3.
