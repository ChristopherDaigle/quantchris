---
title: "From Autoregression to Next-Token Prediction"
date: "2026-11-28"
description: "The idea behind a large language model would look familiar to anyone who has fit a time-series model. Here's the bridge, with the math."
categories:
  - "Statistics"
  - "Generative AI"
draft: true
---

<!-- Lens: practitioner. Structural draft. Companion piece (general lens): posts/2026-11-28-if-you-met-ai-as-an-app.md -->

If you've fit an autoregressive model to a time series, you already know the core idea behind a large language model: predict the next value from the values before it. The differences are real, and they're mostly about what counts as a "value," how far back the model can look, and how the prediction is represented. This piece walks across that bridge.

## Autoregression, briefly

An AR($p$) model predicts the next value as a weighted sum of the last $p$ values plus noise:

$$
y_t = c + \sum_{i=1}^{p} \phi_i \, y_{t-i} + \varepsilon_t, \qquad \varepsilon_t \sim \mathcal{N}(0, \sigma^2)
$$

- Draft point: stationarity, what the coefficients mean, and how $p$ is chosen.

## From numbers to tokens

- The series becomes a sequence of tokens, and the prediction becomes a probability distribution over a vocabulary:

$$
P(x_t \mid x_{<t}) = \operatorname{softmax}\!\left(W h_t\right)
$$

- Draft point: why a categorical distribution replaces the Gaussian error term.

## From fixed lags to attention

- AR uses fixed weights on fixed lags. Attention computes weights for every earlier position, and the weights depend on the content.
- Draft point: the simplest correct statement of attention, and what it buys over a fixed lag structure.

## Same estimation idea

- Both are fit by maximum likelihood: minimize the negative log-likelihood of the observed next value.
- Draft point: cross-entropy as the categorical version of the Gaussian log-likelihood.

## Where the analogy stops

- Scale, nonlinearity, learned representations, and training on far more than one series.
- Draft point: say plainly what's new so the analogy isn't oversold.

## If you build these systems

- Read model behavior as you would an estimate: sensitive to its data, least reliable at the edges.
- Draft point: one or two practical consequences of seeing generation as sampling from a fitted distribution.
