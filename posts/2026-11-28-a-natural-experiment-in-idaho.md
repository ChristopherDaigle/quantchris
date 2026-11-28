---
title: "A Natural Experiment in Idaho"
date: "2026-11-28"
description: "A state funding cut, district-level test scores, and what observational data can and can't tell you about cause."
categories:
  - "Causal inference"
  - "Econometrics"
draft: true
---

<!-- Lens: practitioner. Structural draft. Companion piece (leadership lens): posts/2026-11-28-did-the-ai-cause-the-gain.md. Source papers: projects/2016-06-21-idaho-state-funding.md -->

From 2008 to 2013, Idaho cut state funding for K-12 education by about 17%. For a student of econometrics, that's an unusual gift: a large change, imposed from outside the schools, that hit some districts harder than others. I used it for my honors thesis, and came back to the same data two years later with a sharper question. The study has nothing to do with AI. The problem it works through is the one every AI business case faces.

## The question

- Did lower state funding change the share of students passing the state math test?
- Draft point: why this is hard. Districts differ in poverty, local funding, and schedules, and those differences move scores on their own.

## Identification

- What made the funding cut useful: it came from the state, not from district choices.
- Controls: real per-pupil expenditure, free and reduced lunch, poverty, four-day school weeks.
- Lagged funding terms, because spending today plausibly shows up in scores a year or more later.

## What I found

- Lagged state funding had a positive, significant relationship with pass rates.
- Draft point: state the size of the effect carefully, with its limits.

## What the follow-up changed

- Tests rejected pooling all years into one model; the relationship wasn't stable year to year.
- Following one cohort from grade 3 to grade 9 gave very different results from the district model.
- Draft point: the lesson for anyone measuring an intervention. The same specification on a different population can tell a different story, so check whether the population you measured is the one you'll act on.

## What observational data can support

- Draft point: what I'd claim from this today, and what I wouldn't.
- Bridge to the companion piece: the same checks apply to an AI rollout.

## If you measure interventions

- Find the part of the change that came from outside the units you're measuring.
- Test whether one model really fits every period and population before pooling.
- Say what the evidence supports, and leave the rest unclaimed.
