---
title: "State Funding and Test Scores in Idaho"
date: "2016-06-21"
group: "current"
position: 1
description: "Did Idaho's 2008 to 2013 cut in state K-12 funding show up in math pass rates? A district-level study, and a follow-up on whether one model fits every year."
categories:
  - "Econometrics"
  - "Education policy"
featured: true
start-order: 2
draft: false
---

From 2008 to 2013, Idaho cut state funding for K-12 education by about 17%, one of the largest cuts in the country. I wanted to know whether that cut showed up in student outcomes.

## The thesis (2016)

Using district-level data I assembled for 2007 to 2013, I modeled the share of students passing the Idaho Standards Achievement Test in math against state funding, with controls for real per-pupil expenditure, the share of students on free or reduced lunch, the share in poverty, and districts on four-day school weeks. Lagged state funding had a positive and significant relationship with pass rates.

This was my honors thesis at Boise State, with Dr. Christine Loucks as faculty mentor.

- [Read the thesis (PDF)](../assets/papers/daigle-2016-idaho-state-funding-thesis.pdf)

## The follow-up (2018)

Two years later, in a graduate econometrics course at UConn, I went back to the same data with a narrower question: does funding have the same effect in every year? Tests rejected pooling the years into one model. Following a single cohort from grade 3 in 2007 to grade 9 in 2013 gave results that looked very different from the district model, with few significant variables and several signs reversed.

- [Read the follow-up paper (PDF)](../assets/papers/daigle-2018-idaho-funding-by-year.pdf)

## Methods

- Ordinary least squares on district-level data, with lagged funding terms
- Tests for equal coefficients across years before pooling
- Cohort analysis across grades

## Technologies

`Stata` (2018 follow-up)
