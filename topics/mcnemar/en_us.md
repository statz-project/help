---
id: mcnemar
lang: en_us
title: McNemar
template: method
status: published
---

## What this test answers

It compares two categorical measurements of the same subject — before and after, two raters — and answers whether change happened more in one direction than the other.

## What the null hypothesis claims

That the changes are symmetric: as many subjects went from "yes" to "no" as went the other way.

## How to read the p-value here

Bold below the alpha means change is systematic in one direction. Only the **discordant** cases inform the test: subjects who answered the same both times contribute nothing, however many they are.

## When to be suspicious

A non-significant p alongside many concordant cases usually reflects few discordant ones rather than demonstrated stability. With few discordant cases Stat-z computes the exact probability; above that it uses the approximation with a continuity correction.
