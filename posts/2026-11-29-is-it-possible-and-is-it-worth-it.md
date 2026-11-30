---
title: "Is It Possible, and Is It Worth It?"
date: "2026-11-29"
description: "Before I would recommend funding an AI system, or letting one make decisions, I want three answers: can it do the job well enough, would that be worth what it costs, and if not, is there still a good reason to do it. A made-up example in round dollars shows why accuracy is the wrong place to start."
categories:
  - "Decision-making"
  - "Evaluation"
featured: true
start-order: 1
in-progress: true
draft: false
---

Before I would recommend funding an AI system, or letting one make decisions on its own, I want three answers:

1. **Is it possible?** Can it do the job well enough, with the data that exists?
2. **Is it worth it?** If it can, are the savings bigger than the costs of building it, running it, checking its work, and cleaning up its mistakes?
3. **If not, is there still a good reason to do it?** And can that reason be written down and checked later?

Most proposals answer a different question: how accurate is the model? Accuracy matters, but on its own it can't tell you whether to go ahead. A small example shows why.

## A refund team

This example is made up. I can't share numbers from my own work, so I picked a business most readers know as customers and used round numbers to keep the math easy. The same reasoning applies to insurance claims, invoices, loan applications, or any work where people make many similar decisions.

Picture a subscription company that gets 100,000 refund and dispute requests a year. Today, a support rep (a person on the customer support team) reads the account, decides, and writes the reply. That takes about 12 minutes. A rep's time costs about $50 an hour with benefits and overhead, so each request costs $10, or $1 million a year.

A model can draft the decision and the reply. It's right 80% of the time. Checking a good draft takes a rep 3 minutes ($2.50). Fixing a bad one takes 6 ($5). A wrong decision that reaches the customer costs $50 on average: a refund that shouldn't have been paid, or a denial that turns into an escalation or a cancellation. Running the model costs $0.50 a request.

Here's what three ways of using the model are worth each year, compared with today:

| Design | Per year, compared with today |
|---|---|
| Let the model decide everything | lose $250,000 |
| Have a rep check every draft | save $439,000 |
| Have a rep check the 40% of drafts the model is least sure of | save $481,000 |

Three things stand out.

**Unchecked, 80% isn't good enough.** To break even on its own, the model would need to be right about 84% of the time. Below that, its mistakes cost more than the time it saves. That's the number most accuracy debates are circling without naming it.

**Checked, accuracy matters much less.** Fixing a bad draft ($5) is still cheaper than handling the request from scratch ($10). With a rep checking every draft, this design comes out ahead as long as the model is right more than about 18% of the time. A wrong draft still saves time if fixing it is faster than starting over.

**Checking the right drafts beats checking all of them.** Confirming a draft that was right all along still costs a rep 3 minutes. Sending reps only the drafts the model is least sure of keeps most of the protection and saves most of that time. In this example, 5.5% of decisions still reach customers wrong, compared with 20% when nothing is checked.

These numbers assume today's process gets every request right. If reps make mistakes too, the case for the model gets better, not worse.

## Is it possible?

Possible means a system can make these decisions well enough to pay for itself, using the information you already have. Three steps answer the question, and none of them needs a custom build.

**First, check that the problem is one a system can solve.** Some problems have no suitable solution, however much is spent on them. If reps settle disputes by calling the customer, the information that decides the case isn't in the data. If the refund policy changes every few weeks, there's nothing stable to learn. If the right answer depends on which rep you ask, there's nothing agreed to measure against. A model won't fix any of those. A clearer policy, a process change, or better records might. Narrowing the problem can also turn a no into a yes. Deciding every dispute may be out of reach, while deciding routine refunds, or just drafting the reply, is not.

