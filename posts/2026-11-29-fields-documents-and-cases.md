---
title: "Fields, Documents, and Cases"
subtitle: "Is It Possible, and Is It Worth It? Level 2"
date: "2026-11-29"
description: "The framework applied to systems that read documents: every field is a prediction, a document is a bundle of them, and several documents can describe the same thing. How correctness compounds, and where review belongs."
categories:
  - "Decision-making"
  - "Evaluation"
in-progress: true
draft: false
---

*Outline. The full piece is in progress.*

The second rung of the ladder from [Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md). A system that reads documents makes many predictions for each one: a value for every field on an invoice, say, and more when several documents describe the same purchase. What this level adds is that correctness compounds.

## The unit: a field

Every field the system fills in is its own prediction, with its own accuracy, its own kinds of error, and its own price for each.

## Within one document: correctness compounds

A document is fully right only when every field that matters is right. Fifty fields that are each right 99% of the time make a document that is fully right only about 60% of the time, and field errors move together when the document itself is hard to read.

## Kinds of field error

A missing value, a wrong value, a value invented where there was none, and a right value in the wrong format, each priced separately and judged against what counts as material for that field.

## Across many documents: one case

When several documents describe the same thing, such as an invoice, a purchase order, and a delivery receipt: values that conflict, deciding which one wins, and linking records that refer to the same thing. Record linkage has treated this as a decision with costs since Fellegi and Sunter (1969), with a clerical-review band that is the reject option under another name.

## Where review belongs

Reviewing a field, a document, or a case, and what each costs. Which fields deserve the most attention, and why the answer is set by their prices rather than their error rates.

## Where the numbers come from at this level

Field-level samples checked against the source, edit logs kept per field, and audits at the case level.

## Checks

The checks this level adds to the funding gate.
