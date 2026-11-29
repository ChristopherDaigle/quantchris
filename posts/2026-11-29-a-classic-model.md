---
title: "A Classic Model"
subtitle: "Is It Possible, and Is It Worth It? Level 1"
date: "2026-11-29"
description: "The framework applied to a traditional predictive model: one score per item, two kinds of error with different prices, a threshold set from the costs, and ranking when capacity is fixed."
categories:
  - "Decision-making"
  - "Evaluation"
in-progress: true
draft: false
---

*Outline. The full piece is in progress.*

The first rung of the ladder from [Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md): a model that scores each item once. Most of what's here is standard. What it adds to the framework is two kinds of error with different prices, and what that does to every decision downstream of the score.

## The unit: one score per item

A classifier's probability or a regression's estimate, and the single decision made from it.

## Two kinds of error, two prices

False positives and false negatives for a classifier; over- and under-prediction for a number, which turns the right estimate into a quantile instead of the mean. The outcome table at this level.

## A threshold from the costs

The cutoff that follows from what each error costs, and the profit curve across thresholds. Why the default of one half, or the threshold that maximizes F1, is usually the wrong one.

## Ranking when capacity is fixed

When people can only work so many items, the question becomes which ones: rank by expected value, not by score.

## Probabilities you can use

Expected value is only as good as the probabilities in it. Checking calibration, and fixing it.

## The costs that keep coming

Labels that arrive late, drift, retraining, and monitoring, as recurring costs in the business case.

## Where the numbers come from at this level

Costs for each cell of the confusion matrix from past outcomes, and a holdout test run like an experiment.

## Checks

The checks this level adds to the funding gate.
