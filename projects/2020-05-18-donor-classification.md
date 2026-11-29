---
title: "Donor Classification"
date: "2020-05-18"
group: "current"
position: 2
description: "Predicting likely donors from census income data: seven supervised models compared, then tuned for precision."
categories:
  - "Course project"
  - "Python"
aliases:
  - "/project/Donor-Classification/index.html"
draft: false
---

## Summary
In this project, I help CharityML maximize the likelihood of receiving donations through constructing a model that predicts if a person receives income exceeding 50k/yr; a level known to indicate being a good candidate for donations. It was the supervised learning project in Udacity's Introduction to Machine Learning program.

* [Project folder on GitHub](https://github.com/ChristopherDaigle/Udacity/tree/master/IntroductionToMachineLearningProgram/Part2_SupervisedLearning/Project)

## Project Organization
1. Exploratory Data Analysis
2. Data Engineering
3. Metrics
4. Machine Learning Models
5. Summary

## Models
* Naive Bayes
* Logistic Regression
* Random Forest
* AdaBoost
* **Gradient Boost**
* Extreme Gradient Boost
* K-Nearest Neighbors

### Performance
* Accuracy: 87.26%
* F-0.5 Score: 76.05% (high precision model)

## Technologies
`Python` in a Jupyter notebook<br>
Employed libraries:
* [Pandas](https://pandas.pydata.org/docs/#)`==1.0.1`
* [Numpy](https://numpy.org/doc/1.18/)`==1.18.1`
* [Scikit-learn](https://scikit-learn.org/stable/)`==0.22.1`
* [Scipy](https://docs.scipy.org/doc/scipy/reference/index.html)`==1.4.1`
* [Statsmodels](https://www.statsmodels.org/stable/index.html)`==0.11.0`
* [Plotly](https://plotly.com/python/)`==4.6.0`
* [Seaborn](https://seaborn.pydata.org)`==0.10.0`
* [Matplotlib](https://matplotlib.org/3.2.1/contents.html)`==3.1.3`
* [dython](http://shakedzy.xyz/dython/)`==0.5.0.post2`
