# Role-play patterns and source tiers (Nov 29, 2026)

## Patterns seen in live role-play runs (Nov 28 to 29, Measured)

1. Personas remarked on the learner's moves ("Fair question", "that's a real offer", "Thank you for being plain").
2. Personas refused fair, direct questions about a private fact until the learner offered something.
3. The scorer listed facts as uncovered that the learner had said first.

## Fixes

- Patterns 1 and 2: `NO_VERDICT` in `sims-roleplay.js`, shared by every role-play. A second model (Sonnet) reviewed a first draft and found three gaps (Inferred, from reading): the ban covered only the opening of a reply; "answer plainly" could override the rule that a blunt or hostile question earns nothing; and a broad question could release every private fact. Its proposed line was adopted as written: no remarks on the leader's moves anywhere in a reply; a civil, direct question about a private fact gets that fact in the next reply, one fact at a time; blunt or hostile questions still earn nothing; facts not asked about are never volunteered or listed.
- Pattern 3: study-kit PR #7 adds the scorer option `learnerSaidFirst` (v0.2.4). Blast Radius turns it on after Kristen merges the PR and creates the `v0.2.4` tag; until then this app stays on v0.2.2, since `vendor/study-kit/` is copied only from a tag.

Untested: the live effect of both fixes. Settled by reruns of one role-play per lane plus BRL-6 and BRL-8.

## Sources opened Nov 29

| Source | Where used | Result | Tier now |
|---|---|---|---|
| Wikipedia, Brooks's law | `content/delivery.js` ed lesson | Matches the text | Read |
| BLOG@CACM, The Mythical Brooks Law | same | Content matches; the page as opened shows no byline, so the text no longer names Bertrand Meyer | Read (author unconfirmed) |
| Federal Reserve SR 26-2 | `content/dpv.js` | Date, issuers and SR 11-7 replacement match; it also replaces SR 21-8; it says "risk-based", tailored to model risk profile and size and complexity, and does not say "materiality". Text corrected | Read |
| FinOps Foundation, Unit Economics | `content/economics.js` | Matches (marginal cost and, where feasible, marginal revenue) | Read |

Still Relayed (the fetch approvals went unanswered Nov 29): Claude pricing and prompt-engineering pages (`content/economics.js`), McKinsey and Datos Insights (`content/opmodel.js`), ISO 27001, NSF certification cycle and the SEC Gerding statement (`content/risk.js`).
