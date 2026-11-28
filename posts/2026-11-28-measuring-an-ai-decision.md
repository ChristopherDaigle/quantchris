---
title: "Measuring an AI Decision, Field by Field"
date: "2026-11-28"
description: "How to build the evidence behind a decision rule: per-field performance, held-out tests, validated graders, and thresholds that mean something."
categories:
  - "Evaluation"
  - "Statistics"
draft: true
---

<!-- Lens: practitioner. Structural draft. Companion piece (leadership lens): posts/2026-11-28-who-decides-when-the-model-decides.md -->

A decision rule is only as good as the measurement behind it. If a system is allowed to act on its own whenever a score clears a threshold, the threshold is a claim about performance, and that claim needs evidence that would hold up in front of a skeptical reviewer.

## Start from the decision, not the metric

- Draft point: name the decision first (act, review, escalate), then the cost of each kind of error, then the metric. Accuracy is rarely the right one; precision, recall, or their weighted balance usually is.

## Measure where the decision is made

- Performance per field and per combination of fields, not one average.
- Ground truth defined by the business before labeling starts. Draft point: this is often the slowest step, and it belongs to the business.
- Held-out data that looks like production. Check both correct and incorrect outputs so tuning doesn't overfit to fixing failures.

## Validate the instrument

- If an automated grader scores outputs, compare its scores with human labels before trusting it.
- Draft point: the 2023 LLM-judge check. Score distributions for outputs people rated good and poor overlapped; a two-sample Kolmogorov-Smirnov test is one simple way to show it.

## Watch for leakage

- Draft point: the Epic Sepsis Model example from the practitioner side. A label tied to clinician action leaks the outcome into the training signal, and internal metrics look better than reality.
- Checklist idea: when was each feature known, and could the label have influenced it?

## Thresholds that mean something

- Calibrate scores before using them as cutoffs; a 0.8 from one model is not a 0.8 from another.
- Draft point: choose thresholds from the error costs, and report the expected volume each threshold sends to review.
- Re-check when inputs drift.

## If you build these systems

- Measure per field, on held-out data that looks like production.
- Validate graders and scores against human judgment before using them in a rule.
- Write down what evidence would change a threshold, and check it on a schedule.
