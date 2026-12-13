---
id: listExpansion
lang: en_us
title: List variables
template: concept
status: published
---

## What it is

A list variable holds several answers in one cell — "which symptoms did you have?" with three ticked. It cannot be cross-tabulated directly, because one case belongs to several categories at once.

## How to read it here

Stat-z expands the list into one binary variable per item: each item becomes a yes/no question analysed separately, and the table header names both axes so you can tell which item is in play.

## Common misreading

Adding the percentages up and expecting 100%. Each item is independent of the others: someone who ticked three items is counted in three rows, so the totals exceed the number of cases.

## When to be suspicious

Items ticked by very few cases arrive as tiny groups; the minimum-count option exists to leave them out. Every expanded item is one more test, so the multiple-comparison cautions apply here too.

## Example with the practice spreadsheet

Health conditions is a list column: one cell can hold several conditions. Stat-z expands it into one yes/no pair of rows per condition, each named after the column, and compares the groups on each condition with its own test and its own p-value. Someone with two conditions counts in two blocks, so the blocks do not add up to the number of people. Four conditions are four tests: read a bold p with the care multiple comparisons ask.
