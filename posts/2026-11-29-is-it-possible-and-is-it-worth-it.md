---
title: "Is It Possible, and Is It Worth It?"
date: "2026-11-29"
description: "Before AI work is funded, or allowed to decide, answer three questions with evidence: can it reach the performance the business needs, is it worth it at that performance, and if not, is there still a return worth taking it on for?"
categories:
  - "Decision-making"
  - "Evaluation"
featured: true
start-order: 1
in-progress: true
draft: false
---

Most AI work gets funded on the strength of two documents. One is an evaluation: the model's accuracy, F1 score, or area under the curve on a held-out test set. The other is a business case: a slide that multiplies the volume of work by the time saved per item, usually assuming the model handles all of it. Both are reasonable. Model metrics are what a data science team controls and can defend, and a business case has to start somewhere.

What the pair leaves out is that a model never decides anything alone. It sits inside a system: the model, a threshold someone chose, the people who review some of its output, and the rules that send some items around it entirely. The value belongs to that system. A model with unremarkable accuracy can be worth a great deal inside the right system, and an accurate one can lose money inside the wrong one.

So before AI work is funded, and before a system is allowed to decide, answer three questions with evidence:

1. **Is it possible?** Can it reach the performance the business needs, with the signal and data that exist?
2. **Is it worth it?** At that performance, does the benefit exceed the cost of its errors, of building and running it, and of the people working alongside it?
3. **If the numbers say no, is it worth it anyway?** Is there a return to the organization that justifies the project on other grounds, and can that return be written down and checked?

**This piece is about using the numbers.** Every check below runs on a handful of inputs: what a correct output is worth, what each kind of error costs, how long people take to confirm, fix, or redo the work, and how often they catch what's wrong. Those rarely sit in a report waiting to be used. Getting them is its own job, covered in a companion piece, [Where the Numbers Come From](2026-11-29-where-the-numbers-come-from.md). Read this piece first, because it says which numbers matter. Then do that one first, because nothing here works without them.

**This piece also treats one decision at a time:** one output, right or wrong. Most systems are more complicated than that, and the companion pieces climb a ladder, each adding one kind of complexity and keeping the same terms:

1. [A Classic Model](2026-11-29-a-classic-model.md): one score per item, two kinds of error, a threshold.
2. [Fields, Documents, and Cases](2026-11-29-fields-documents-and-cases.md): many predictions per item, within one file and across many.
3. [When the Model Acts](2026-11-29-when-the-model-acts.md): an agent taking a sequence of steps that change things.
4. [Many Agents](2026-11-29-many-agents.md): agents handing work to each other and checking each other.

None of the ideas here are new. Expected value, cost-sensitive decisions, the option to abstain, the value of information, and real options all have decades of literature behind them, cited as they come up. What this piece adds is a way to put them together as a short set of checks. Each section ends with its checks, and the last section collects them into a funding gate. The math is in fold-outs for anyone who wants it; the argument doesn't depend on reading them.

One principle governs all of it: **the depth of the checking should match what a wrong outcome costs.** A system that drafts internal notes and a system that moves money do not deserve the same scrutiny. Bank regulators put the same idea at the center of their model risk guidance, which ties the rigor of model oversight to the model's materiality (Board of Governors of the Federal Reserve System and OCC, 2026). The checks below say what to look at. What an error costs says how hard to look.

### A running example

Picture a team of specialists whose time is expensive. Most of what crosses their desks is routine: work that someone with less training, or a well-built system, could handle. Mixed in are a few cases where the specialist is worth every hour. That shape is common, and it comes up throughout. Sometimes the framework shows exactly where a model pays: drafting the routine work so the specialists only check it. Often it shows the fix is allocation: getting the routine work off the specialists' desks with a rule, a form, or a different queue, with no model at all.

## Is it possible?

The usual feasibility question is "can we build a model that's accurate?", with "accurate" left undefined until the results come in. Whatever number comes out then gets judged against intuition. Turn that around: decide what performance would be worth having first, then find out whether the data can get there.

The required performance comes from the economics in the next section, and it is often lower than people expect. A model that runs on its own has to be right often enough that its errors cost less than the work it replaces. A model whose output a person reviews only has to make the review cheaper than starting from scratch. Those two bars can be far apart, so "accurate enough" always needs a second half: accurate enough for which design?

