---
title: "Where the Numbers Come From"
subtitle: "A companion to Is It Possible, and Is It Worth It?"
date: "2026-11-29"
description: "Deciding whether AI work is worth it takes numbers nobody has handy: what a correct output is worth, what each error costs, how long review takes, and how often reviewers catch what's wrong. How to estimate them, which ones to measure, and how to keep track of where each came from."
categories:
  - "Decision-making"
  - "Evaluation"
in-progress: true
draft: false
---

*Outline. The full piece is in progress.*

[Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md) says what to do with the costs and benefits of an AI system: price every outcome, weigh it, set thresholds and review rules, and decide. This piece is about getting those numbers. They are rarely sitting in a report, and the ones that matter most are often the ones nobody has measured.

## Start with ranges

Every input begins as a low, likely, and high value from whoever knows the work best. How to ask for a range so the answer is useful, and why a range is more honest than a point.

## Find the inputs that matter

Move each input across its range and see which ones could flip the decision. Measure those; leave the rest as estimates. Value of information applied to the measurement itself.

## The time and labor costs

What it costs to confirm, fix, or redo an item: timed sessions, system timestamps, and work sampling, multiplied by what an hour of that capacity costs.

## The cost of an error

Tracing a sample of past errors to what each one cost downstream: rework, corrections, complaints, losses. Different kinds of error, priced separately.

## The costs too rare to observe

Structured expert judgment for the costs that almost never happen and matter a great deal when they do, captured as a distribution rather than a single guess.

## The people: catch rates, overturns, and materiality

Seeded errors, double review, running the system silently beside the current process, and labeling a sample of edits as material or not.

## Keep the provenance

Every number labeled as measured, estimated, or elicited, with an owner and a date, and a schedule for measuring again.

## Checks

The checks this piece adds to the funding gate.
