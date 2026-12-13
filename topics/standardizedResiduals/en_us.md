---
id: standardizedResiduals
lang: en_us
title: Residuals
template: concept
status: published
---

## What it is

The distance between what each cell actually observed and what it would hold if the variables were not associated (a distribution by chance), in standardized units. It is what turns a significant chi-square into a sentence about specific cells.

## How to read it here

Cells carrying a symbol are the ones departing from expectation: one symbol means a count above what was predicted, the other below. The cutoff follows the element’s alpha, so tightening or loosening the alpha changes which cells are marked.

## Common misreading

Treating each marked cell as an independent test. Residuals localise the association the chi-square already detected; they are not several tests with significance of their own.

## When to be suspicious

A significant table can have no marked cell at all, when the departure is spread across many cells instead of concentrated. The symbols are a table device and do not appear in chart mode.

## Example with the practice spreadsheet

This is the chi-square example. The marks beside the counts are the standardized residuals: `†` where a cell holds more people than independence would predict, `*` where it holds fewer. Here they mark all four cells: more walkers in the intervention group and fewer in the control, which is where the association lies. The footer explains the symbols.
