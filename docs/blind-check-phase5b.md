# Phase 5b checks (Nov 29, 2026)

Scope: simulations BRN-10 (operating model under growth, listed in every lane) and BRN-11 (AI portfolio over eight quarters, AI leadership); case interviews BR-21..25 (written as BR-19..23; renumbered Nov 29 because the Academy session published BR-19 and BR-20 first) (one per lane, section `cases`); AI leadership TMAY (`content/tmay-ai.js`, hidden). Export: `node tools/export-blind-5b.js <dir>`.

## Sources
No new sources. The runs and cases point to lessons already sourced (bd, ec, as, rk, ts, ed, sp). Their models, companies and figures are invented and say so. A separate fact-check pass was not run, because nothing new is cited.

## Math
- 1,352 values, JS = Python (`math/check.js`) (Measured).
- BRN-10: checking all 6,561 sequences of central, hub-and-spoke and federated over eight quarters gives hub-and-spoke from the first quarter, $8,130k against $8,600k requested. Totals for the other plans:
  - all central: $6,740k
  - all federated: $7,725k
  - central, then hub-and-spoke from quarter 5: $7,930k

  The intended lesson, "start central and switch at the sixth unit", is not the best plan under the stated 30% switching cost. The sim teaches what the scan found.
- BRN-11: the best set of eligible pilots within $700k is U-1, U-2, U-5, U-6, with $890k net a year. It was found by checking every combination.

## Answer-length rule
- `node tools/length-check.js` (BRN-10, BRN-11): the key is strictly the longest option in 1 of 16 steps (6%), and none is over 1.3×. The first draft had 13 of 16 (81%), with three over 1.3×; it was rebalanced before review.

## Blind check (Claude Sonnet, no key)
- 16 of 16 keys agreed. Its BRN-11 best set and every BRN-11 and case figure matched.
- Flags and actions:
  - **BRN-10 briefing.** It tied the $10k shadow-tool cost to the central model only, while the math charges it under every model. The reviewer's hub total of $8,180k leaves out hub-and-spoke's $50k shortfall in quarters 7 and 8.
    - Fixed: the briefing now says the cost applies under any model, and that the switching charge is taken on the value delivered before costs.
    - With that reading, its figures reconcile with both math modules: $8,180k − $50k = $8,130k, and $7,980k − $50k = $7,930k.
  - **BRN-10 option D.** It now says "in quarter 5" (the reviewer read "when the sixth unit joins" as a later quarter).
  - **BR-22 (then BR-20).** It compared confirmed value on live uses with claimed value on pilots as one ratio, and gave no goals to answer against.
    - Fixed: the packet now gives the board's January goals ($1,000k confirmed value; underwriting data ready within two years).
    - The 30% ratio is gone, and the checklist treats the pilots' claims as unconfirmed.
  - **BR-21 (then BR-19).** The checklist now says "of the change budget".
  - **BR-24 (then BR-22).** The packet now gives the team's throughput (about 30 items a quarter), so the "dates from throughput" line can be reached.
  - **Answered, no change:**
    - BR-11-04 option A names its method alongside the set.
    - BRN-11-06's saving is shown in the explanation, not the stem.
    - BR-23's (then BR-21's) success measure is the learner's design.
