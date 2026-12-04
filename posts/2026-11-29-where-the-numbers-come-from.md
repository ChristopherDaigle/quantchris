---
title: "Where the Numbers Come From"
subtitle: "A companion to Is It Possible, and Is It Worth It?"
date: "2026-11-29"
description: "Deciding whether an AI system is worth it takes about a dozen numbers. Some organizations track most of them already, and many have a few gaps. Here is how I'd check or fill in each one, and how to tell which one matters most."
categories:
  - "Decision-making"
  - "Evaluation"
in-progress: false
draft: false
---

The refund example in [Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md) ran on about a dozen numbers, including how long a request takes, what an hour of a support rep's time costs, how often the model is right, what a wrong decision costs, and what the build costs. Some organizations track most of these already, especially ones that cost out their operations or run pilots as a matter of course. Where there are gaps, business cases tend to fill them with whatever is closest to hand, and the decision can end up depending on an unchecked estimate.

I use the same approach for every number, whether it's already tracked or not:

1. **Start with a range,** not a single figure: a low, a likely, and a high value from whoever knows the work best.
2. **Find the ones that matter.** Usually only one or two numbers can change the answer.
3. **Measure those,** and leave the rest as estimates.
4. **Write down where each came from,** so the next person can check it.

## The numbers, and how to get each one fast

| Number | Refund example | How I'd get it |
|---|---|---|
| Requests a year | 100,000 | Count them in the ticketing system |
| Minutes for a rep to handle one by hand | 12 | Time 30 requests and take the median. Ticket timestamps overstate it, since tickets sit open while reps do other things |
| Cost of a rep's hour | $50 | Pay, benefits, and overhead, divided by the hours reps have free for this work |
| Minutes for a rep to confirm or fix a draft | 3 and 6 | One timed session: 40 drafts, a few of them wrong on purpose |
| How often the model is right | 80% | Run it silently on last month's requests and compare with what reps decided. A senior rep settles the disagreements, since people make mistakes too |
| How close the simplest version gets | Measure it | The same silent run, with a written rule or an off-the-shelf model in place of the custom one |
| Cost of a wrong decision | $50 | Pull 50 decisions that were later reversed or complained about, and price each one |
| How often reviewers catch a bad draft, or make a good one wrong | 90% and 5% | The same timed session |
| Share of drafts reps can check | 50% | Rep hours free for checking, divided by the hours it would take to check every draft |
| Running cost per request | $0.50 | The bill at your volume, plus monitoring and upkeep |
| Cost and time to build | $250,000 and six months | The team, the months, and the vendor or compute costs, from whoever will do the work. Add a margin: builds run long more often than short |

Where a number is missing, filling it in is usually a week or two of work. One timed session gives me four of the numbers. A silent run, where the model drafts decisions on live requests that reps still handle themselves, tells me more than a test set, because it sees the requests the system will get and I can compare the results.

## Which number to get first

Most of these numbers move the savings up or down a bit, but few flip them from positive to negative. The chart below picks out the key items that could flip them, and those are the ones I'd measure first.

Each bar is one input. It shows what the system saves in a year as that one input moves from its low value to its high value, while everything else stays at the example's values. The label at each end of a bar is the input's value at that end. Anything left of the dashed line means the system loses money compared with today.

```{=html}
<figure class="qc-fig" id="fig-sensitivity">
  <noscript><p>This figure needs JavaScript. It shows how the yearly savings change as each input moves from its low to its high value.</p></noscript>
</figure>
```

I'd read the top bar first. If a wrong decision costs $20, the system saves about $625,000 a year. If it costs $200, the system loses about $370,000. The bar crosses the line, so that one number, on its own, decides whether the project is worth doing. Every other bar stays to the right of the line, so getting accuracy or rep time wrong would change how much the system saves but still leave it worth doing.

The summary under the chart adds one more check. It draws all the numbers at random from their ranges, 1,000 times, and counts how often the system comes out ahead. Here it wins in nearly two draws out of three, and most of the doubt traces back to the cost of a wrong decision. Pinning that number down is worth roughly $80,000 a year in better decisions, which is far more than a couple of weeks of tracing past mistakes would cost. Knowing the model's accuracy exactly is worth much less, about $13,000. So I'd spend the first week of measurement on the cost of a wrong decision.

With your own numbers, the input that matters may be a different one, or there may be none. Open "Edit the ranges" under the chart and try it.

## Where the numbers tend to go wrong

**The errors you can see are the ones that got caught.** A wrong refund nobody noticed never shows up in a complaint log. The fix is an audit: have a senior rep redo a random sample of closed requests from scratch and compare.

**Today's process makes mistakes too.** I'd compare the model with how often today's process gets it wrong, which is rarely zero. I'd measure both the same way, or the model gets blamed for errors the team was already making.

**Rare, expensive errors hide in averages.** A denial that turns into a regulator complaint might happen once a year and cost more than everything else combined. I'd keep it on its own line, as a chance and a cost, and consider treating it as a hard limit, such as "no refunds over $500 without a person," rather than folding it into the $50 average.

## Write it down

Every number gets one line: its range, where it came from (measured, estimated, or someone's judgment), who owns it, and when it'll be checked again. When a measurement replaces a guess, I'd keep the guess beside it, because over time that record shows how estimates hold up.

The [workbook](/assets/files/payoff-workbook.xlsx) has a place for each of these, runs the chart above on your own numbers, and works out the payback. The [technical notes](2026-11-30-is-it-worth-it-technical-notes.md) cover the statistics underneath: how many seeded errors you need, how to read small samples, and how to put a dollar value on measuring something.

```{=html}
<script src="/assets/vendor/observable/d3-7.8.5.min.js"></script>
<script src="/assets/vendor/observable/plot-0.6.11.umd.min.js"></script>
<script src="/assets/js/worth-it-model.js"></script>
<script src="/assets/js/where-the-numbers-come-from.js"></script>
```
