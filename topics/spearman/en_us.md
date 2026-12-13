---
id: spearman
lang: en_us
title: Spearman correlation
template: method
status: published
---

## What this test answers

It measures whether two numeric variables rise together, using the rank order of the values rather than the values themselves. It detects any **monotonic** relationship, not just a linear one. The coefficient also runs from −1 to +1: near +1, as one rises the other tends to rise too; near −1, as one rises the other tends to fall; near 0, there is no monotonic relationship.

## What the null hypothesis claims

That there is no monotonic association between the two variables: where a case sits in one variable’s ranking tells you nothing about where it sits in the other’s.

## How to read the p-value here

It reads as Pearson does — p for the evidence, coefficient for the magnitude — but the coefficient describes agreement between orderings, not a line. A value of 0.8 means the rankings are very alike, not that one variable is 0.8 of the other.

## When to be suspicious

Stat-z picks Spearman when at least one of the two variables fails the normality check. Working on ranks makes it resistant to extreme values, but it also discards magnitude: two samples with the same ordering and very different scales give the same coefficient.

## Example with the practice spreadsheet

The minutes walked are skewed, so Stat-z correlates their ranks with Spearman instead of Pearson. Read r as with Pearson: here it is negative, as the pressure at visit 3 falls when the minutes rise. n counts the people with both values, one fewer than the spreadsheet, as one participant missed visit 3.
