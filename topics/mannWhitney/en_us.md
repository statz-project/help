---
id: mannWhitney
lang: en_us
title: Mann–Whitney
template: method
status: published
---

## What this test answers

It compares two groups by the rank order of their values rather than by their means, answering whether one group tends to produce higher values than the other.

## What the null hypothesis claims

That if you drew one value from each group, either would be equally likely to be the larger one — that is, that the two groups follow the same distribution.

## How to read the p-value here

It reads exactly as in the t-test: the probability of a contrast at least as extreme as yours if the null hypothesis were true, shown in bold below the element's alpha. Because the test uses only the ordering and ignores magnitude, the size of the difference is what the median and IQR in the table tell you.

## When to be suspicious

Stat-z picks Mann-Whitney when at least one group fails the normality check, which is common with small samples. With few values per group the smallest p-value the test can possibly produce is already high: a non-significant result here usually means not enough data rather than no difference.

## Example with the practice spreadsheet

The columns are the groups and the bold row is the minutes walked, a skewed variable: a few people walk far more than the rest, so the values fail the normality check and Stat-z runs Mann-Whitney instead of the t-test. The p-value compares where each group falls in the ranking, not the means.

Below, Median ± IQR describes each group, and Mean ± SD comes right after it, for comparison. The mean sits well above the median, pulled up by those who walk far more than the rest of their group. The n row gives each group's size. All three come from Statistics (by group), in the Element's options.
