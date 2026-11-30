---
title: "Where the Numbers Come From"
subtitle: "A companion to Is It Possible, and Is It Worth It?"
date: "2026-11-29"
description: "Deciding whether AI work is worth it takes numbers nobody has handy: what a correct output is worth, what each error costs, how long review takes, and how often reviewers catch what's wrong. How to estimate them, which ones to measure, and how to keep track of where each came from."
categories:
  - "Decision-making"
  - "Evaluation"
in-progress: true
draft: false
---

Most business cases for AI fill in the costs with whatever number is closest to hand: an average hourly rate, a vendor's estimate of time saved, a round figure for what an error costs. That is reasonable. The case has to be made before anything can be measured, and nobody funds a measurement study to decide whether to fund a pilot. The trouble is that a single number hides how little is known about it, and the decision ends up resting on whichever guess nobody questioned.

[Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md) says what to do with the numbers: price every outcome, weigh them, set thresholds and review rules, and decide. This piece is about getting them. The approach is the same for every input:

1. **Start with a range,** not a point.
2. **Find the inputs that matter:** the ones that could change the decision across their range.
3. **Measure those,** in order of what the measurement is worth, and leave the rest as estimates.
4. **Keep the provenance:** where each number came from, who owns it, and when it will be checked again.

The framework's governing principle applies here too. How hard to look depends on what a wrong outcome costs. A system whose errors are cheap needs a page of written estimates. A system whose errors move money or reach customers needs the measurements below.

