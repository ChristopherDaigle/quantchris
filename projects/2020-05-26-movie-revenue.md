---
title: Do You Have to Make a Good Movie to Make Money?
date: 2020-05-26
description: Pulling movie data from the TMDB API to ask whether ratings and
  revenue move together, and what can actually be predicted.
categories:
  - Machine learning
  - Python
group: current
draft: true
---
# TEST

I wanted a media project and some practice pulling data from a public API, so I asked a simple question: is a movie's rating related to how much money it makes, and can either one be predicted from what's available before release?

## What I did

- Pulled about 134,000 movie records from the TMDB API and cleaned them down to about 28,000 usable films
- Handled missing values with dropping and KNN imputation, then scaled and one-hot encoded features
- Compared regression and classification models: linear, ridge, logistic, AdaBoost, random forest, gradient boosting, and k-nearest neighbors

## What came out

Predicting exact revenue or exact rating went poorly. Predicting whether a film's revenue would land above that year's average worked much better, with test accuracy around 94%, though that number likely reflects some overfitting.

### DOUBLE TEST

## Links

- [Write-up on Medium](https://medium.com/@pcjdaigle/do-you-have-to-make-a-good-movie-to-make-money-228cb0babd47)
- [Code on GitHub](https://github.com/ChristopherDaigle/movie_ds_model): data gathering, cleaning, and the analysis notebook

## Technologies

`Python` `pandas` `scikit-learn`