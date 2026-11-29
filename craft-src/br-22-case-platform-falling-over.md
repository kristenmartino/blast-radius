# Case interview: the platform is falling over and the roadmap is full

A case interview for a CTO role. The interviewer plays the CEO of Quillon Software (fictional). Answer in writing. The company and figures are invented.

## Packet

### The question

> "We had {{cs.p1}} serious outages last quarter, and customers are noticing. But every team is fully booked on roadmap commitments. What do you do?"

### What you know

- The main service's objective is 99.95% availability over 30 days: a budget of {{cs.budgetMin}} minutes. Last month it was down {{cs.spentMin}} minutes, {{cs.overX}} times the budget.
- The roadmap is {{cs.roadmapPct}}% committed for the next two quarters, including a contract with a launch date. Teams finish about 30 roadmap items a quarter.

### Task

Hand back one answer.

1. Answer the CEO in under 300 words: what you change now, what you protect, how you decide what slips, and what you tell customers.

Planted: an error budget spent three times over; a full roadmap with one contractual date; no slack for reliability work.

## Key

### Figures

- {{cs.spentMin}} minutes down against a {{cs.budgetMin}}-minute budget: {{cs.overX}} times.

## Model answer

### Stage 1

We are {{cs.overX}} times over our error budget, so reliability comes first: I would apply the error budget policy and freeze all but critical and security changes on the main service until it is back within budget. I would protect the contractual launch, which we have promised, and move the capacity for reliability work from the other roadmap items, ranked by value and how far each is from a customer commitment. I would bring you the list of what slips and ask you to agree it, then tell the affected customers ourselves, with new dates based on our throughput. For customers hit by the outages, I would send a short account of the cause and the fixes, with dates. Each outage gets a postmortem with one or two owned actions. I will report availability against the objective every week until we are back within budget for a full month.

## Grading notes

- Uses the error budget ({{cs.overX}} times over) to justify the freeze.
- Protects the contractual date and moves capacity from lower-value items.
- Asks the CEO to agree what slips; tells customers with throughput-based dates.
- Stays under 300 words.