A [workbook](/assets/files/worthit-workbook.xlsx) carries every step in dollars and minutes: inputs with a low, likely, and high value, source, owner, and date; the outcome table and the best share to check; which inputs could change the answer; and the reviewer calculations. A [Python package](https://github.com/ChristopherDaigle/worthit) implements the same formulas for anyone who would rather work in code, with tests that reproduce the workbook's numbers.

## What you need

Every input comes from the framework's outcome table. Most have a usual source.

| Input | Where it usually comes from |
|---|---|
| Value of a correct output | What the work is for: the cost of the current process doing it, plus any downstream gain from doing it faster or better |
| Time to do an item by hand, confirm a draft, or fix one | Timed work and system timestamps |
| Cost of an hour of that work | Loaded labor cost over the hours available for the work |
| Cost of each kind of error | Past errors traced to what they cost; expert judgment for the rare ones |
| Running cost | Bills: compute, licenses, hosting, monitoring, support, retraining |
| Accuracy and separation | A held-out test, then running silently beside the current process |
| Catch and overturn rates | Seeded errors and double review |
| Share of edits that matter | A labeled sample of edits |
| Review capacity | Reviewer hours available for review, not headcount times paid hours |

Measuring everything relative to the value of a correct output, which the framework does, helps here. Only ratios matter for the decision, so a team that can't agree on what a correct output is worth in currency can still agree that an error costs about three of them.

## Start with a range

The simple version is to ask the person closest to the work for three numbers: the lowest the value could plausibly be, the highest, and the most likely. A range says how much is known. A point says nothing about it.

In practice, people's ranges are too narrow. Alpert and Raiffa (1982) asked students for ranges they were nearly certain would contain the true value, and the true values fell outside them far more often than that confidence allowed. Overconfidence of this kind is common and hard to train away, so the way a range is asked for matters. A few habits help:

- **Ask for the extremes first.** Starting from the most likely value and working outward anchors the range around it, and the ends come out too close.
- **Ask what would have to be true** for the value to fall outside the range. If the answer comes easily, widen it.
- **Ask more than one person, separately,** and keep each answer. Disagreement between knowledgeable people is information about uncertainty, and averaging it away too early hides it.
- **Define the quantity precisely.** "Time to review" means different things to someone counting active minutes and someone counting the hours an item sat open.

For quantities that matter a great deal, structured elicitation is the standard method: experts trained briefly on calibration, asked for quantiles independently, then brought together to discuss and revise (O'Hagan et al., 2006). Hubbard (2014) describes a lighter version for business settings, including short calibration exercises that measurably improve people's ranges.

### Checks

1. **Put a range on every input,** with a low, likely, and high value.
2. **Ask for the extremes first,** ask more than one person separately, and keep each answer.
3. **Label each number** as measured, estimated, or elicited.

## Find the inputs that matter

Most inputs won't change the decision no matter where in their range they fall. A few will. Measurement effort belongs on those few.

**Start simple: move one input at a time.** Hold every input at its likely value, move one to its low and then its high value, and record how much the decision changes. Repeat for each input and sort by the size of the swing. Inputs whose swing crosses break-even, so that the decision flips from yes to no within their range, are the ones to measure first.

The figure below does this for the model in the framework. The decision is the expected value per item of the best design within review capacity, minus the current process done by hand: positive means the system is worth having. Each bar shows how far that value moves as one input goes from its low to its high value. Bars that cross the break-even line are marked: those inputs can flip the decision on their own. The ranges are editable, so a reader can enter their own.

```{=html}
<figure class="qc-fig" id="fig-sensitivity">
  <noscript><p>This figure needs JavaScript. It shows, for each input, how much the advantage of the system over the current process changes as that input moves from its low to its high value.</p></noscript>
</figure>
```

**In practice, inputs move together.** A one-at-a-time sweep misses interactions: the catch rate matters more when errors are expensive, and capacity matters more when the model separates right from wrong well. When the stakes justify it, draw all the inputs from their ranges at once, many times, and look at the share of draws in which the system beats the current process. The figure reports that share alongside the sweep.

The same draws answer the question that decides what to measure next: how much would it be worth to know this input exactly? That is the expected value of perfect information, applied to one input at a time, and it is the right order for measurement (Hubbard, 2014). An input with a wide range that never changes the decision is worth nothing to measure. An input with a narrow range that sits right on the break-even point may be worth a lot.

### Checks

1. **Sweep each input** across its range with the others held at their likely values.
2. **Flag every input whose swing crosses break-even.** Those are measured first.
3. **When the stakes justify it, simulate all inputs together** and report the chance the system beats the current process.
4. **Measure in order of what the information is worth,** and stop when the next measurement costs more than it could change.

::: {.callout-note collapse="true"}
## The math: sweeps, simulation, and the value of measuring one input

Let $\Delta(\theta)$ be the decision quantity, the advantage per item of the best feasible design over the current process, as a function of the inputs $\theta = (\theta_1, \dots, \theta_n)$. The decision is to proceed when $\Delta > 0$.

**The sweep.** For input $j$, hold the others at their likely values $\theta_{-j}^{m}$ and compute $\Delta(\theta_j^{lo}, \theta_{-j}^{m})$ and $\Delta(\theta_j^{hi}, \theta_{-j}^{m})$. The swing is the distance between them. Input $j$ can flip the decision on its own if the two have opposite signs.

**The simulation.** Give each input a distribution over its range. A triangular distribution with the low, likely, and high values as its minimum, mode, and maximum is the simplest choice. Draw $\theta^{(1)}, \dots, \theta^{(N)}$ and report the share of draws with $\Delta > 0$, and the mean of $\Delta$.

**The value of measuring input $j$.** With current information the decision is worth $\max\big(0,\ \mathbb{E}[\Delta]\big)$. If $\theta_j$ were known exactly, the decision could be made for each value of it, worth $\mathbb{E}_{\theta_j}\big[\max\big(0,\ \mathbb{E}[\Delta \mid \theta_j]\big)\big]$. The difference is the expected value of perfect partial information for input $j$:

$$\text{EVPPI}_j = \mathbb{E}_{\theta_j}\Big[\max\big(0,\ \mathbb{E}[\Delta \mid \theta_j]\big)\Big] - \max\big(0,\ \mathbb{E}[\Delta]\big).$$

Multiply by volume to put it in the same units as the cost of measuring. No measurement of input $j$ is worth more than this, and an imperfect one is worth less.
:::

## Labor: the time to do, confirm, and fix

**Start simple: ask.** The people who do the work can usually say roughly how long an item takes by hand and how long checking a draft would take. Those estimates become the first ranges.

**In practice, measure the times and price the hours.** Time-driven activity-based costing reduces the cost of an activity to two numbers: what a unit of time of the capacity costs, and how much time the activity takes (Kaplan and Anderson, 2004). Both can be measured.

- **The time.** System timestamps are the cheapest source, but elapsed time is not working time: an item can sit open while its reviewer does something else. Timed sessions on a sample, with the reviewer working a mix of correct and wrong drafts, separate the time to confirm from the time to fix. Work sampling, recording what people are doing at random moments, gives the share of time spent on each activity without timing every item.
- **The price of an hour.** The loaded cost of the people doing the work (pay, benefits, and overhead) divided by the hours available for it after meetings, training, and everything else. Dividing by paid hours instead understates the cost.
- **The shape.** Task times are skewed: most items are quick and a few take a long time. Record the median and the spread, not only the average, and look at the long ones. They are often the kick-outs.
- **The learning curve.** Confirm times fall as reviewers get used to a new tool. Measure after a settling period, and measure again later.

### Checks

1. **Time a sample** of by-hand work, confirmed drafts, and fixed drafts separately.
2. **Price the hour** with loaded cost over available hours, not paid hours.
3. **Record the spread,** and look at the slowest items.
4. **Measure again** after reviewers have settled into the tool.

## The cost of an error

**Start simple: estimate each kind.** Ask the people downstream what each kind of error costs when it reaches them: the rework, the correction, the money, the customer's reaction. Price each kind separately.

**In practice, trace a sample.** Take a sample of known past errors from audits, corrections, complaints, and reopened work, follow each one downstream, and record what it cost. Three things tend to show up.

- **The costs are skewed.** Most errors cost little and a few cost a great deal, so the average is driven by the tail. Sample enough errors to see the tail, or sample the expensive kinds separately.
- **The errors you can see are the ones that were caught.** Errors nobody noticed don't appear in correction logs. The way to find them is an audit: have an expert redo a random sample of completed work from scratch and compare. Insurance has done this for a long time as closed-file review.
- **The current process makes errors too.** The comparison is between the system's errors and the current process's errors, not between the system's errors and perfection. Measure both the same way.

### Checks

1. **Trace a sample of past errors** to what each cost, by kind.
2. **Audit a random sample of completed work** to find the errors nobody caught.
3. **Measure the current process's errors** the same way as the system's.

## The costs too rare to observe

Some errors almost never happen and cost a great deal when they do: a regulatory breach, a large payment made in error, a customer lost for good. A sample of past errors won't contain enough of them to price.

**Start simple: one estimate, in writing.** Even a rough figure from the person who would bear the cost is better than leaving the row blank, which prices it at zero.

**In practice, elicit it with structure, and keep it separate.** Define the event precisely, ask several experts independently for the chance it happens and the range of what it would cost, then discuss and revise (O'Hagan et al., 2006). Keep the rare, severe event as its own line in the business case, as a probability and a severity, instead of folding it into the average cost of an error. Folded in, it disappears. Kept separate, it can be challenged, and it may be better handled as a limit on risk, one of the constraints in the framework's optimization, than as a cost.

### Checks

1. **Name the rare, severe errors** and price each as a probability and a severity.
2. **Elicit them from several experts independently,** and keep each answer.
3. **Decide whether each is a cost or a limit.**

## The model: accuracy and separation

**Start simple: a held-out test.** Measure accuracy, and how well the model's confidence separates right outputs from wrong ones, on labeled data the model never saw.

**In practice, run it silently first.** A held-out test set is drawn from the past and rarely looks exactly like next month's work. Running the system beside the current process on live items, without acting on its output, shows how it performs on the work it will see in production. When the system and the people disagree, have a second expert decide who was right. Disagreement is not the same as model error, since people make mistakes too. Measure by segment as well as overall, because routing decisions are made by segment.

### Checks

1. **Test on held-out data,** then **run silently** on live work before acting on the output.
2. **Adjudicate disagreements** with a second expert.
3. **Report accuracy and separation by segment.**

## The people: catch rates, overturns, and what counts

The framework treats the reviewer's catch rate and overturn rate as quantities to estimate. This is how.

**Start with a prior.** Before any data, write down the expected catch rate and overturn rate as ranges, for example "about nine in ten errors caught, held loosely." That is a Bayesian prior, and it is the cheapest place to start.

**Seed errors before launch.** Give reviewers a set of drafts to check, some correct and some wrong on purpose, and count how many wrong ones they catch and how many right ones they change. Software testing has used the same idea for decades: Mills (1972) proposed seeding a program with a known number of faults, so that the share of seeded faults the testers find estimates the share of real faults they find.

**Keep seeding after launch, and double-review a sample.** Mix a small number of known-wrong items into live work. Reviewers should know that quality checks include seeded items, but not which items they are. Seeded errors can be easier or harder to spot than real ones, so also have a second reviewer independently check a random sample of confirmed and edited items, and adjudicate the disagreements. The two estimates check each other. Either can stand alone as a frequency with a confidence interval, or update the prior.

**Measure each queue separately.** When routing sends different items to different queues, the catch rate in each can differ, and it changes when the routing does.

**Decide what counts as a correction.** An edit is not the same as a correction. For each field, agree with the business owner on what kind of difference changes the outcome. Where case, abbreviations, spacing, or punctuation never matter, compare outputs after normalizing them so those edits don't count as misses. Then have someone other than the original reviewer label a sample of edits as material or not, and as fixes or overturns. Those shares turn a raw edit rate into an error rate. Time spent on edits that don't matter stays in the cost of review; if it's large, it is a reason to fix the output format.

### Checks

1. **State the prior** for catch and overturn rates.
2. **Seed errors before launch,** and keep seeding at a low rate after.
3. **Double-review a random sample** of confirmed and edited items.
4. **Measure each review queue separately,** and again when routing changes.
5. **Define a material change for each field,** normalize what never matters, and label a sample of edits.

::: {.callout-note collapse="true"}
## The math: how many seeded errors, and how to read them

**How many.** To estimate a catch rate near $p$ to within $\pm h$ with about 95% confidence takes roughly

$$n \approx \frac{1.96^2\,p\,(1 - p)}{h^2}$$

seeded errors. For a catch rate near 0.9, within $\pm 0.05$, that is about 139. On a queue of 10,000 items a month, seeding 1.4% of them gets there in a month. Halving $h$ quadruples $n$.

**Reading small samples.** With few seeded errors, the usual interval $\hat p \pm 1.96\sqrt{\hat p(1 - \hat p)/n}$ can run past 1. The Wilson interval behaves better near 0 and 1:

$$\frac{\hat p + \frac{z^2}{2n} \pm z\sqrt{\frac{\hat p(1 - \hat p)}{n} + \frac{z^2}{4n^2}}}{1 + \frac{z^2}{n}}, \qquad z = 1.96.$$

**Updating the prior.** A prior of "about nine in ten, held as loosely as twenty observations" is $\text{Beta}(18, 2)$. Catching $x$ of $n$ seeded errors updates it to $\text{Beta}(18 + x,\ 2 + n - x)$. The framework's fold-out works an example.
:::

## Running cost and capacity

These two are usually the easiest to get, and the easiest to get slightly wrong.

- **Running cost** comes from bills: compute, licenses, hosting, monitoring, support, and the people who retrain and maintain the system. Divide by expected volume, and check the volume, since a per-item cost that assumes twice the actual volume is half what it should be.
- **Review capacity** is the hours reviewers have free for review, not headcount times paid hours. The same correction applies as for the price of an hour.

### Checks

1. **Build running cost from bills** at the volume you expect, and check the volume.
2. **Count review capacity in available hours.**

## Keep the provenance

Every number in the business case gets a short record: its range, whether it was measured, estimated, or elicited, how, from what sample, who owns it, the date, and when it will be checked again. The workbook's inputs sheet has a column for each.

When a measured value replaces an estimate, keep the estimate. Comparing the two over time shows how good a team's estimates are, and which people's ranges can be trusted (Hubbard, 2014). It is the same discipline as the write-down in the framework's discretion section: a number with a source and a date can be checked, and a number without one can only be believed.

### Checks

1. **Record the source, method, owner, and date** for every number.
2. **Set a date to check each one again.**
3. **Keep the old estimates** when measurements replace them, and compare.

## The checks, collected

These add to the funding gate in the framework. Scale each to what a wrong outcome costs.

- A low, likely, and high value for every input, labeled measured, estimated, or elicited.
- A sweep of each input, with every input that can flip the decision flagged and measured first.
- For high stakes, a simulation of all inputs together and the chance the system beats the current process.
- Labor times from timed work, priced at loaded cost over available hours.
- Error costs from a traced sample, plus an audit for the errors nobody caught, measured the same way for the current process.
- Rare, severe errors priced as probability and severity, kept separate, and treated as costs or limits.
- Accuracy and separation from silent running, by segment, with disagreements adjudicated.
- Catch and overturn rates from seeded errors and double review, by queue, with a definition of a material change for each field.
- Running cost from bills at a checked volume, and capacity in available hours.
- A provenance record for every number, with a date to check it again.

## References

- Alpert, M., and H. Raiffa (1982). "A Progress Report on the Training of Probability Assessors." In D. Kahneman, P. Slovic, and A. Tversky (eds.), *Judgment under Uncertainty: Heuristics and Biases*, 294–305. Cambridge University Press.
- Hubbard, D. W. (2014). *How to Measure Anything: Finding the Value of "Intangibles" in Business*, 3rd ed. Wiley.
- Kaplan, R. S., and S. R. Anderson (2004). "Time-Driven Activity-Based Costing." *Harvard Business Review*, November: 131–138.
- Mills, H. D. (1972). "On the Statistical Validation of Computer Programs." Technical Report FSC-72-6015, IBM Federal Systems Division.
- O'Hagan, A., C. E. Buck, A. Daneshkhah, J. R. Eiser, P. H. Garthwaite, D. J. Jenkinson, J. E. Oakley, and T. Rakow (2006). *Uncertain Judgements: Eliciting Experts' Probabilities*. Wiley.

```{=html}
<script src="/assets/vendor/observable/d3-7.8.5.min.js"></script>
<script src="/assets/vendor/observable/plot-0.6.11.umd.min.js"></script>
<script src="/assets/js/worth-it-model.js"></script>
<script src="/assets/js/where-the-numbers-come-from.js"></script>
```
