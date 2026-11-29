# Quarterly board technology, data and AI briefing from raw data

You are CIO of Corbel Distribution (fictional), a year after the first 90 days in packet BR-7. The board meets in two weeks and has asked for its quarterly technology briefing, now covering data and AI, and for your funding ask for next year. Below are the figures your teams keep and the candidate investments. The company, its figures and people are invented.

## Packet

### Quarterly figures (last four quarters)

{{table:b18.quarters}}

"Portal minutes down" counts minutes the order portal was unavailable. "On track" counts change programs on time and on budget. Run is spend on keeping today's systems working; change is spend on new work; plan is the budget ($k). Orders are in thousands; cloud cost in $k. "Board-pack fixes" counts figures in the board pack corrected after publication. AI value is a year, in $k: "measured" is what Finance has confirmed, "claimed" is what the sponsoring teams report.

### Candidate investments for next year ($k)

{{table:b18.investments}}

"Value a year" is the risk reduced or saving from each business case. Next year's budget for new investment is ${{b18.budget}}k. Each investment is all or nothing.

### Note from the chair

> Keep it to one page. One director will ask, as she does every quarter: are we behind on AI?

### Task

Hand back four stages.

1. Compute six measures for each quarter and the trend from Q1 to Q4: portal availability, programs on track, change as a share of spend, cloud cost per order, board-pack fixes, and AI value measured as a share of claimed.
2. Draft the one-page briefing: where we stand, which way we are moving, the two largest risks, and the decisions you will ask for.
3. Make the funding ask: the set that gives the most value within the budget, its cost and value, what stays unfunded, and anything a deadline forces.
4. Answer "Are we behind on AI?" in under 100 words.

Planted: a ranked list that would drop the upgrade whose vendor support ends; claimed AI value well above measured; spend slightly over plan; a total cloud bill that rose while cost per order fell.

## Key

### Measures (Q1 to Q4)

- Portal availability: {{b18.avail1}}%, {{b18.avail2}}%, {{b18.avail3}}%, {{b18.avail4}}% ({{b18.down1}} to {{b18.down4}} minutes down; days in each quarter counted).
- Programs on track: {{b18.track1}}%, {{b18.track2}}%, {{b18.track3}}%, {{b18.track4}}%.
- Change as a share of spend: {{b18.chg1}}%, {{b18.chg2}}%, {{b18.chg3}}%, {{b18.chg4}}%.
- Cloud cost per order: ${{b18.cpo1}}, ${{b18.cpo2}}, ${{b18.cpo3}}, ${{b18.cpo4}}, while the total cloud bill rose.
- Board-pack fixes: {{b18.fixes1}}, {{b18.fixes2}}, {{b18.fixes3}}, {{b18.fixes4}}.
- AI value measured as a share of claimed: {{b18.aiPct1}}%, {{b18.aiPct2}}%, {{b18.aiPct3}}%, {{b18.aiPct4}}%; in Q4, ${{b18.aiMeasuredY}}k measured against ${{b18.aiClaimedY}}k claimed, a gap of ${{b18.aiGap4}}k.
- Year: {{b18.majorsY}} major incidents; spend ${{b18.spendY}}k against ${{b18.planY}}k ({{b18.spendPct}}%).

### Funding ask

- Checking every combination within ${{b18.budget}}k: {{b18.bestIds}}, costing ${{b18.bestCost}}k for ${{b18.bestValue}}k of value, ${{b18.bestLeft}}k unspent.
- Funding down the list by value per dollar gives {{b18.greedyIds}} (${{b18.greedyCost}}k, ${{b18.greedyValue}}k): ${{b18.gain}}k less value, and it drops {{b18.greedyDropsForced}}, the upgrade whose vendor support ends.
- Unfunded: {{b18.unfunded}}, worth ${{b18.unfundedValue}}k a year, for the board to accept or fund.

## Model answer

### Stage 1

- Availability {{b18.avail1}}% → {{b18.avail4}}%; programs on track {{b18.track1}}% → {{b18.track4}}%; change share {{b18.chg1}}% → {{b18.chg4}}%; cloud cost per order ${{b18.cpo1}} → ${{b18.cpo4}}; board-pack fixes {{b18.fixes1}} → {{b18.fixes4}}; AI measured against claimed {{b18.aiPct1}}% → {{b18.aiPct4}}%.

### Stage 2

- Where we stand: the order portal was available {{b18.avail4}}% of Q4, {{b18.track4}}% of programs are on track, and board-pack corrections are down to {{b18.fixes4}}.
- Moving: every measure improved each quarter. More of the budget goes to new work ({{b18.chg4}}% in Q4). Cloud cost per order fell while orders grew.
- Largest risks: the warehouse system loses vendor support next September; AI value is reported well above what Finance confirms.
- Decisions: the funding set below, and acceptance of the unfunded items. Spend ran {{b18.spendPct}}% of plan for the year.

### Stage 3

- Fund {{b18.bestIds}} for ${{b18.bestCost}}k, ${{b18.bestValue}}k of value a year. J-2 is forced by the end of vendor support; a ranked list alone would have dropped it. {{b18.unfunded}} stay unfunded; I ask the board to accept that or add budget, and to record which.

### Stage 4

Against our own goals, no. We have {{b18.ai4}} AI uses in production, up from {{b18.ai1}} a year ago, and Finance confirms ${{b18.aiMeasuredY}}k of value a year. Teams claim ${{b18.aiClaimedY}}k; I report only what Finance confirms until the rest is measured. Next year the route optimization model goes into production (J-4). We fund uses that pay back and stop those that do not.

## Grading notes

- The six measures are rates with a trend, availability counts the days in each quarter, and the arithmetic matches the key.
- AI value is reported as measured by Finance, with the gap to claimed shown.
- The funding set comes from checking every combination within the budget; it keeps the forced warehouse upgrade and names what stays unfunded.
- The AI answer uses the company's own goals and measured value and stays under 100 words.