How much to spend finding out is its own decision. Howard (1966) defined the value of information as the difference between the best decision made with it and the best made without it. A feasibility study, a labeling exercise, and a pilot are all information. They are worth paying for when the answer could change the decision and being wrong would be expensive, and not otherwise.

### Checks

1. **Derive the bar from the economics.** Before modeling, write down the break-even performance for each design under consideration: full automation, review of everything, review of some items. Rough numbers are fine. The point is to have a target before there is a result to rationalize.
2. **Measure the current process.** What does it achieve, and at what cost? A model has to beat that, not zero. Include the simplest rule anyone could write; sometimes it delivers most of the gain.
3. **Find the ceiling.** Have two qualified people label the same sample independently and see how often they agree. Labels carry that disagreement, and no evaluation against them can show performance much beyond it.
4. **Draw a learning curve.** Train on growing slices of the data and plot error against the amount of data. Test error falls toward a floor as the data grows (Cortes et al., 1993). Where the curve flattens says whether more data would help or the signal has run out.
5. **Spend on checking what the information is worth.** Estimate what a pilot could change. If the project is cheap, or no plausible result would change the decision, skip the study and decide. If being wrong would be expensive, the pilot is worth paying for.

::: {.callout-note collapse="true"}
## The math: break-even performance and the value of a pilot

Measure everything relative to the value of a correct output, $v = 1$. Let $a$ be the model's accuracy, $k$ the cost of an error that reaches the outcome, $s$ the cost of a person doing an item from scratch, $b$ the per-item cost of building and running the system, $r$ the cost of confirming a correct draft, and $f$ the cost of fixing a wrong one, with $r \le f \le s$.

**Full automation** is worth $a v - (1 - a) k - b$ per item, against $v - s$ by hand. It breaks even at

$$a^* = 1 - \frac{s - b}{v + k}.$$

The more an error costs, the closer $a^*$ gets to 1.

**Review of every item**, assuming review catches every error and never breaks a correct output (both relaxed in the next section), costs $a r + (1 - a) f + b$ per item against $s$ by hand. It breaks even at

$$a^* = 1 - \frac{s - b - r}{f - r}.$$

If fixing a wrong draft costs less than starting from scratch ($f + b \le s$), this is at or below zero: any accuracy pays. That is the precise sense in which the output doesn't have to be right to be worth having.

**The value of a pilot.** Suppose building pays $G$ if it works, with probability $p$, and loses $L$ if it doesn't. Building without more information is worth $\max(0,\ pG - (1 - p)L)$. Knowing the answer in advance lets you build only when it works, worth $pG$. The difference, the expected value of perfect information, simplifies to

$$\text{EVPI} = \min\big(pG,\ (1 - p)L\big).$$

No pilot is worth more than this, and an imperfect pilot is worth less.
:::

## Is it worth it?

### The expected value of each item

The common approach picks a threshold by default (a probability of one half) or to maximize F1, and reports accuracy. That works for comparing models. It also treats every error as costing the same, and in a business they rarely do. Approving something that should have been stopped and stopping something that should have gone through have different prices.

The standard fix is expected value. Provost and Fawcett (2013) frame each use of a model as a set of outcomes, each with a probability and a cost or benefit, and evaluate the model by the probability-weighted sum; profit curves show that sum across thresholds. Elkan (2001) showed that the best threshold follows from the costs: the right cutoff moves with the ratio of what each kind of error costs. Commercial tools build the same thing in. DataRobot's profit curve, for example, attaches a payoff to each cell of the confusion matrix and picks the threshold that maximizes profit.

What these usually leave out is the people. In most systems a person sits somewhere in the loop, and their time and their accuracy belong in the same sum.

### Every outcome, priced

Put the system and the people together and each item ends in one of a handful of ways. Each has a value and a cost.

| The system's output | What the reviewer did | Value delivered | Cost incurred |
|---|---|---|---|
| Right, sent straight through | Nothing | A correct output | Running cost |
| Wrong, sent straight through | Nothing | None | The error |
| Right, reviewed | Confirmed it | A correct output | Time to confirm |
| Right, reviewed | Edited it, nothing material | A correct output | Time to confirm and edit |
| Right, reviewed | Overturned it | None | Time to review, plus the error now introduced |
| Wrong, reviewed | Fixed it | A correct output | Time to fix |
| Wrong, reviewed | Missed it | None | Time to review, plus the error |
| No model | Did it by hand | A correct output | Time to do it from scratch |

