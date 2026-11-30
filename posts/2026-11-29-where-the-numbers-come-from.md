---
title: "Where the Numbers Come From"
subtitle: "A companion to Is It Possible, and Is It Worth It?"
date: "2026-11-29"
description: "Deciding whether an AI system is worth it takes about a dozen numbers that almost nobody has on hand. How I'd get each one quickly, and how to tell which one to get first."
categories:
  - "Decision-making"
  - "Evaluation"
in-progress: true
draft: false
---

The refund example in [Is It Possible, and Is It Worth It?](2026-11-29-is-it-possible-and-is-it-worth-it.md) ran on about a dozen numbers: how long a request takes, what an hour of a support rep's time costs, how often the model is right, what a wrong decision costs, what the build costs, and so on. Almost none of them sit in a report waiting to be used. Most business cases fill the gaps with whatever is closest to hand, and the decision ends up resting on the guess nobody questioned.

My approach is the same for every number:

1. **Start with a range,** not a single figure: a low, a likely, and a high value from whoever knows the work best.
2. **Find the one that matters.** Usually only one or two numbers can change the answer.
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
| How often reviewers catch a bad draft, or break a good one | 90% and 2% | The same timed session |
| Share of drafts reps can check | 40% | Hours free for checking, divided by the minutes all the checks would take |
| Running cost per request | $0.50 | The bill at your volume, plus monitoring and upkeep |
| Cost and time to build | $200,000 and four months | The team, the months, and the vendor or compute costs, from whoever will do the work. Add a margin: builds run long more often than short |

Most of this is a week or two of work. The timed session does triple duty, and the silent run tells you more than any test set will, because it uses the requests you'll get in production.

## Which number to get first

Some numbers change how much the system is worth. Very few change whether it's worth it at all. The chart below moves each number from its low to its high value, one at a time, and shows what happens to the yearly savings. A bar that crosses zero belongs to a number that can flip the decision on its own.

```{=html}
<figure class="qc-fig" id="fig-sensitivity">
  <noscript><p>This figure needs JavaScript. It shows how much the yearly savings change as each input moves from its low to its high value.</p></noscript>
</figure>
```

In the refund example, only one number can flip the answer: **the cost of a wrong decision.** At $20, the system saves about $650,000 a year. At $200, it loses about $350,000. Everything else, including the model's accuracy, changes the size of the savings but not the sign.

The chart also draws all the numbers at once, many times. Here the system beats today's process in about two draws out of three, and almost all of the doubt comes from that one number. Pinning it down is worth roughly $70,000 a year in better decisions, far more than a few weeks of tracing past mistakes would cost. Knowing the model's accuracy exactly is worth much less. So the first week of measurement goes to the cost of a wrong decision.

## Three traps

**The errors you can see are the ones that got caught.** A wrong refund nobody noticed never shows up in a complaint log. The fix is an audit: have a senior rep redo a random sample of closed requests from scratch and compare.

**Today's process makes mistakes too.** The comparison is the system's errors against today's errors, not against perfection. Measure both the same way, or the model gets blamed for errors the team was already making.

**Rare, expensive errors hide in averages.** A denial that turns into a regulator complaint might happen once a year and cost more than everything else combined. Keep it on its own line, as a chance and a cost, and consider treating it as a hard limit ("no refunds over $500 without a person") rather than folding it into the $50.

## Write it down

Every number gets one line: its range, where it came from (measured, estimated, or someone's judgment), who owns it, and when it'll be checked again. When a measurement replaces a guess, keep the guess. Over time you learn whose estimates to trust.

The [workbook](/assets/files/worthit-workbook.xlsx) has a column for each, runs the chart above on your own numbers, and works out the payback. The [technical notes](2026-11-30-is-it-worth-it-technical-notes.md) cover the statistics underneath: how many seeded errors you need, how to read small samples, and how to put a dollar value on measuring something.

```{=html}
<script src="/assets/vendor/observable/d3-7.8.5.min.js"></script>
<script src="/assets/vendor/observable/plot-0.6.11.umd.min.js"></script>
<script src="/assets/js/worth-it-model.js"></script>
<script src="/assets/js/where-the-numbers-come-from.js"></script>
```
