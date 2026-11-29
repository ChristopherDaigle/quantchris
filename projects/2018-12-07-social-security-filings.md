---
title: "Predicting Movements in Social Security Filings"
date: "2018-12-07"
group: "current"
position: 3
description: "Econometric and machine learning models of month-to-month changes in Social Security retirement recipients, in R."
categories:
  - "Econometrics"
  - "R"
aliases:
  - "/project/sup-ss-move/index.html"
draft: false
---

## Summary
Through the collection of data related to the US Financial System, I evaluate changes in the number of people receiving social security retirement benefits. Through utilizing different econometric and machine learning methodologies, I am able to successfully predict, with 92% F-1 score, if the number of social security recipients will rise or fall.

* [Full writeup with code](../assets/ml/sup_ss/ss_ml.pdf)
* [R Code](../assets/ml/sup_ss/ss_ml.R)
* [Project folder on GitHub](https://github.com/ChristopherDaigle/MachineLearningAndBigDataWithR/tree/master/Project), with the data assembly notebooks

## Models & Methods
* Logistic Regression
* Hypothesis Testing - Augmented Dickey-Fuller
* Greedy Selection Methods (Exhaustive, Forward, Backward)

### Performance
* F-1 Score: 92%
* Accuracy: 93%

## Technologies
`R`
