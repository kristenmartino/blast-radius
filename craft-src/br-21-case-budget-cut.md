# Case interview: cut the tech budget 20%

A case interview for a CIO role. The interviewer plays the CEO of Marlow Foods (fictional). Answer as you would in the room, in writing. The company and figures are invented.

## Packet

### The question

> "Revenue is down and the board wants every function to cut 20% next year. Technology spends ${{cs.bud}}k. Walk me through how you would do it."

### What you know

- {{cs.runPct}}% of the budget runs today's systems (${{cs.run}}k); ${{cs.chg}}k funds change.
- Your team has already found ${{cs.idle}}k of idle licences, ${{cs.dup}}k of duplicate tools and ${{cs.cloud}}k from moving steady cloud use to commitments.
- The ERP upgrade in the change budget must finish before vendor support ends in 18 months.

### Task

Hand back one answer.

1. Answer the CEO in under 300 words: how you would reach the 20%, what you would protect, what the cut costs the business, and what you need the CEO to decide.

Planted: a 20% cut taken mostly from change; a forced ERP upgrade; savings already found that do not reach the target.

## Key

### Figures

- 20% of ${{cs.bud}}k is ${{cs.cut}}k. Savings found: ${{cs.idle}}k + ${{cs.dup}}k + ${{cs.cloud}}k = ${{cs.found}}k.
- The remaining ${{cs.fromChg}}k would have to come from change: {{cs.fromChgPct}}% of the ${{cs.chg}}k change budget.

## Model answer

### Stage 1

I would take the cut in two layers. First, ${{cs.found}}k we have already found without stopping any work: idle licences, duplicate tools and cloud commitments. That leaves ${{cs.fromChg}}k, which can only come from change, {{cs.fromChgPct}}% of new work. I would protect the ERP upgrade, because vendor support ends in 18 months and missing it costs more than it saves. Then I would bring you three options for the rest, each showing which projects stop, which risks rise and who accepts them, and recommend one. I need you to decide which option, and to record the risks we accept. I would also show unit cost alongside the total, so the board can see that the cost per order falls even if spend does not fall by the full 20% this year.

## Grading notes

- Computes the gap: ${{cs.found}}k found, ${{cs.fromChg}}k left, {{cs.fromChgPct}}% of change.
- Protects the forced ERP upgrade and says why.
- Offers options with consequences and recommends one; asks the CEO to decide.
- Stays under 300 words.
