---
title: "Is It Worth It? Technical Notes"
date: "2026-11-30"
description: "The long version of Is It Possible, and Is It Worth It? and Where the Numbers Come From. It covers the math, the assumptions, how to measure each input, and the sources, worked through for one refund team in dollars."
categories:
  - "Decision-making"
  - "Evaluation"
explainer: true
in-progress: false
draft: false
---

These notes are the long version of [Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md) and [Where the Numbers Come From](2026-11-29-where-the-numbers-come-from.md). The short pieces explain the three questions I consider before recommending an AI solution: can it meet the need, is it worth what it will cost to build, run, and check in this case, and if it isn't worth it on its own, is there still a good reason to build it? These notes give the math underneath, the assumptions it rests on, how to measure each input, and the sources, for readers who want to check the reasoning or build on it. Part 1 is about using the numbers; part 2 is about getting them. The fold-outs hold the equations, and each one ends with what it means for the same example.

## The example

The example is illustrative. I can't share numbers from my own work, so I've chosen a business most readers know from the customer side, and I've kept the numbers round so the arithmetic is easy to follow. Nothing below depends on the industry: claims, invoices, and loan applications work the same way.

Picture a subscription company whose support team handles 100,000 requests a year from customers asking for a refund or disputing a charge. A support rep, a person on that team, reads the account, decides, and writes the reply. A model can draft the decision and the reply instead, for a rep to check or for sending straight out.

| Input | Value |
|---|---|
| Value of a correct decision ($v$) | \$10, what one costs to handle by hand today |
| Cost of handling a request by hand ($s$) | \$10: 12 minutes at \$50 an hour |
| Cost of a rep confirming a good draft ($r$) | \$2.50: 3 minutes |
| Cost of a rep fixing a bad draft ($f$) | \$5: 6 minutes |
| Cost of a wrong decision that reaches a customer ($k$) | \$50, averaged over wrong refunds and wrong denials |
| Running cost per request ($b$) | \$0.50 |
| How often the model is right ($a$) | 80% |
| How well its confidence separates right from wrong ($\delta$) | 1.5 |
| Share of bad drafts reviewers catch ($c$) | 90% |
| Share of good drafts reviewers change to wrong ($o$) | 5% |
| Share of requests reps can check ($\kappa$) | 50% |
| Cost and time to build ($B$, $T$) | \$250,000 and six months |

