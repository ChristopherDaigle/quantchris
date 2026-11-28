---
title: "Who Decides When the Model Decides"
date: "2026-11-28"
description: "Every AI system that makes decisions runs on rules for when its answer stands, when a person reviews it, and when it goes up the chain. Those rules deserve the same attention as the model."
categories:
  - "Evaluation"
  - "Leadership"
draft: true
---

<!-- Lens: leadership. Flagship. Structural draft. Companion piece (practitioner lens): posts/2026-11-28-measuring-an-ai-decision.md -->

Most conversations about AI quality are about the model: how accurate it is, which one is newest, whether it beats last quarter's. The decisions that matter most to a business usually sit one layer up. For every output an AI system produces, someone has decided whether that output stands on its own, goes to a person for review, or gets escalated to someone with more context. Those rules are where an organization's appetite for risk actually lives, and they're often the least examined part of the system.

## The common approach

- Draft point: describe fairly how teams usually set this. One overall accuracy number, a single confidence cutoff, and review added after the first complaint.
- Why it's reasonable: it's simple to explain and fast to launch.

## Where it falls short

- One number hides where the system is strong and where it's weak. A model can be excellent on most fields and unreliable on a few that matter most.
- Rules tuned after complaints are tuned to whatever got noticed, which is rarely the costliest error.
- Draft point: much of what sends work to a person isn't the model's weakness at all. It's a business condition the organization has decided needs human judgment. Treating those two reasons as one muddies both.

## A better structure

- **Trust is earned piece by piece.** Measure performance for each field and each kind of case, and grant autonomy where the evidence supports it.
- **Separate the two reasons for review.** One set of triggers comes from measured model performance. Another comes from business conditions a person must handle. Each has its own owner.
- **Set the rules before launch.** Decide in advance what evidence would expand or shrink autonomy, and who signs off.
- **Watch the rules as closely as the model.** Track how often each trigger fires and what reviewers find when it does.

## A public example of what goes wrong

- Draft point: the Epic Sepsis Model external validation (JAMA Internal Medicine, 2021). Reported performance looked strong; external validation found much weaker discrimination, partly because onset was labeled at the moment clinicians intervened. A decision rule built on that model inherited the flaw.

## The decision

Ask to see the rules for when your AI system's output stands, gets reviewed, or gets escalated, with the evidence behind each one. If they were set after launch, or rest on a single accuracy number, that's the next piece of work.
