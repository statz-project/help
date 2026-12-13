---
id: friedman
lang: en_us
title: Friedman
template: method
status: published
---

## What this test answers

It compares three or more measurements of the same subject — three time points, three methods applied to the same subjects — using the rank order of the values within each subject.

## What the null hypothesis claims

That the measurements follow the same distribution: within any given subject, each of them would be equally likely to be the largest.

## How to read the p-value here

Bold below the alpha means the measurements are not all equivalent, without saying which differ. Because the test ranks values within each subject, the magnitude lives in each occasion’s median.

## When to be suspicious

A subject missing any one measurement drops out of the whole analysis, not just of that measurement — with much missing data the effective n falls fast. It is worth checking how many complete cases remain before reading the result.

## Example with the practice spreadsheet

Three moments of the same people, the pressure at visits 1, 2 and 3: with more than two moments, Stat-z runs Friedman, which ranks each person's values across the visits. A significant p-value says the pressure changes somewhere along the visits, not between which ones.

The rows below describe each visit by Median ± IQR and, for comparison, Mean ± SD. Only people measured at all three count, so the participant who missed visit 3 is left out, as the n row shows.
