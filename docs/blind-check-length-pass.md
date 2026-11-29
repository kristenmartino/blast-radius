# Length pass and blind check (Nov 29, 2026)

## Why
The answer-length rule (`tools/length-check.js`: key at most 1.3× the longest distractor, and strictly the longest option in at most 30% of items) has applied to new items since Phase 3a. The older sets were never brought under it. Measured before this pass:

| Set | Items | Key strictly longest | Over 1.3× |
|---|---|---|---|
| OM-01..12 | 12 | 9 (75%) | 8 |
| EC-01..14 | 14 | 9 (64%) | 8 |
| AS-01..12 | 12 | 10 (83%) | 9 |
| BRN-1..4 | 28 | 28 (100%) | 26 |

## What changed
- Wrong options were lengthened, most with a plausible reason, so they read as real choices. Long keys lost padding words. No key changed meaning or position. No id changed.
- Two first-draft edits were reverted because they drifted from the cited source: OM-02's key keeps the fact sheet's "mitigating", and AS-06's "Poor data quality" stays as Gartner listed it. To make up the length, AS-06's key became "Too much user demand".
- `tools/length-check.js` now loads the operating-model module (OM items were missing from it) and checks every item by default.

## After (Measured)
- All 236 items: key strictly longest in 26 (11%); none over 1.3×.
- The 66 older items: strictly longest in 9 (14%); none over 1.3×. Per set: OM 2 of 12, EC-01..14 3 of 14, AS-01..12 1 of 12, BRN-1 1 of 6, BRN-2 0 of 6, BRN-3 1 of 8, BRN-4 1 of 8.

## Blind check
A second model (Sonnet) answered the 66 reworded items from stems and options alone, then read the keys and explanations. It matched 66 of 66. Its flags and what was done:

| Item | Flag | Action |
|---|---|---|
| BRN-2-04 | Why-not D printed "rises by $-4,426.80" (pre-existing sign error) | New value `over150 = pay150 − act4` in both math modules; now prints $4,426.80 (Measured, rendered) |
| EC-04 | Reworded C ("staff costs are the largest line") made it nearly as good as the key | C reverted to "Whether headcount is included"; D and A lengthened instead |
| EC-02 | Reworded C no longer fit its why-not | C reverted to "The vendor’s discount"; A and D lengthened instead |
| BRN-3-03 | B ("with a completion deadline and a quiz") sounded rigorous; why-not says generic courses | B now "The vendor’s generic e-learning course, assigned … with a completion deadline" |
| BRN-1-01 | A’s new hiring claim had no rebuttal | Why-not A adds "{{crmRight}} seats already leave room for modest hiring" |
| BRN-4-04 | A’s model-quality argument had no rebuttal | Why-not A adds that procurement and security check data use and terms and the team advises on model quality |
| OM-08 | Why-not A too thin for the reworded option | Firmer why-not |
| AS-11 | A reads as respectable | Why-not A adds "wages are paid either way, so no cash left a budget" |
| BRN-4-06 | Why-not C ("half the team for twice as long") did not match the option | Reworded to part-time work stretching the build past {{iq.claimsWeeks}} weeks |
| EC-05 | D half true for EC2 Instance Savings Plans (pre-existing) | D now "A specific instance size in one region only" |
| BRN-4-02, BRN-4-04 | 24 pod-weeks not in the stem | No change: the run briefing states it; the export showed stems only |
| BRN-3-07 | Weekly users not in the stem | No change: the step's `updateIf` line shows it in the app; the export left it out |

The later edits (EC-02, EC-04, BRN-3-03 and the why-not lines) were not re-checked blind. Status: Untested by a second model; they restore or narrow wording the reviewer had already accepted or suggested.
