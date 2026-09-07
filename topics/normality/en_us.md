---
id: normality
lang: en_us
title: Normality
template: concept
status: published
---

## What it is

The assumption that values are distributed roughly as a bell curve. In this table it is what decides between a test of means and a test of ranks.

## How to read it here

You do not see it: Stat-z checks it on its own, with Lilliefors’ test at 5%, and picks the method from the answer. That is why the same pair of variables can appear with a t-test in one element and Mann-Whitney in another.

## Common misreading

Thinking the whole variable has to be normal. What gets assessed is each compared group — and, in the paired case, the **differences** between the two measurements, not the measurements themselves.

## When to be suspicious

Below three values normality cannot be assessed and Stat-z takes the non-parametric route. A group whose values are all identical is refused too: that is degenerate rather than normal.