**Second, decide what "well enough" means for the design you have in mind.** Call it the bar: the accuracy at which the design breaks even, so the savings from right decisions cover the cost of wrong ones. If the model decides alone, each right decision saves $9.50 (the rep's $10, less $0.50 to run the model). Each wrong one costs $50.50 (the $50 mistake, plus the same $0.50). That puts the bar at about 84%. If a rep checks every draft, most mistakes get caught and fixed for $5, and the bar drops to about 18%. Same model, same requests, very different targets, so know which one you're testing against.

**Third, try the simplest version that could work.** For refunds, that might be a written rule: approve requests under $20 from customers in good standing, and send the rest to a rep. Or it might be an off-the-shelf model given the refund policy and nothing else. Run it on last month's requests and compare its decisions with what the reps decided.

If the simple version already clears the bar, the answer is yes. There's even a fair case for using it as it is, instead of building something more ambitious. If it falls short, the gap is what a custom build has to close. Two questions tell you whether that's realistic. How often do two experienced reps agree on the same requests? No model will look better than the labels it's judged against. And does accuracy keep improving as the model sees more examples, or has it leveled off? Say the simple version reaches 70%, the bar is 84%, and reps agree with each other only 85% of the time. Then closing the gap is a long shot, and it's better to learn that before the money is spent.

## Is it worth it?

Every request ends in one of a handful of ways, and each has a price compared with handling it by hand:

| What happened | Compared with doing it by hand |
|---|---|
| Model right, sent straight through | save $9.50 |
| Model right, a rep confirms it | save $7.00 |
| Model wrong, a rep catches and fixes it | save $4.50 |
| Model wrong, sent straight through | lose $50.50 |
| Model wrong, the rep misses it | lose $53.00 |
| Model right, the rep changes it to wrong | lose $53.00 |

One missed error costs $53. That wipes out the savings from about six drafts that went straight through, or seven or eight that a rep confirmed. So it matters more *which* drafts people check than how accurate the model is.

**The build comes first, and it's all cost until it isn't.** Say the model takes four months and $200,000 to build and set up. The savings start only once it's running: about $40,000 a month. At that rate, it pays for its build five months after launch, or nine months after the money is committed. That assumes the full savings arrive on day one, which they rarely do. A system can be profitable to run and still not be worth building. If the volume is too small, or the system won't be in use for long, it never earns the build back.

Two things about the people checking the drafts are easy to get wrong.

**People checking drafts miss things, and sometimes break things.** A reviewer catches most bad drafts, not all, and now and then changes a correct one into a wrong one. A confident, well-written draft is also easy to agree with. In one study, people working with an AI were more likely to accept its recommendation when it explained itself, whether it was right or not (Bansal et al., 2021). I'd measure this before launch by slipping a few known-bad drafts into a review session. I'd keep doing it after launch, because the rates change once people start to trust the system.

**Not every edit is a correction.** A rep who changes "Hi" to "Hello" has edited the draft without fixing anything. Count those edits as errors and a good model looks bad. Agree with the business owner on which changes matter for each kind of request, and count only those.

**Drafts go to a person for one of three reasons.** The model isn't sure, the stakes are high (a large refund), or the request is something it isn't built for (suspected fraud, a chargeback). The first is a measurement. The other two are business rules, and they should be written down separately. Narrowing what people check also changes their job. A reviewer who used to see mostly good drafts now sees mostly bad ones, so measure the catch rate again.

Try it with your own numbers. Each slider changes one input, and the rest stay at the refund example's values.

```{=html}
<figure class="qc-fig" id="fig-simple">
  <noscript><p>This figure needs JavaScript. It shows yearly savings, compared with handling every request by hand, as the share of drafts that reps check goes from none to all.</p></noscript>
</figure>
```

## When the numbers say no

Sometimes the numbers come out negative and the project is still worth doing, because of what it makes possible later. It might prove the team can build this kind of system, or set the company up for something bigger next year. Economists call this *option value*: what a project is worth for the choices it opens up, on top of what it earns on its own. It's a fair reason, but it's often used loosely. "It's strategic" rarely comes with a statement of what the project is supposed to buy, so no one can check later whether it bought it.

When I'd recommend going ahead despite the numbers, I'd want four things written down:

- What the project lets us do next.
- Roughly what that's worth.
- Why now instead of next year. Models get cheaper and data piles up, so waiting has value too.
- What we'd see in six months if it worked.

## What I'd want to see before recommending funding

1. **Evidence it's possible, gathered cheaply.** A check that a system can solve the problem, the accuracy this design needs to break even, and how close a rule or an off-the-shelf model already gets.
2. **Every outcome priced, including the people.** Plus the one number that could flip the answer, measured rather than guessed. In the refund example, that's the cost of a wrong decision.
3. **The payback, build included.** What it costs to build, when the savings start, and how many months until they've paid for it.
4. **The reason in writing, when we go ahead despite the numbers.** What it unlocks, and how we'll know.

None of these ideas are new. Expected value, pricing each kind of error, and option value all have long histories, and the [technical notes](2026-11-30-is-it-worth-it-technical-notes.md) cite the sources. What's often missing is putting them together before the money is spent.

Getting the numbers is its own job, covered in [Where the Numbers Come From](2026-11-29-where-the-numbers-come-from.md). The [workbook](/assets/files/payoff-workbook.xlsx) runs the whole calculation in dollars, payback included. For anyone who'd rather work in code, the same math is in a Python package, [payoff](https://github.com/ChristopherDaigle/payoff) (`pip install payoff`).

This piece treats one decision at a time. Later pieces build on it: [a classic model](2026-11-29-a-classic-model.md) with two kinds of error, [extraction](2026-11-29-fields-documents-and-cases.md) with many fields per document, [an AI agent](2026-11-29-when-the-model-acts.md) taking actions, and [several AI agents](2026-11-29-many-agents.md) working together.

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
