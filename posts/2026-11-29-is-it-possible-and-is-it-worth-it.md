---
title: "Is It Possible, and Is It Worth It?"
date: "2026-11-29"
description: "Before I'd fund an AI system, or let one make decisions, I want three answers: can it do the job well enough, is it worth it at that level, and if not, is there still a reason to do it. A worked example in dollars shows why accuracy is the wrong place to start."
categories:
  - "Decision-making"
  - "Evaluation"
featured: true
start-order: 1
in-progress: true
draft: false
---

Before I'd fund an AI system, or let one make decisions on its own, I want three answers:

1. **Is it possible?** Can it do the job well enough, with the data that exists?
2. **Is it worth it?** At that level, do the savings beat the cost of its mistakes, of running it, and of the people checking it?
3. **If not, is there still a reason to do it?** And can that reason be written down and checked later?

Most proposals answer a different question: how accurate is the model? Accuracy matters, but on its own it can't tell you whether to go ahead. A small example shows why.

## A refund team

A subscription company gets 60,000 refund and dispute requests a year. An agent reads the account, decides, and writes the reply. That takes about 12 minutes, and an agent's time costs about $48 an hour with benefits and overhead, so each request costs $9.60 to handle, or $576,000 a year.

A model can draft the decision and the reply. It's right 85% of the time. Checking a good draft takes an agent 3 minutes ($2.40). Fixing a bad one takes 8 ($6.40). A wrong decision that reaches the customer costs $60 on average: a refund paid that shouldn't have been, or a denial that turns into an escalation or a cancellation. Running the model costs $0.30 a request.

Here is what three ways of using it are worth, compared with today:

| Design | Per year, compared with today |
|---|---|
| Let the model decide everything | lose $68,400 |
| Have an agent check every draft | save $248,000 |
| Check the 40% of drafts the model is least sure of | save $302,600 |

Three things stand out.

**Unchecked, 85% isn't good enough.** To break even on its own, the model would need to be right about 87% of the time. Below that, its mistakes cost more than the time it saves. That's the number most accuracy debates are circling without naming it.

**Checked, accuracy barely matters.** Fixing a bad draft ($6.40) is still cheaper than handling the request from scratch ($9.60), so checking every draft pays at almost any accuracy. The model doesn't have to be right to be useful. It has to make the work faster.

**Checking the right drafts beats checking all of them.** Confirming a draft that was right all along still costs an agent 3 minutes. Sending agents only the drafts the model is least sure of keeps most of the protection and saves most of that time. In this example, 4.1% of decisions still reach customers wrong, against 15% with no checking.

These numbers assume today's process gets every request right. If agents make mistakes too, the case for the model gets better, not worse.

## Is it possible?

Set the bar from the money before anyone builds anything. In the refund example, the bar is 87% if the model works alone and almost nothing if an agent checks it. Those are very different projects, and knowing which one you're funding changes what "good enough" means.

Then check whether the data can get there. I'd look at three things: what the current process achieves (the model has to beat that, not zero); how often two experienced agents agree on the same requests, since no model will look better than the labels it's judged against; and what a small pilot could tell you. A pilot is worth running when its answer could change the decision. If every plausible result leads to the same choice, skip it and decide.

## Is it worth it?

Every request ends one of a handful of ways, and each has a price compared with handling it by hand:

| What happened | Compared with doing it by hand |
|---|---|
| Model right, sent straight through | save $9.30 |
| Model right, agent confirms | save $6.90 |
| Model wrong, agent catches and fixes it | save $2.90 |
| Model wrong, sent straight through | lose $60.30 |
| Model wrong, agent misses it | lose $62.70 |

One missed error wipes out the savings from about seven good drafts. That's why the question of *which* drafts people check matters more than the model's accuracy.

Two things about the people are easy to get wrong.

**Checkers miss things, and sometimes break things.** A reviewer catches most bad drafts, not all, and now and then changes a correct one into a wrong one. A confident, well-written draft is also easy to agree with: in one study, people working with an AI became more likely to accept its recommendation when it explained itself, whether it was right or not (Bansal et al., 2021). I'd measure this before launch by slipping a few known-bad drafts into a review session, and keep doing it afterward. The rates move once people start to trust the system.

**Not every edit is a correction.** An agent who changes "Hi" to "Hello" has edited the draft without fixing anything. Count those edits as errors and a good model looks bad. Agree with the business owner on which changes matter for each kind of request, and count only those.

**Which drafts go to a person** comes down to three reasons: the model isn't sure, the stakes are high (a large refund), or the request is something it isn't built for (suspected fraud, a chargeback). The first is a measurement. The other two are business rules, and they should be written down separately. When you narrow what people check, their job changes. A reviewer who used to see mostly good drafts now sees mostly bad ones, so measure the catch rate again.

Try it with your own numbers. Each slider changes one input; the rest stay at the refund example's values.

```{=html}
<figure class="qc-fig" id="fig-simple">
  <noscript><p>This figure needs JavaScript. It shows yearly savings, compared with handling every request by hand, as the share of drafts that agents check goes from none to all.</p></noscript>
</figure>
```

## When the numbers say no

Sometimes the case comes out negative and the project is still worth doing: it proves the team can build this kind of thing, or it opens a bigger opportunity next year. Economists call that option value, and it's a fair reason. The problem is how it usually gets used. "It's strategic" rarely comes with a statement of what the project was supposed to buy, so nobody can check later whether it bought it.

When I'd override the numbers, I'd write down four things: what the project lets us do next, roughly what that's worth, why now instead of next year (models get cheaper and data piles up, so waiting has value too), and what we'd see in six months if it worked.

## What I'd ask for before funding

1. **The break-even.** What accuracy does this design need, in dollars, before anyone trains anything?
2. **Every outcome priced, including the people.** And the one number that could flip the answer, measured instead of guessed. In the refund example, that's the cost of a wrong decision.
3. **The reason in writing, when we override the numbers.** What it unlocks, and how we'll know.

None of these ideas are new: expected value, the cost of different kinds of error, and option value have long histories, cited in the [technical notes](2026-11-30-is-it-worth-it-technical-notes.md). What's often missing is putting them together before the money is spent.

Getting the numbers is its own job: [Where the Numbers Come From](2026-11-29-where-the-numbers-come-from.md) covers it. The [workbook](/assets/files/worthit-workbook.xlsx) runs the whole calculation in dollars, and there's a [Python version](https://github.com/ChristopherDaigle/worthit) for anyone who'd rather work in code.

This piece treats one decision at a time. Later pieces build on it: [a classic model](2026-11-29-a-classic-model.md) with two kinds of error, [extraction](2026-11-29-fields-documents-and-cases.md) with many fields per document, [an agent](2026-11-29-when-the-model-acts.md) taking actions, and [many agents](2026-11-29-many-agents.md) working together.

## Further reading

- Bansal, G., et al. (2021). "Does the Whole Exceed Its Parts? The Effect of AI Explanations on Complementary Team Performance." *CHI '21*.
- Provost, F., and T. Fawcett (2013). *Data Science for Business*. O'Reilly. Chapters 7 and 8 on expected value.
- Hubbard, D. W. (2014). *How to Measure Anything*, 3rd ed. Wiley.
- The [technical notes](2026-11-30-is-it-worth-it-technical-notes.md) have the math, the assumptions, and the full reference list.

```{=html}
<script src="/assets/vendor/observable/d3-7.8.5.min.js"></script>
<script src="/assets/vendor/observable/plot-0.6.11.umd.min.js"></script>
<script src="/assets/js/worth-it-model.js"></script>
<script src="/assets/js/worth-it-simple.js"></script>
```
