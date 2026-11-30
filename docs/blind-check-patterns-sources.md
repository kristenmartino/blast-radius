# Role-play patterns and source tiers (Nov 29, 2026)

## Patterns seen in live role-play runs (Nov 28 to 29, Measured)

1. Personas remarked on the learner's moves ("Fair question", "that's a real offer", "Thank you for being plain").
2. Personas refused fair, direct questions about a private fact until the learner offered something.
3. The scorer listed facts as uncovered that the learner had said first.

## Fixes

- Patterns 1 and 2: `NO_VERDICT` in `sims-roleplay.js`, shared by every role-play. A second model (Sonnet) reviewed a first draft and found three gaps (Inferred, from reading): the ban covered only the opening of a reply; "answer plainly" could override the rule that a blunt or hostile question earns nothing; and a broad question could release every private fact. Its proposed line was adopted as written: no remarks on the leader's moves anywhere in a reply; a civil, direct question about a private fact gets that fact in the next reply, one fact at a time; blunt or hostile questions still earn nothing; facts not asked about are never volunteered or listed.
- Pattern 3: study-kit PR #7 adds the scorer option `learnerSaidFirst` (v0.2.4). Kristen merged it and created the tag `v0.2.4` at b8dcdd9 (Nov 29, checked with `git ls-remote`). Vendored here (study-kit.js byte-identical to the tag build) and turned on in the role-play config. `test.js` now reads the expected kit version from `vendor/study-kit/VERSION`.

Live checks (Measured from screenshots, not blind):
- BRL-9 on 1796000389-95f7, three messages, not scored: a direct question got the launch feature with no remark; a plain offer got no remark on the candor or the offer; a blunt question got a guarded answer and no private fact.
- BRL-6 on 1796002652-7c1a (v0.2.4, `learnerSaidFirst` on), scored: the leader stated the union consultation rule and HR's role first, and she agreed in words that repeat them. Uncovered listed only the two facts she stated unprompted by the leader (the CFO's 15% and managers briefing agents with retraining). Overall 3 of 4, not reached (no closing summary of who says what). The page does not show whether the scorer flagged the two facts or left them out itself. The saved score was then overwritten with an empty, newer entry (`sims` v30).

Untested: role-plays in the other lanes and BRL-8 under the new line and scorer.

## Sources opened Nov 29

| Source | Where used | Result | Tier now |
|---|---|---|---|
| Wikipedia, Brooks's law | `content/delivery.js` ed lesson | Matches the text | Read |
| BLOG@CACM, The Mythical Brooks Law | same | Content matches; the page as opened shows no byline, so the text no longer names Bertrand Meyer | Read (author unconfirmed) |
| Federal Reserve SR 26-2 | `content/dpv.js` | Date, issuers and SR 11-7 replacement match; it also replaces SR 21-8; it says "risk-based", tailored to model risk profile and size and complexity, and does not say "materiality". Text corrected | Read |
| FinOps Foundation, Unit Economics | `content/economics.js` | Matches (marginal cost and, where feasible, marginal revenue) | Read |

Opened later Nov 29 (Kristen: "approve"):

| Source | Where used | Result | Tier now |
|---|---|---|---|
| Claude API pricing (now platform.claude.com) | `content/economics.js` ec lesson | Per-million-token prices, 50% batch discount, cache reads at 0.1x base input on most models, and "these multipliers stack" all match | Read |
| McKinsey, Managing the forces of fragmentation | `content/opmodel.js` | Matches ("a central core of standard IT components and local layers") | Read |
| Datos Insights, Centralized and Federated IT Operating Models | same | Says "many insurers", text corrected from "insurers tend to" | Read |
| SEC, Gerding statement (May 21, 2024) | `content/risk.js` | Matches, and also covers incidents judged immaterial; text now says so and names Item 1.05 | Read |

Pasted by Kristen Nov 29 (21:13 ET), since the fetcher could not reach them:

| Source | Where used | Result | Tier now |
|---|---|---|---|
| Claude docs, Prompt engineering overview | `content/economics.js` ec-6 | The page no longer lists reasons to prompt engineer before fine-tuning. It says to start with success criteria, a way to test and a first draft prompt, and that latency and cost can sometimes be improved more easily by choosing a different model. Text replaced with that | Read |
| NSF, ISO/IEC 27001 page | `content/risk.js` rk-5 | Three-year cycle, audits each year, recertification in the third year: matches. Its description of the standard (meet each clause, continual improvement, increased trust among the benefits) now carries the first sentence | Read |
| ISO, ISO/IEC 27001:2022 | rk-5 | Kristen: the page costs money. Dropped as a source; the sentence it carried now rests on the NSF page | removed |

No Relayed sources remain in the app's lessons.