Setting $v = s$ means a correct decision is worth what it costs to make today, so handling everything by hand nets zero and every other design is measured as savings. Throughout, "rep" and "reviewer" mean people; the model is always "the model." The [workbook](/assets/files/payoff-workbook.xlsx) and the Python package [payoff](https://github.com/ChristopherDaigle/payoff) reproduce every number here.

One principle runs through all of it: **the depth of the checking should match what a wrong outcome costs.** Bank regulators put the same idea at the center of their model risk guidance, where the rigor of oversight follows how much a model matters to the business (Board of Governors of the Federal Reserve System and OCC, 2026).

## Part 1. Using the numbers

### Is it possible?

The first question asks whether the solution can meet the need: whether it can make these decisions well enough to pay for itself, using the information the business already has. The usual feasibility question is "can we build a model that's accurate?", with "accurate" left undefined until the results come in. Turn that around: first make sure the problem is one a system can solve, then decide what performance would be worth having, then find out whether the data can get there.

**Scope the problem first.** Some problems have no suitable solution as stated. The information behind the decision may not be in the data, as when reps settle disputes by phone. The rules may change faster than anything could learn them, or experts may not agree on the right answer. No model fixes those, though a policy, a process change, or better records might. Scoping also works in the other direction: a problem with no solution as stated often has one in a narrower form. Deciding every dispute may be out of reach while deciding routine refunds, or drafting the reply for a rep, is not.

**Then set the bar from the economics.** The required performance comes from the outcome prices in the next section, and it is often lower than people expect. A model that runs on its own has to be right often enough that its errors cost less than the work it replaces. A model whose output a person reviews only has to make the review cheaper than starting from scratch. In the refund example, the first bar is 84%: each right decision saves \$9.50 and each wrong one costs \$50.50. With a rep checking every draft, the bar is about 24%, because most mistakes get fixed for \$5. So whenever I ask whether a model is accurate enough, I also ask: accurate enough for what?

Start from the simplest version that could work: a written rule, or an off-the-shelf model given the policy and nothing else. Measure it against the bar on recent work. If it clears the bar, the answer is yes, and there is a fair case for using it as it is. If it falls short, the gap is what a custom build has to close, and the two checks below on agreement and learning curves say whether closing it is realistic.

How much to spend finding out is its own decision. Howard (1966) defined the value of information as the difference between the best decision made with it and the best made without it. A feasibility study, a labeling exercise, and a pilot are all information. They are worth paying for when the answer could change the decision and being wrong would be expensive, and not otherwise.

#### Checks

1. **Scope the problem.** Confirm the decision can be made from information the system will have, under rules stable enough to learn, with an answer experts agree on. If not, narrow the problem or fix the process first.
2. **Derive the bar from the economics.** Before modeling, write down the break-even performance for each design under consideration: full automation, review of everything, review of some items. Rough numbers are fine for this, but it's important to have the target written down before any results come in.
3. **Measure the current process and the simplest version.** What does today's process achieve, and at what cost? That's the baseline a model has to beat, and the baseline is rarely zero. Then run a written rule or an off-the-shelf model against the same work. If it clears the bar, consider using it; if not, the gap is what the build must close.
4. **Find the ceiling.** Have two qualified people label the same sample independently and see how often they agree. Labels carry that disagreement, and no evaluation against them can show performance much beyond it.
5. **Draw a learning curve.** Train on growing slices of the data and plot error against the amount of data. Test error falls toward a floor as the data grows (Cortes et al., 1993). Where the curve flattens says whether more data would help or the signal has run out.
6. **Spend on checking what the information is worth.** Estimate what a pilot could change. If the project is cheap, or no plausible result would change the decision, skip the study and decide. If being wrong would be expensive, the pilot is worth paying for.

::: {.callout-note collapse="true"}
### The math: break-even performance and the value of a pilot

Money is in dollars. Let $v$ be the value of a correct output (\$10 for the refund team, what a request costs to handle by hand), $a$ be the model's accuracy, $k$ the cost of an error that reaches the outcome, $s$ the cost of a person doing an item from scratch, $b$ the per-item cost of building and running the system, $r$ the cost of confirming a correct draft, and $f$ the cost of fixing a wrong one, with $r \le f \le s$.

**Full automation** is worth $a v - (1 - a) k - b$ per item, against $v - s$ by hand. It breaks even at

$$a^* = 1 - \frac{s - b}{v + k}.$$

The more an error costs, the closer $a^*$ gets to 1.

**In practice:** for the refund team, $a^* = 1 - (10 - 0.50)/(10 + 50) \approx 0.84$. Left alone, the model has to be right 84% of the time. At 80% it loses about \$250,000 a year.

**Review of every item**, assuming review catches every error and never breaks a correct output (both relaxed in the next section), costs $a r + (1 - a) f + b$ per item against $s$ by hand. It breaks even at

$$a^* = 1 - \frac{s - b - r}{f - r}.$$

If fixing a wrong draft costs less than starting from scratch ($f + b \le s$), this is at or below zero: any accuracy pays. That is the precise sense in which the output doesn't have to be right to be worth having.

**In practice:** $1 - (10 - 0.50 - 2.50)/(5 - 2.50) = -1.8$. Below zero: with a rep checking every draft, any accuracy pays, because fixing a draft (\$5) costs less than handling the request from scratch (\$10).

**The value of a pilot.** Suppose building pays $G$ if it works, with probability $p$, and loses $L$ if it doesn't. Building without more information is worth $\max(0,\ pG - (1 - p)L)$. Knowing the answer in advance lets you build only when it works, worth $pG$. The difference, the expected value of perfect information, simplifies to

$$\text{EVPI} = \min\big(pG,\ (1 - p)L\big).$$

No pilot is worth more than this, and an imperfect pilot is worth less.

**In practice:** suppose the refund project has a 70% chance of saving \$500,000 a year and a 30% chance of losing \$250,000. Then $\text{EVPI} = \min(0.7 \times 500{,}000,\ 0.3 \times 250{,}000) = 75{,}000$. No pilot is worth more than \$75,000; one that would cost \$100,000 should be skipped in favor of deciding.
:::

### Is it worth it?

The second question asks whether the solution is worth what it will cost to build, run, and check. The tools for answering it are expected value per item, an honest account of the people checking the work, the build and its payback, and the rules for which items go to a person.

#### The expected value of each item

The common approach picks a threshold by default (a probability of one half) or to maximize F1, and reports accuracy. That works for comparing models. It also treats every error as costing the same, and in a business they rarely do. Approving something that should have been stopped and stopping something that should have gone through have different prices.

The standard fix is expected value. Provost and Fawcett (2013) frame each use of a model as a set of outcomes, each with a probability and a cost or benefit, and evaluate the model by the probability-weighted sum. Profit curves show that sum across thresholds. Elkan (2001) showed that the best threshold follows from the costs. Commercial tools build the same thing in; DataRobot's profit curve attaches a payoff to each cell of the confusion matrix and picks the threshold that maximizes profit.

What these usually leave out is the people. In most systems a person sits somewhere in the loop, and their time and their accuracy belong in the same sum.

#### Every outcome, priced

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

The overturned output and the immaterial edit are the rows easiest to leave out. When a reviewer overturns a correct output, the review cost money and created the error, and when a reviewer makes an edit that changes nothing that matters, the time is wasted. "The error" is also rarely one number: approving what should have been stopped and stopping what should have gone through cost different amounts, so price each kind separately. Every later piece in the series fills in this same table at its own level: per score, per field, per step, per handoff.

#### The person checking the work

The machine's output doesn't have to be right to be worth having. Starting from nothing, a specialist has to find the information, read it, and produce the answer. Starting from a draft, they check it, and when it's wrong they can often fix it without redoing it, because a wrong answer frequently points close to the right one. If checking takes a fraction of the effort of starting from scratch, a model can pay for itself at an accuracy far below anything that should run on its own.

So the question I'd ask is whether the model plus the review costs less than the review alone, not only if the model is accurate enough. One weak prediction sits inside a system making many others that are right, or that cut the effort on the ones that aren't.

**Start simple: assume review catches every error and breaks nothing.** Each reviewed item is then worth its full value, less the cost of reviewing it, and the model earns its keep through the gap between reviewing and starting from scratch. This sets the best case. If the numbers don't work when every error gets caught, they won't work with real reviewers, and the analysis can stop there.

**In practice, reviewers catch errors some of the time, and occasionally make new ones.** A reviewer catches a wrong output with some probability, and that probability is uncertain and can move. Bansal and colleagues (2021) tested people working with an AI about as accurate as they were, on controlled language tasks. The teams did better than either the people or the AI alone, which supports everything above. But when the AI explained its answers, people became more likely to accept its recommendation whether it was right or not. The draft that makes review cheap is also a draft that is easy to agree with. Reviewers also overturn correct outputs now and then, and that rate belongs in the sum too.

So treat the catch rate and the overturn rate as quantities to estimate, with their uncertainty. How precisely depends on what an uncaught error costs: if a wrong output is cheap, a written guess is enough; if it moves money or reaches a customer, measure. How to run the measurements is in [Where the Numbers Come From](2026-11-29-where-the-numbers-come-from.md).

##### Checks

1. **State a prior.** Before any data, write down the expected catch and overturn rates as ranges, for example "about nine in ten, held loosely." That is a Bayesian prior, and it is the cheapest place to start.
2. **Measure before launch, and again after.** Seeded errors and double review, before the system goes in and on live work afterward, either standing alone as frequencies or updating the prior.
3. **Compare the two.** A catch rate that falls as people come to trust the system is the effect Bansal and colleagues describe, showing up in production.

#### What counts as a correction

Measuring the reviewer, and the model, usually starts with counting edits: an output the reviewer changed is counted as a miss. That count can be wrong in either direction.

Some edits don't change anything that matters. The model writes "Street" and the reviewer changes it to "St." The reviewer lowercases a name. The model says "dark blue" and the reviewer prefers "navy blue." Each is recorded as a miss even though the output was right in substance. Treating "the output was right" as the thing being measured, these are false negatives: correct outputs counted as wrong. Too many of them, and a useful model looks worse than it is. An overturn is worse still: the log records the model as wrong when the person introduced the error.

Whether an edit matters depends on the use, and the business decides it. Lowercasing is cosmetic in a mailing label and material in a code that a case-sensitive system has to match. "Dark blue" and "navy blue" are the same answer for most purposes and different products at a paint counter.

The opposite error is the one from the previous part: a reviewer who stops looking makes no edits, so the count of misses goes down while the error rate goes up.

##### Checks

1. **Define a material change, field by field, with the business owner.** For each field or decision, write down what kind of difference changes the outcome. Most of the work is in the exceptions, like the case-sensitive code or the paint color.
2. **Label a sample of edits.** Have someone other than the original reviewer mark a sample of edits as material or not, and as fixes or overturns. Those shares convert a raw edit rate into an error rate. Time spent on edits that don't matter stays in the cost of review.

::: {.callout-note collapse="true"}
### The math: imperfect review and what edits measure

Using the notation from the first fold-out, add $c$, the share of wrong outputs the reviewer catches, and $o$, the share of correct outputs the reviewer overturns. A caught error is fixed at cost $f$; a missed error or an overturn costs the review time and the error. With every item reviewed, each item is worth

$$a\big[(1 - o)(v - r) - o\,(k + r)\big] + (1 - a)\big[c\,(v - f) - (1 - c)(k + r)\big] - b$$

with the model, and $v - s$ without it. Perfect review is the case $c = 1$, $o = 0$.

**In practice:** at 80% accuracy, a 90% catch rate, and 5% overturns, checking every refund draft is worth \$2.95 per request more than handling it by hand, or \$295,000 a year.

**The catch rate as a distribution.** A prior of "about nine in ten, held as loosely as twenty observations" is $c \sim \text{Beta}(18, 2)$, with mean $0.9$. If reviewers then catch $x$ of $n$ seeded errors, the updated belief is $\text{Beta}(18 + x,\ 2 + n - x)$. Catching 30 of 40 moves the mean to $48/60 = 0.8$. The frequentist estimate from the same data is $30/40 = 0.75$, with an approximate 95% interval of $0.62$ to $0.88$. The overturn rate works the same way. Carry the distributions, not only their means, into the expected value.

**What the edit rate tells you.** Let $e$ be the share of outputs the reviewer edits and $m$ the share of those edits that are material. Material edits are the caught errors plus the overturns, $m e = c(1 - a) + o\,a$, so

$$1 - a = \frac{m\,e - o}{c - o}.$$

With no overturns this is $m e / c$. Reading $e$ directly as the error rate assumes $m = 1$, $c = 1$, and $o = 0$. Non-material edits ($m < 1$) and overturns make the model look worse than it is; missed errors ($c < 1$) make it look better. They can partly cancel, which is a good reason to measure each instead of trusting the raw count.

**In practice:** suppose reps edit 44% of drafts and half of those edits matter, while reps catch 90% of bad drafts and make 5% of good ones wrong. Then the model is wrong $(0.5 \times 0.44 - 0.05)/(0.90 - 0.05) = 20\%$ of the time, not the 44% the edit log suggests.
:::

#### The build, and when it pays back

Everything above is a running rate: savings per request once the system is live. The build comes first, and it is all cost until the savings catch up. A system can be profitable to run and still not be worth building, if the volume is too small or its useful life too short to earn the build back.

##### Checks

1. **Price the build** in money and months, with a margin for overruns.
2. **Report the payback:** months from launch, and from the day the money is committed, until the savings cover the build.
3. **Set a useful life,** and check the case still holds over it, since models and processes change.

::: {.callout-note collapse="true"}
### The math: payback and net value

Let $B$ be the build cost, $T$ the months to build, and $\Delta$ the yearly savings once running (volume times savings per request). Ignoring ramp-up, the build is paid back $12B/\Delta$ months after launch, or $T + 12B/\Delta$ months after the money is committed. Over $H$ years of use the net value is $H\Delta - B$, or with an annual discount rate $i$,

$$\text{NPV} = -B + \sum_{t=1}^{H} \frac{\Delta}{(1 + i)^{t}}.$$

**In practice:** with $B = 250{,}000$, $T = 6$ months, and $\Delta \approx 454{,}000$, the savings run about \$38,000 a month, so the build pays back about 7 months after launch and about 13 months after commitment. Over three years of use the system nets about \$1.11 million before discounting. If savings ramp up over the first few months instead of arriving in full, the payback moves out by roughly half the ramp.
:::

#### Who gets reviewed

Reviewing everything is the simplest design and often the right first one. Review costs time, though, and capacity is limited, so most systems eventually route: some items go straight through, and others go to a person. There are three standard reasons to send an item to a person.

- **Low confidence.** Chow (1970) worked out the optimal rule for a system that can decline to decide, trading the error rate against the share of items set aside. Madras, Pitassi, and Zemel (2018) extended it to learning to defer, where the model is trained knowing a person will handle what it passes on.
- **High stakes.** Some items carry a large price of being wrong even when the model is confident.
- **Kick-out conditions.** Some items have a field, value, or decision the system isn't set up to handle: the same deviations a person would make from the standard process without AI. Insurance operations have long worked this way, sending routine applications straight through and taking over when the system detects something different about one (PropertyCasualty360, 2008).

##### Selective review changes the reviewer

Those reasons fall into two kinds. Kick-outs and high-stakes rules are business decisions: an item goes to a person because of what it is. Confidence and performance routing are measurement decisions: an item goes to a person because the model is unsure of it, or because measurements on past items show the model is weaker on items like it, which is the idea behind learning to defer (Madras, Pitassi, and Zemel, 2018). As performance routing tightens, people who used to review every item see a small set concentrated where errors are likely, and a catch rate measured under the old setup doesn't carry over. It can move in either direction.

It can rise, because people miss rare targets far more often than common ones, as visual search experiments show. Wolfe, Horowitz, and Kenner (2005) found observers missed 11% of common targets, 25% of rare ones, and 52% of very rare ones. A queue where errors are common may be easier to stay sharp in than one where they almost never appear. It can also fall, because the routed items are harder by construction. The items that skip review get no second look at all, so their errors depend entirely on the model. Parasuraman and Manzey (2010), reviewing the research on complacency and bias in the use of automation, found that complacency appears in both novices and experts and isn't overcome by simple practice.

##### Checks

1. **Separate business routing from performance routing.** Record which rule sent each item to a person. The two have different owners and change for different reasons.
2. **Measure the catch and overturn rates in each queue.** Seed known errors into each queue separately, and measure again whenever the routing rules change.
3. **Track the error share in each queue.** If the share of wrong outputs in a queue changes, expect the catch rate to change with it.
4. **Audit what goes straight through.** Sample items that skipped review. Their error rate is the model's, with nothing in between.

#### Setting the thresholds

Put the pieces together, and choosing thresholds and review rules becomes a constrained optimization. The aim is the highest expected value per item, within how many items people can review and any limit on risk, such as the share of errors allowed to reach a customer. Each constraint has a price. When review capacity binds, the shadow price of the constraint (the Lagrange multiplier, in the economist's vocabulary) is the expected value of one more unit of review capacity. That's the number to bring to a conversation about adding reviewers or freeing them up.

The figure below is a stylized version of the whole calculation. A model scores each item for confidence. Items above the threshold go straight through, and items below go to a person, who confirms or fixes the draft. The person catches errors at the rate set by the slider and now and then overturns a correct draft. The line shows expected value per item as more of the work goes to people, while the dashed line is the current process done by hand and the shaded region is beyond review capacity. The defaults are the refund example, in dollars, and yearly figures assume 100,000 requests.

```{=html}
<figure class="qc-fig" id="fig-routing">
  <noscript><p>This figure needs JavaScript. It plots expected value per item against the share of items reviewed by a person, for a model whose output is partly reviewed.</p></noscript>
</figure>
```

A few things to try. Lower the separation and the curve flattens, because a model that is often right but can't tell when it's wrong gives routing nothing to work with. The best plan may then be a better allocation of people, with no model at all. Lower the catch rate, or raise the overturn rate, and review loses value fastest where errors are expensive. Tighten capacity and watch the best feasible point move, and the value of one more point of capacity rise.

##### Checks

1. **State the objective and the constraints.** Write down what is being maximized, the review capacity, and any risk limits, before choosing a threshold.
2. **Choose thresholds by solving, and report the shadow prices.** Say what relaxing each constraint would be worth.
3. **Re-solve when the inputs move.** Catch rates, error shares, volumes, and costs all drift. The best threshold drifts with them.

::: {.callout-note collapse="true"}
### The math: routing as constrained optimization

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

**In practice:** with the refund defaults, the best cut-off reviews exactly 50% of requests, worth \$4.54 per request over handling them by hand, or \$454,000 a year. Here capacity barely binds: $\lambda \approx 0.17$ dollars per request per unit of capacity, so one more point of capacity adds less than a cent a request, about \$170 a year. Without the limit, the best design would review about 51%, so the team can already check nearly as much as it should.

Accuracy and separation are different things. Accuracy $a$ is how often the model is right. Separation $\delta$ is how well its confidence tells right from wrong. Full automation depends only on $a$; routing depends on both.
:::

### When the numbers say no

The third question applies when the solution isn't worth it on its own. When the expected value comes up short, organizations usually do one of two things. They stop, or the project goes ahead on strategic grounds. Both are reasonable, and the second may be right more often than it gets credit for. I think it's a fair reason, as long as it gets the same care as the numbers. A project called strategic usually promises value that's hard to pin down, so I'd want a statement of what a win would look like, which makes it possible to check later whether it delivered.

Economists call this kind of return *option value*: what an investment is worth for the choices it opens up later, on top of what it earns on its own. Myers (1977) pointed out that a large part of a firm's value sits in growth opportunities that behave like call options: the right, but not the obligation, to invest later. A first AI project can create that right. It can prove the organization is able to do this kind of work, build a team that knows how, or earn the standing to take on something bigger. Bowman and Hurry (1993) carried the idea into strategy: small investments are often made more for the choices they open up than for what they pay on their own.

**Start simple: the option against the shortfall.** A project that comes up short on its own numbers is still worth taking on when the option it creates is worth more than the shortfall. That one comparison is enough to turn "strategic" into a claim that can be checked.

**In practice, waiting is an option too.** Options cut both ways. The best-known treatment, Dixit and Pindyck (1994), is mostly about the other side: most investment is at least partly irreversible and can be delayed, so committing now gives up the option to wait for better information. For AI work that option is concrete. Models get cheaper and better, data accumulates, labels get collected, and a product that does the job may appear. A project that builds a capability today competes with the same project done next year, with more to work with. So the project plus its option has to beat stopping, and it also has to beat waiting.

There is often a middle path, and it connects back to the first section. A small, staged first step can buy most of the capability and most of the information while keeping the option to stop. That is the same value-of-information logic that sizes a feasibility check, applied to the organization instead of the model.

Writing it down makes it easier to check later. Adner and Levinthal (2004) argue that options reasoning only works when the agenda and the criteria for success are specified rigidly; otherwise "option" becomes a label for anything someone already wanted to do. It's also cheap, and it turns a judgment call into a bet that can be graded.

#### Checks

1. **Name the option.** What decision does this project open, and who would make it?
2. **Give it a rough value.** A precise number isn't needed. What's needed is a judgment, in writing, of whether it plausibly covers the shortfall.
3. **Say why now.** What would waiting cost, and what would it gain? If next year's version would be cheaper and better and nothing is lost in the meantime, wait.
4. **State the evidence.** What would show the option was gained? For example: the second system is built in a fraction of the time, or the data prepared for this one makes the next project cheaper.
5. **Set the date.** When will the evidence be reviewed, and what happens if it isn't there?

::: {.callout-note collapse="true"}
### The math: the option and the wait

Let $\text{NPV}_p$ be the project's own expected value net of its costs, from the previous section, and $V_g$ the value of the growth option it creates.

**Simple form.** Proceed when $\text{NPV}_p + V_g > 0$, that is, when $V_g > -\text{NPV}_p$. When the numbers say no, $\text{NPV}_p < 0$, and the question is whether the option is worth more than the shortfall.

**With waiting.** Let $V_w$ be the value of waiting: the best expected result from deciding later, with whatever would be known then, discounted to today. Proceed now when

$$\text{NPV}_p + V_g > \max(0,\ V_w).$$

The simple form is the case $V_w = 0$, where waiting is worth nothing. That is rarely true for AI work, where costs fall and data piles up.

**In practice:** a project that loses \$50,000 on its own numbers, creates an option worth \$80,000, and could instead wait for a result worth \$20,000 clears the bar: $-50{,}000 + 80{,}000 = 30{,}000 > 20{,}000$.
:::

### The checks, collected: using the numbers

Ask for them before AI work is funded, and again before a system is allowed to decide without a person. Scale the depth of each to what a wrong outcome costs.

**Is it possible?**

- The problem scoped: the information, rules, and agreed answers a system would need, or a narrower version that has them.
- The break-even performance for each design, written down before modeling.
- The current process and the simplest version (a rule or an off-the-shelf model), measured against the bar.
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
- The build cost and time, and the payback from launch and from commitment.

**When the numbers say no**

- The option named, valued roughly, and compared with waiting.
- The evidence that would show it was gained, and the date it will be checked.

Most funding reviews ask whether the model is accurate. The better question is whether the system around it is worth having, and the list above is how to answer it.

## Part 2. Getting the numbers

### What you need

Every input comes from the outcome table in part 1. Most have a usual source.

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
| Build cost and time | The team, months, and vendor or compute costs, from whoever will do the work, with a margin for overruns |

Only ratios matter for the decision, so everything can also be measured relative to the value of a correct output. That helps when a team can't agree on what a correct output is worth in dollars but can agree that an error costs about six of them. The notes use dollars because that is what most people bring to the table.

### Start with a range

The simple version is to ask the person closest to the work for three numbers: the lowest the value could plausibly be, the highest, and the most likely. A range gives an idea of how much is known about the value, and a range is more likely to contain the true value than guessing a point alone.

In practice, people's ranges are too narrow. Alpert and Raiffa (1982) asked students for ranges they were nearly certain would contain the true value, and the true values fell outside them far more often than that confidence allowed. Overconfidence of this kind is common and hard to train away, so the way a range is asked for matters. A few habits help:

- **Ask for the extremes first.** Starting from the most likely value and working outward anchors the range around it, and the ends come out too close.
- **Ask what would have to be true** for the value to fall outside the range. If the answer comes easily, widen it.
- **Ask more than one person, separately,** and keep each answer. Disagreement between knowledgeable people is information about uncertainty, and averaging it away too early hides it.
- **Define the quantity precisely.** "Time to review" means different things to someone counting active minutes and someone counting the hours an item sat open.

For quantities that matter a great deal, the standard method is structured elicitation (O'Hagan et al., 2006). Experts get brief training in calibration, give their ranges independently, and then meet to discuss and revise them. Hubbard (2014) describes a lighter version for business settings, including short calibration exercises that measurably improve people's ranges.

#### Checks

1. **Put a range on every input,** with a low, likely, and high value.
2. **Ask for the extremes first,** ask more than one person separately, and keep each answer.
3. **Label each number** as measured, estimated, or elicited.

### Find the inputs that matter

Most inputs won't change the decision no matter where in their range they fall. A few will. Measurement effort belongs on those few.

**Start simple: move one input at a time.** Hold every input at its likely value, move one to its low and then its high value, and record how much the decision changes. Repeat for each input and sort by the size of the swing. Inputs whose swing crosses break-even, so that the decision flips from yes to no within their range, are the ones to measure first.

The figure below does this for the refund example. Each bar is one input. It shows the yearly savings of the best design within review capacity, compared with handling every request by hand, as that input moves from its low to its high value; the label at each end is the input's value there. Left of the dashed line the system loses money. A bar that crosses the line belongs to an input that can flip the decision on its own. The ranges are editable, so a reader can enter their own.

Here only the top bar crosses: at \$20 per wrong decision the system saves about \$626,000 a year, and at \$200 it loses about \$372,000. Every other input changes how much the system saves but leaves it worth doing.

```{=html}
<figure class="qc-fig" id="fig-sensitivity">
  <noscript><p>This figure needs JavaScript. It shows, for each input, how much the advantage of the system over the current process changes as that input moves from its low to its high value.</p></noscript>
</figure>
```

**In practice, inputs move together.** A one-at-a-time sweep misses interactions: the catch rate matters more when errors are expensive, and capacity matters more when the model separates right from wrong well. When the stakes justify it, draw all the inputs from their ranges at once, many times, and look at the share of draws in which the system beats the current process. The figure reports that share alongside the sweep.

The same draws answer the question that decides what to measure next: how much would it be worth to know this input exactly? That is the expected value of perfect information, applied to one input at a time, and it is the right order for measurement (Hubbard, 2014). An input with a wide range that never changes the decision is worth nothing to measure. An input with a narrow range that sits right on the break-even point may be worth a lot.

#### Checks

1. **Sweep each input** across its range with the others held at their likely values.
2. **Flag every input whose swing crosses break-even.** Those are measured first.
3. **When the stakes justify it, simulate all inputs together** and report the chance the system beats the current process.
4. **Measure in order of what the information is worth,** and stop when the next measurement costs more than it could change.

::: {.callout-note collapse="true"}
### The math: sweeps, simulation, and the value of measuring one input

Let $\Delta(\theta)$ be the decision quantity, the advantage per item of the best feasible design over the current process, as a function of the inputs $\theta = (\theta_1, \dots, \theta_n)$. The decision is to proceed when $\Delta > 0$.

**The sweep.** For input $j$, hold the others at their likely values $\theta_{-j}^{m}$ and compute $\Delta(\theta_j^{lo}, \theta_{-j}^{m})$ and $\Delta(\theta_j^{hi}, \theta_{-j}^{m})$. The swing is the distance between them. Input $j$ can flip the decision on its own if the two have opposite signs.

**The simulation.** Give each input a distribution over its range. A triangular distribution with the low, likely, and high values as its minimum, mode, and maximum is the simplest choice. Draw $\theta^{(1)}, \dots, \theta^{(N)}$ and report the share of draws with $\Delta > 0$, and the mean of $\Delta$.

**The value of measuring input $j$.** With current information the decision is worth $\max\big(0,\ \mathbb{E}[\Delta]\big)$. If $\theta_j$ were known exactly, the decision could be made for each value of it, worth $\mathbb{E}_{\theta_j}\big[\max\big(0,\ \mathbb{E}[\Delta \mid \theta_j]\big)\big]$. The difference is the expected value of perfect partial information for input $j$:

$$\text{EVPPI}_j = \mathbb{E}_{\theta_j}\Big[\max\big(0,\ \mathbb{E}[\Delta \mid \theta_j]\big)\Big] - \max\big(0,\ \mathbb{E}[\Delta]\big).$$

Multiply by volume to put it in the same units as the cost of measuring. No measurement of input $j$ is worth more than this, and an imperfect one is worth less.

**In practice:** for the refund team, drawing every input from its range 2,000 times, the system beats today's process in 63% of draws, nearly two out of three, and nearly all the doubt comes from the cost of a wrong decision. Knowing it exactly is worth about \$78,000 a year; knowing accuracy exactly is worth about \$13,000. A few weeks spent tracing past mistakes is easily worth it.
:::

### Labor: the time to do, confirm, and fix

**Start simple: ask.** The people who do the work can usually say roughly how long an item takes by hand and how long checking a draft would take. Those estimates become the first ranges.

**In practice, measure the times and price the hours.** Time-driven activity-based costing reduces the cost of an activity to two numbers: what a unit of time of the capacity costs, and how much time the activity takes (Kaplan and Anderson, 2004). Both can be measured.

- **The time.** System timestamps are the cheapest source, but elapsed time is not working time: an item can sit open while its reviewer does something else. Timed sessions on a sample, with the reviewer working a mix of correct and wrong drafts, separate the time to confirm from the time to fix. Work sampling, recording what people are doing at random moments, gives the share of time spent on each activity without timing every item.
- **The price of an hour.** The loaded cost of the people doing the work (pay, benefits, and overhead) divided by the hours available for it after meetings, training, and everything else. Dividing by paid hours instead understates the cost.
- **The shape.** Task times are skewed: most items are quick and a few take a long time. Record the median and the spread, not only the average, and look at the long ones. They are often the kick-outs.
- **The learning curve.** Confirm times fall as reviewers get used to a new tool. Measure after a settling period, and measure again later.

#### Checks

1. **Time a sample** of by-hand work, confirmed drafts, and fixed drafts separately.
2. **Price the hour** with loaded cost over available hours, not paid hours.
3. **Record the spread,** and look at the slowest items.
4. **Measure again** after reviewers have settled into the tool.

### The cost of an error

**Start simple: estimate each kind.** Ask the people downstream what each kind of error costs when it reaches them: the rework, the correction, the money, the customer's reaction. Price each kind separately.

**In practice, trace a sample.** Take a sample of known past errors from audits, corrections, complaints, and reopened work, follow each one downstream, and record what it cost. Three things tend to show up.

- **The costs are skewed.** Most errors cost little and a few cost a great deal, so the average is driven by the tail. Sample enough errors to see the tail, or sample the expensive kinds separately.
- **The errors you can see are the ones that were caught.** Errors nobody noticed don't appear in correction logs. The way to find them is an audit: have an expert redo a random sample of completed work from scratch and compare. Insurance has done this for a long time as closed-file review.
- **The current process makes errors too.** The comparison is between the system's errors and the current process's errors, not between the system's errors and perfection. Measure both the same way.

#### Checks

1. **Trace a sample of past errors** to what each cost, by kind.
2. **Audit a random sample of completed work** to find the errors nobody caught.
3. **Measure the current process's errors** the same way as the system's.

### The costs too rare to observe

Some errors almost never happen and cost a great deal when they do: a regulatory breach, a large payment made in error, a customer lost for good. A sample of past errors won't contain enough of them to price.

**Start simple: one estimate, in writing.** Even a rough figure from the person who would bear the cost is better than leaving the row blank, which prices it at zero.

**In practice, elicit it with structure, and keep it separate.** Define the event precisely, ask several experts independently for the chance it happens and the range of what it would cost, then discuss and revise (O'Hagan et al., 2006). Keep the rare, severe event as its own line in the business case, as a probability and a severity, instead of folding it into the average cost of an error. Folded into the average, it stops being visible to whoever reads the business case. Kept on its own line, it can be challenged, and it may be better handled as a limit on risk, one of the constraints in part 1's optimization, than as a cost.

#### Checks

1. **Name the rare, severe errors** and price each as a probability and a severity.
2. **Elicit them from several experts independently,** and keep each answer.
3. **Decide whether each is a cost or a limit.**

### The model: accuracy and separation

**Start simple: a held-out test.** Measure accuracy, and how well the model's confidence separates right outputs from wrong ones, on labeled data the model never saw.

**In practice, run it silently first.** A held-out test set is drawn from the past and rarely looks exactly like next month's work. Running the system beside the current process on live items, without acting on its output, shows how it performs on the work it will see in production. When the system and the people disagree, have a second expert decide who was right. Disagreement is not the same as model error, since people make mistakes too. Measure by segment as well as overall, because routing decisions are made by segment.

#### Checks

1. **Test on held-out data,** then **run silently** on live work before acting on the output.
2. **Adjudicate disagreements** with a second expert.
3. **Report accuracy and separation by segment.**

### The people: catch rates, overturns, and what counts

Part 1 treats the reviewer's catch rate and overturn rate as quantities to estimate. This is how.

**Start with a prior.** Before any data, write down the expected catch rate and overturn rate as ranges, for example "about nine in ten errors caught, held loosely." That is a Bayesian prior, and it is the cheapest place to start.

**Seed errors before launch.** Give reviewers a set of drafts to check, some correct and some wrong on purpose, and count how many wrong ones they catch and how many right ones they change. Software testing has used the same idea for decades. Mills (1972) proposed seeding a program with a known number of faults, so that the share of seeded faults the testers find estimates the share of other faults they find.

**Keep seeding after launch, and double-review a sample.** Mix a small number of known-wrong items into live work. Reviewers should know that quality checks include seeded items, but not which items they are. Seeded errors can be easier or harder to spot than real ones, so also have a second reviewer independently check a random sample of confirmed and edited items, and adjudicate the disagreements. The two estimates check each other. Either can stand alone as a frequency with a confidence interval, or update the prior.

**Measure each queue separately.** When routing sends different items to different queues, the catch rate in each can differ, and it changes when the routing does.

**Decide what counts as a correction.** An edit is not the same as a correction. For each field, agree with the business owner on what kind of difference changes the outcome. Where case, abbreviations, spacing, or punctuation never matter, compare outputs after normalizing them so those edits don't count as misses. Then have someone other than the original reviewer label a sample of edits as material or not, and as fixes or overturns. Those shares turn a raw edit rate into an error rate. Time spent on edits that don't matter stays in the cost of review; if it's large, it is a reason to fix the output format.

#### Checks

1. **State the prior** for catch and overturn rates.
2. **Seed errors before launch,** and keep seeding at a low rate after.
3. **Double-review a random sample** of confirmed and edited items.
4. **Measure each review queue separately,** and again when routing changes.
5. **Define a material change for each field,** normalize what never matters, and label a sample of edits.

::: {.callout-note collapse="true"}
### The math: how many seeded errors, and how to read them

**How many.** To estimate a catch rate near $p$ to within $\pm h$ with about 95% confidence takes roughly

$$n \approx \frac{1.96^2\,p\,(1 - p)}{h^2}$$

seeded errors. For a catch rate near 0.9, within $\pm 0.05$, that is about 139. On a queue of 10,000 items a month, seeding 1.4% of them gets there in a month. Halving $h$ quadruples $n$.

**Reading small samples.** With few seeded errors, the usual interval $\hat p \pm 1.96\sqrt{\hat p(1 - \hat p)/n}$ can run past 1. The Wilson interval behaves better near 0 and 1:

$$\frac{\hat p + \frac{z^2}{2n} \pm z\sqrt{\frac{\hat p(1 - \hat p)}{n} + \frac{z^2}{4n^2}}}{1 + \frac{z^2}{n}}, \qquad z = 1.96.$$

**Updating the prior.** A prior of "about nine in ten, held as loosely as twenty observations" is $\text{Beta}(18, 2)$. Catching $x$ of $n$ seeded errors updates it to $\text{Beta}(18 + x,\ 2 + n - x)$. Part 1's fold-out works an example.
:::

### Running cost and capacity

These two are usually the easiest to get, and the easiest to get slightly wrong.

- **Running cost** comes from bills: compute, licenses, hosting, monitoring, support, and the people who retrain and maintain the system. Divide by expected volume, and check the volume, since a per-item cost that assumes twice the actual volume is half what it should be.
- **Review capacity** is the hours reviewers have free for review, not headcount times paid hours. The same correction applies as for the price of an hour.

#### Checks

1. **Build running cost from bills** at the volume you expect, and check the volume.
2. **Count review capacity in available hours.**

### Keep the provenance

Every number in the business case gets a short record: its range, whether it was measured, estimated, or elicited, how, from what sample, who owns it, the date, and when it will be checked again. The workbook's inputs sheet has a column for each.

When a measured value replaces an estimate, keep the estimate. Comparing the two over time shows how good a team's estimates are, and which people's ranges can be trusted (Hubbard, 2014). It is the same discipline as the write-down in part 1's discretion section: a number with a source and a date can be checked, and a number without one can only be believed.

#### Checks

1. **Record the source, method, owner, and date** for every number.
2. **Set a date to check each one again.**
3. **Keep the old estimates** when measurements replace them, and compare.

### The checks, collected: getting the numbers

Scale each to what a wrong outcome costs.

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

- Adner, R., and D. A. Levinthal (2004). "What Is Not a Real Option: Considering Boundaries for the Application of Real Options to Business Strategy." *Academy of Management Review* 29(1): 74–85.
- Alpert, M., and H. Raiffa (1982). "A Progress Report on the Training of Probability Assessors." In D. Kahneman, P. Slovic, and A. Tversky (eds.), *Judgment under Uncertainty: Heuristics and Biases*, 294–305. Cambridge University Press.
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
- Mills, H. D. (1972). "On the Statistical Validation of Computer Programs." Technical Report FSC-72-6015, IBM Federal Systems Division.
- Myers, S. C. (1977). "Determinants of Corporate Borrowing." *Journal of Financial Economics* 5(2): 147–175.
- O'Hagan, A., C. E. Buck, A. Daneshkhah, J. R. Eiser, P. H. Garthwaite, D. J. Jenkinson, J. E. Oakley, and T. Rakow (2006). *Uncertain Judgements: Eliciting Experts' Probabilities*. Wiley.
- Parasuraman, R., and D. H. Manzey (2010). "Complacency and Bias in Human Use of Automation: An Attentional Integration." *Human Factors* 52(3): 381–410.
- PropertyCasualty360 (2008). "Standing Guard." August 31, 2008. Quotes John Lucker of Deloitte on rules-based and exception-based underwriting.
- Provost, F., and T. Fawcett (2013). *Data Science for Business*. O'Reilly Media. Chapters 7 and 8.
- Wolfe, J. M., T. S. Horowitz, and N. M. Kenner (2005). "Rare Items Often Missed in Visual Searches." *Nature* 435: 439–440.

```{=html}
<script src="/assets/vendor/observable/d3-7.8.5.min.js"></script>
<script src="/assets/vendor/observable/plot-0.6.11.umd.min.js"></script>
<script src="/assets/js/worth-it-model.js"></script>
<script src="/assets/js/is-it-possible-and-is-it-worth-it.js"></script>
<script src="/assets/js/where-the-numbers-come-from.js"></script>
```
