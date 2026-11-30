---
title: "When the Model Acts"
subtitle: "Is It Possible, and Is It Worth It? Level 3"
date: "2026-11-29"
description: "The framework applied to an AI agent: a sequence of predictions that take actions and change things. How errors build along the way, where approval belongs, and what reliability means when the same task can go differently twice."
categories:
  - "Decision-making"
  - "Evaluation"
in-progress: true
draft: false
---

*Outline. The full piece is in progress.*

The third rung of the ladder from [Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md). An AI agent makes a prediction at every step (what to do, which tool to call, with what arguments, how to read the result) and acts on it. What this level adds is action: the system changes things, and some changes can't be undone.

## The unit: a step, and the end state

Each step is a prediction, but what the business cares about is where the task ends up. Judging the end state, and when the path matters too.

## Errors build along the way

How a small chance of a wrong step at each of many steps becomes a large chance of a wrong outcome, and how retries and self-correction change that.

## Reliability, not just success

The same task can succeed once and fail the next time. Measuring whether an agent gets it right every time, not just some of the time.

## Approval where it can't be undone

Review attached to irreversible actions: the high-stakes routing rule from the framework, placed at the point of action.

## The costs of acting

Compute per step, retries, latency, and the cost of an action that has to be reversed.

## Where the numbers come from at this level

Logged traces, labeled runs, replay in a sandbox, and checks on the end state.

## Checks

The checks this level adds to the funding gate.
