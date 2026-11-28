---
title: "Before You Approve the Model Upgrade"
date: "2026-11-28"
description: "When a RAG system disappoints, the first request is usually a bigger model. Three questions to ask before saying yes."
categories:
  - "Generative AI"
  - "Leadership"
draft: true
---

<!-- Lens: leadership. Structural draft. Companion piece (practitioner lens): posts/2026-11-28-quiet-failures-rag-quality.md -->

Sooner or later, someone brings you a request to upgrade the model behind your retrieval-augmented system. The answers have been disappointing, a newer model is out, and the demo with it looks better. It's a reasonable request, and sometimes it's the right call. But it's also the most expensive fix on the table, and in my experience it's often aimed at the wrong stage.

## What you're actually buying

- A RAG system has two stages: find the right passage, then write an answer from it.
- A model upgrade improves the second stage. If the first stage is the problem, the upgrade buys better prose around the same wrong passage.
- Draft point: the ceiling idea in plain terms. If the right passage arrives 70% of the time, no model gets you much past 70%.

## Three questions to ask

1. **How often does the right passage reach the model?** Ask for retrieval measured on a labeled set of real questions, separately from answer quality. If nobody can tell you, that's the first piece of work to fund.
2. **Who checked the grader?** If answer quality comes from an automated judge, ask how its scores compare with ratings from the people who use the system. A judge that scores good and bad answers alike is reporting noise.
3. **What will the system cost per answer, and what would change it?** Index size, latency, and cost per answer belong next to quality. Draft point: the run-cost example from the companion piece, framed as what design choices did, not as a comparison with another team.

## When the upgrade is the right call

- Questions that combine several passages or reason through exceptions, where stronger models earn their cost.
- Retrieval already measured and strong, with the remaining errors traced to generation.
- Draft point: say plainly that this happens, so the piece doesn't read as anti-upgrade.

## Deciding when to stop

- Measurement costs time and money too. Fund it while the result could change a decision.
- Draft point: the value-of-information idea in one paragraph, for a budget owner.

## The decision

Before approving a model upgrade, ask to see retrieval measured on its own. If retrieval is the ceiling, put the money there first.