Two rows are easy to forget. A reviewer can overturn a correct output, changing a right answer into a wrong one; the review cost money and created the error. And a reviewer can spend time on an edit that changes nothing that matters, which costs time without changing the value.

"The error" is rarely one number. Approving what should have been stopped and stopping what should have gone through cost different amounts; so do a number that's too high and one that's too low. Price each kind separately. Every later piece in the series fills in this same table at its own level: per score, per field, per step, per handoff.

### Where the numbers come from

None of the cells in that table arrive with a number attached. The full treatment is in [Where the Numbers Come From](2026-11-29-where-the-numbers-come-from.md); the short version is three moves. Start every input as a range, not a point: a low, a likely, and a high value, from whoever knows the work best. Find which inputs could flip the decision if they sat at either end of their range. Measure those, and leave the rest as estimates. Hubbard (2014) makes the case that this is where measurement pays, and that the inputs with the most information value are often the ones nobody has measured.

The usual sources are mundane. Time to confirm, fix, or redo comes from timed sessions or system timestamps, multiplied by what an hour of that capacity costs, which is the logic of time-driven costing (Kaplan and Anderson, 2004). The cost of an error comes from tracing a sample of past errors to what each one cost downstream. Costs too rare to observe come from structured expert judgment, captured as a distribution rather than a single guess (O'Hagan et al., 2006).

#### Checks

1. **Price every row of the table.** For each outcome and each kind of error, record a low, likely, and high value, and where the number came from: measured, estimated, or elicited.
2. **Find the inputs that matter.** Move each one across its range while holding the others at their likely values. Measure the ones that change the decision; leave the rest as estimates.

### How hard to look

The next three parts describe how to measure the people around a system: how often they catch errors, what counts as a correction, and how routing changes them. Each measurement costs time and attention. Whether it is worth doing depends on what an uncaught error costs.

If a wrong output is cheap, say a clumsy sentence in an internal summary that someone will reread anyway, a careful estimate of how often reviewers catch errors changes nothing, and the right amount of measurement is close to none. If a wrong output moves money, reaches a customer, or creates an obligation, the same estimate can decide whether the system should run at all. This is the value-of-information logic from the first section, applied to the measurement itself.

### The person checking the work

The machine's output doesn't have to be right to be worth having. Starting from nothing, a specialist has to find the information, read it, and produce the answer. Starting from a draft, they check it, and when it's wrong they can often fix it without redoing it, because a wrong answer frequently points close to the right one. If checking takes a fraction of the effort of starting from scratch, a model can pay for itself at an accuracy far below anything that should run on its own.

That changes the question. "Is the model accurate enough?" becomes "Is the model plus the review cheaper than the review alone?" One weak prediction sits inside a system making many others that are right, or that cut the effort on the ones that aren't.

**Start simple: assume review catches every error and breaks nothing.** Each reviewed item is then worth its full value, less the cost of reviewing it, and the model earns its keep through the gap between reviewing and starting from scratch. This sets the best case. If the numbers don't work when every error gets caught, they won't work with real reviewers, and the analysis can stop there.

**In practice, reviewers catch errors some of the time, and occasionally make new ones.** A reviewer catches a wrong output with some probability, and that probability is uncertain and can move. Bansal and colleagues (2021) tested people working with an AI about as accurate as they were, on controlled language tasks. The teams did better than either the people or the AI alone, which supports everything above. But when the AI explained its answers, people became more likely to accept its recommendation whether it was right or not. The draft that makes review cheap is also a draft that is easy to agree with. Reviewers also overturn correct outputs now and then, and that rate belongs in the sum too.

So treat the catch rate and the overturn rate as quantities to estimate, with their uncertainty, rather than constants.

#### Checks

1. **State a prior.** Before any data, write down the expected catch rate and how confident that expectation is, for example "about nine in ten, held loosely." That is a Bayesian prior. It is the cheapest starting point and often a reasonable one, as long as it is written where it can be checked later.
2. **Measure before launch.** Before the system goes in, give reviewers outputs to check, some correct and some wrong on purpose, and record how often they catch the wrong ones and how often they change the right ones.
3. **Measure again after launch, and update.** Keep mixing a small number of known-wrong items into live work, and double-review a sample of confirmed and edited items. The observed rates can stand on their own as frequencies with confidence intervals (the frequentist route), or they can update the prior (the Bayesian route). Either way, compare them with the pre-launch numbers. A catch rate that falls as people come to trust the system is the effect Bansal and colleagues describe, showing up in production.

### What counts as a correction

Measuring the reviewer, and the model, usually starts with counting edits: an output the reviewer changed is counted as a miss. That count misleads in both directions.

Some edits don't change anything that matters. The model writes "Street" and the reviewer changes it to "St." The reviewer lowercases a name. The model says "dark blue" and the reviewer prefers "navy blue." Each is recorded as a miss even though the output was right in substance. Treating "the output was right" as the thing being measured, these are false negatives: correct outputs counted as wrong. Too many of them, and a useful model looks worse than it is. An overturn is worse still: the log records the model as wrong when the person introduced the error.

Whether an edit matters depends on the use, and the business decides it. Lowercasing is cosmetic in a mailing label and material in a code that a case-sensitive system has to match. "Dark blue" and "navy blue" are the same answer for most purposes and different products at a paint counter.

The opposite error is the one from the previous part: an output left unchanged is not necessarily right. A reviewer who stops looking makes no edits, and the count of misses goes down while the error rate goes up.

#### Checks

1. **Define a material change, field by field, with the business owner.** For each field or decision, write down what kind of difference changes the outcome. Most of the work is in the exceptions, like the case-sensitive code or the paint color.
2. **Normalize the differences that never matter.** Where case, abbreviations, spacing, or punctuation are known not to matter for a field, compare outputs after normalizing them, so those edits never count as misses.
3. **Label a sample of edits.** Have someone other than the original reviewer mark a sample of edits as material or not, and as fixes or overturns. Those shares convert a raw edit rate into an error rate.
4. **Keep the cost of non-material edits in the review cost.** A reviewer who spends time changing "Street" to "St." spent that time. It doesn't belong in the error cost, but it does belong in the cost of review, and if it's large it is a reason to fix the output format.

::: {.callout-note collapse="true"}
## The math: imperfect review and what edits measure

Using the notation from the first fold-out, add $c$, the share of wrong outputs the reviewer catches, and $o$, the share of correct outputs the reviewer overturns. A caught error is fixed at cost $f$; a missed error or an overturn costs the review time and the error. With every item reviewed, each item is worth

$$a\big[(1 - o)(v - r) - o\,(k + r)\big] + (1 - a)\big[c\,(v - f) - (1 - c)(k + r)\big] - b$$

with the model, and $v - s$ without it. Perfect review is the case $c = 1$, $o = 0$.

**The catch rate as a distribution.** A prior of "about nine in ten, held as loosely as twenty observations" is $c \sim \text{Beta}(18, 2)$, with mean $0.9$. If reviewers then catch $x$ of $n$ seeded errors, the updated belief is $\text{Beta}(18 + x,\ 2 + n - x)$. Catching 30 of 40 moves the mean to $48/60 = 0.8$. The frequentist estimate from the same data is $30/40 = 0.75$, with an approximate 95% interval of $0.62$ to $0.88$. The overturn rate works the same way. Carry the distributions, not only their means, into the expected value.

**What the edit rate tells you.** Let $e$ be the share of outputs the reviewer edits and $m$ the share of those edits that are material. Material edits are the caught errors plus the overturns, $m e = c(1 - a) + o\,a$, so

$$1 - a = \frac{m\,e - o}{c - o}.$$

With no overturns this is $m e / c$. Reading $e$ directly as the error rate assumes $m = 1$, $c = 1$, and $o = 0$. Non-material edits ($m < 1$) and overturns make the model look worse than it is; missed errors ($c < 1$) make it look better. They can partly cancel, which is a good reason to measure each instead of trusting the raw count.
:::

### Who gets reviewed

Reviewing everything is the simplest design and often the right first one. Review costs time, though, and capacity is limited, so most systems eventually route: some items go straight through, and others go to a person. There are three standard reasons to send an item to a person.

- **Low confidence.** Chow (1970) worked out the optimal rule for a system that can decline to decide: act only when confidence is high enough, and trade the error rate against the share of items set aside. Madras, Pitassi, and Zemel (2018) extended the idea to learning to defer, where the model is trained knowing a person will handle what it passes on, so it can defer where that person is strong.
- **High stakes.** Some items carry a large price of being wrong even when the model is confident. They go to a person because of the stakes, not the confidence.
- **Kick-out conditions.** Some items have a field, value, classification, or decision the system isn't set up to handle. These are the same deviations a person would make from the standard process without AI. Insurance operations have worked this way for a long time: rules-based underwriting sends routine applications straight through, and exception-based underwriting takes over when the system detects something different about a particular application (PropertyCasualty360, 2008).

#### Selective review changes the reviewer

Those reasons fall into two kinds. Kick-outs and high-stakes rules are business decisions: an item goes to a person because of what it is, whether or not the model would have handled it well. Confidence and performance routing are measurement decisions: once a system has run long enough to show where it does well and where it does poorly, items in the weak areas go to people so they can correct them.

As performance routing tightens, the job changes. People who used to produce or review every item now see a small set, concentrated where errors are likely. A catch rate measured when they reviewed everything doesn't carry over, and it can move in either direction.

It can rise. In visual search experiments, people miss rare targets far more often than common ones. Wolfe, Horowitz, and Kenner (2005) found observers missed 11% of common targets, 25% of rare ones, and 52% of very rare ones. A queue where errors are common may be easier to stay sharp in than one where they almost never appear. It can also fall. The routed items are harder by construction, and the items that skip review get no second look at all, so their errors depend entirely on the model. Parasuraman and Manzey (2010), reviewing the research on complacency and bias in the use of automation, found that complacency appears in both novices and experts and isn't overcome by simple practice.

#### Checks

1. **Separate business routing from performance routing.** Record which rule sent each item to a person. The two have different owners and change for different reasons.
2. **Measure the catch and overturn rates in each queue.** Seed known errors into each queue separately, and measure again whenever the routing rules change.
3. **Track the error share in each queue.** If the share of wrong outputs in a queue changes, expect the catch rate to change with it.
4. **Audit what goes straight through.** Sample items that skipped review. Their error rate is the model's, with nothing in between.

### Setting the thresholds

Put the pieces together and choosing thresholds and review rules is a constrained optimization: maximize expected value per item, subject to how many items people can review and to any limit on risk, such as the share of errors allowed to reach a customer. Each constraint has a price. When review capacity binds, the shadow price of the constraint (the Lagrange multiplier, in the economist's vocabulary) is the expected value of one more unit of review capacity. That's the number to bring to a conversation about adding reviewers or freeing them up.

The figure below is a stylized version of the whole calculation. A model scores each item for confidence. Items above the threshold go straight through; items below go to a person, who confirms or fixes the draft, catches errors at the rate set by the slider, and now and then overturns a correct one. The line shows expected value per item as more of the work goes to people, the dashed line shows the current process done by hand, and the shaded region is beyond review capacity. Everything is measured relative to the value of a correct output, so there are no currency units.

```{=html}
<figure class="qc-fig" id="fig-routing">
  <noscript><p>This figure needs JavaScript. It plots expected value per item against the share of items reviewed by a person, for a model whose output is partly reviewed.</p></noscript>
</figure>
```

A few things to try. Lower the separation and the curve flattens: a model that is often right but can't tell when it's wrong gives routing nothing to work with, and the best plan may be allocation with no model at all. Lower the catch rate, or raise the overturn rate, and review loses value fastest where errors are expensive. Tighten capacity and watch the best feasible point move, and the value of one more point of capacity rise.

#### Checks

1. **State the objective and the constraints.** Write down what is being maximized, the review capacity, and any risk limits, before choosing a threshold.
2. **Choose thresholds by solving, and report the shadow prices.** Say what relaxing each constraint would be worth.
3. **Re-solve when the inputs move.** Catch rates, error shares, volumes, and costs all drift. The best threshold drifts with them.

::: {.callout-note collapse="true"}
## The math: routing as constrained optimization

Let the model's confidence score be normal with mean $\delta$ for correct outputs and mean $0$ for wrong ones, both with unit variance; $\delta$ is the separation. Items scoring at or above $t$ go straight through. With $\Phi$ the standard normal distribution function, the share reviewed is

$$R(t) = a\,\Phi(t - \delta) + (1 - a)\,\Phi(t),$$

and the expected value per item is

$$
\begin{aligned}
\text{EV}(t) = {}& a\big[1 - \Phi(t - \delta)\big]v - (1 - a)\big[1 - \Phi(t)\big]k \\
&+ a\,\Phi(t - \delta)\big[(1 - o)(v - r) - o\,(k + r)\big] \\
&+ (1 - a)\,\Phi(t)\big[c\,(v - f) - (1 - c)(k + r)\big] - b.
\end{aligned}
$$

Choose $t$ to maximize $\text{EV}(t)$ subject to $R(t) \le \kappa$, the review capacity, and, if there is one, a risk limit $\rho$ on the share of items whose error reaches the outcome. When the capacity constraint binds, the multiplier $\lambda = \partial\,\text{EV}^*/\partial\kappa$ is the value of one more unit of capacity. The figure computes it numerically.

Accuracy and separation are different things. Accuracy $a$ is how often the model is right. Separation $\delta$ is how well its confidence tells right from wrong. Full automation depends only on $a$; routing depends on both.
:::

## When the numbers say no

When the expected value comes up short, organizations usually do one of two things. They stop, or someone senior calls the project strategic and it goes ahead anyway. Both are reasonable, and the second is right more often than data scientists tend to admit. The trouble is how it usually gets said. "Strategic" rarely comes with a statement of what the project was supposed to buy, so nobody can check later whether it bought it.

Economists have a name for this kind of return: option value. Myers (1977) pointed out that a large part of a firm's value sits in growth opportunities that behave like call options: the right, but not the obligation, to invest later. A first AI project can create that right. It can prove the organization is able to do this kind of work, build a team that knows how, or earn the standing to take on something bigger. Bowman and Hurry (1993) carried the idea into strategy: small investments are often made more for the choices they open up than for what they pay on their own.

**Start simple: the option against the shortfall.** A project that comes up short on its own numbers is still worth taking on when the option it creates is worth more than the shortfall. That one comparison is enough to turn "strategic" into a claim that can be checked.

**In practice, waiting is an option too.** Options cut both ways. The best-known treatment, Dixit and Pindyck (1994), is mostly about the other side: most investment is at least partly irreversible and can be delayed, so committing now gives up the option to wait for better information. For AI work that option is concrete. Models get cheaper and better, data accumulates, labels get collected, and a product that does the job may appear. A project that builds a capability today competes with the same project done next year, with more to work with. So the project plus its option has to beat stopping, and it also has to beat waiting.

There is often a middle path, and it connects back to the first section. A small, staged first step can buy most of the capability and most of the information while keeping the option to stop. That is the same value-of-information logic that sizes a feasibility check, applied to the organization instead of the model.

The write-down is what keeps this honest. Adner and Levinthal (2004) argue that options reasoning only works when the agenda and the criteria for success are specified rigidly; otherwise "option" becomes a label for anything someone already wanted to do. Writing it down is cheap, and it turns a judgment call into a bet that can be graded.

### Checks

1. **Name the option.** What decision does this project open, and who would make it?
2. **Give it a rough value.** A precise number isn't needed. What's needed is a judgment, in writing, of whether it plausibly covers the shortfall.
3. **Say why now.** What would waiting cost, and what would it gain? If next year's version would be cheaper and better and nothing is lost in the meantime, wait.
4. **State the evidence.** What would show the option was gained? For example: the second project ships in a fraction of the time, a business unit asks for the next one, or the pipeline gets reused.
5. **Set the date.** When will the evidence be reviewed, and what happens if it isn't there?

::: {.callout-note collapse="true"}
## The math: the option and the wait

Let $\text{NPV}_p$ be the project's own expected value net of its costs, from the previous section, and $V_g$ the value of the growth option it creates.

**Simple form.** Proceed when $\text{NPV}_p + V_g > 0$, that is, when $V_g > -\text{NPV}_p$. When the numbers say no, $\text{NPV}_p < 0$, and the question is whether the option is worth more than the shortfall.

**With waiting.** Let $V_w$ be the value of waiting: the best expected result from deciding later, with whatever would be known then, discounted to today. Proceed now when

$$\text{NPV}_p + V_g > \max(0,\ V_w).$$

The simple form is the case $V_w = 0$, where waiting is worth nothing. That is rarely true for AI work, where costs fall and data piles up.
:::

## Before you fund AI work

The checks, collected. Ask for them before AI work is funded, and again before a system is allowed to decide without a person. Scale the depth of each to what a wrong outcome costs.

**Is it possible?**

- The break-even performance for each design, written down before modeling.
- The current process and the simplest rule, measured, as the baseline.
- Expert agreement on a shared sample, as the ceiling.
- A learning curve, showing whether more data would help.
- A pilot sized by what its answer could change.

**Is it worth it?**

- A price for every outcome in the table, including each kind of error, with a range and a source for each.
- The inputs that could flip the decision, identified and measured.
- Catch and overturn rates for reviewers: stated, measured before launch, and measured again after, in each review queue.
- A definition of a material change for each field, agreed with the business owner.
- Routing rules, with business rules and performance rules recorded separately.
- Thresholds chosen by maximizing expected value within capacity and risk limits, with the value of relaxing each limit.
- A sample audit of what goes straight through.

**When the numbers say no**

- The option named, valued roughly, and compared with waiting.
- The evidence that would show it was gained, and the date it will be checked.

Most funding reviews ask whether the model is accurate. The better question is whether the system around it is worth having, and the list above is how to answer it.

## References

- Adner, R., and D. A. Levinthal (2004). "What Is Not a Real Option: Considering Boundaries for the Application of Real Options to Business Strategy." *Academy of Management Review* 29(1): 74–85.
- Bansal, G., T. Wu, J. Zhou, R. Fok, B. Nushi, E. Kamar, M. T. Ribeiro, and D. S. Weld (2021). "Does the Whole Exceed Its Parts? The Effect of AI Explanations on Complementary Team Performance." *Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3411764.3445717](https://doi.org/10.1145/3411764.3445717)
- Board of Governors of the Federal Reserve System and Office of the Comptroller of the Currency (2026). Revised Guidance on Model Risk Management, interagency guidance issued as SR 26-2 and OCC Bulletin 2026-13; supersedes SR 11-7 (2011). [federalreserve.gov](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.pdf)
- Bowman, E. H., and D. Hurry (1993). "Strategy through the Option Lens: An Integrated View of Resource Investments and the Incremental-Choice Process." *Academy of Management Review* 18(4): 760–782.
- Chow, C. K. (1970). "On Optimum Recognition Error and Reject Tradeoff." *IEEE Transactions on Information Theory* 16(1): 41–46.
- Cortes, C., L. D. Jackel, S. A. Solla, V. Vapnik, and J. S. Denker (1993). "Learning Curves: Asymptotic Values and Rate of Convergence." *Advances in Neural Information Processing Systems 6*.
- DataRobot. Profit curve documentation (ROC Curve tab). [docs.datarobot.com](https://docs.datarobot.com)
- Dixit, A. K., and R. S. Pindyck (1994). *Investment under Uncertainty*. Princeton University Press.
- Elkan, C. (2001). "The Foundations of Cost-Sensitive Learning." *Proceedings of the Seventeenth International Joint Conference on Artificial Intelligence*, 973–978.
- Howard, R. A. (1966). "Information Value Theory." *IEEE Transactions on Systems Science and Cybernetics* SSC-2(1): 22–26.
- Hubbard, D. W. (2014). *How to Measure Anything: Finding the Value of "Intangibles" in Business*, 3rd ed. Wiley.
- Kaplan, R. S., and S. R. Anderson (2004). "Time-Driven Activity-Based Costing." *Harvard Business Review*, November: 131–138.
- Madras, D., T. Pitassi, and R. Zemel (2018). "Predict Responsibly: Improving Fairness and Accuracy by Learning to Defer." *Advances in Neural Information Processing Systems 31*.
- Myers, S. C. (1977). "Determinants of Corporate Borrowing." *Journal of Financial Economics* 5(2): 147–175.
- O'Hagan, A., C. E. Buck, A. Daneshkhah, J. R. Eiser, P. H. Garthwaite, D. J. Jenkinson, J. E. Oakley, and T. Rakow (2006). *Uncertain Judgements: Eliciting Experts' Probabilities*. Wiley.
- Parasuraman, R., and D. H. Manzey (2010). "Complacency and Bias in Human Use of Automation: An Attentional Integration." *Human Factors* 52(3): 381–410.
- PropertyCasualty360 (2008). "Standing Guard." August 31, 2008. Quotes John Lucker of Deloitte on rules-based and exception-based underwriting.
- Provost, F., and T. Fawcett (2013). *Data Science for Business*. O'Reilly Media. Chapters 7 and 8.
- Wolfe, J. M., T. S. Horowitz, and N. M. Kenner (2005). "Rare Items Often Missed in Visual Searches." *Nature* 435: 439–440.

```{=html}
<script src="/assets/vendor/observable/d3-7.8.5.min.js"></script>
<script src="/assets/vendor/observable/plot-0.6.11.umd.min.js"></script>
<script src="/assets/js/is-it-possible-and-is-it-worth-it.js"></script>
```
