# Role-play fixes, Nov 28, 2026: second-model read

Kristen approved items 1–5 of the role-play fix list on Nov 28 ("ok approve all as recommended"). Item 5 (BRL-9) is a live test first, with no text change unless the CEO keeps hiding the one-feature fact. Item 6 (Ask-Claude) is not built.

## Changes
1. Every persona ends with: "Be civil, but never say whether the leader's answer or plan is good, enough, or what you needed; respond only with your own facts, questions and position. When a plan meets your interests you may accept it, in terms of your own constraints." (The second sentence was added after the read below.)
2. Role-play overall score is the rounded mean of the rubric lines (`overall: 'mean'`, study-kit v0.2.2 option).
3. BRL-1 brief adds: "Last week you found that the order management contract auto-renews for three years unless notice is given within 15 days; the CFO has not been told."
4. BRL-13 rubric line 3: "Any exception, or the safe route that avoids one, names an owner and an end date, and any exception also names a compensating control." (Approved wording was "Any exception, or the route that avoids one, has an owner, a control and an end date"; changed after the read below.)

## Read (Claude Sonnet, given the old and new text, the persona rules and the rubric lines)
- Item 1: OK with a change. The sentence bans evaluative remarks, not acceptance, but a model might go flat and withhold a plain yes, and every role-play needs a close. Suggested allowing acceptance in the counterpart's own terms. **Applied.**
- Item 3: OK with a change. The brief now gives the fact, so the line tests acting on it (raising the notice date with the CFO at the right moment), not discovering it; that is the intended change. Suggested rewording the persona's private fact, since the learner now holds it. **Not applied:** the private fact is that she has not been told, so there is nothing for her to reveal early; the scorer still credits the learner for raising it.
- Item 4: OK with a change. "A control" is thin for a route with no exception; a scorer might mark a no-exception answer down for lacking a compensating control. Suggested tying the control to exceptions only. **Applied.**

## Tightened after the live reruns (Kristen: "proceed as you recommend", Nov 28, 14:18 ET)
Live reruns on 1795892556-e66d still showed praise for the learner's questions (all three BRL-9 runs) and one unearned fact offered in BRL-7. Item 1 now reads: "Be civil, but never say whether the leader's answer, question or plan is good, fair, enough, or what you needed; respond only with your own questions and position, and never volunteer a private fact the leader has not earned. When a plan meets your interests you may accept it." (commit 19e3fc6; live as 1795893563-5f8b.) Not sent back to the second model.

Reruns on 1795893563-5f8b: BRL-7 no praise and no unearned fact (lines 3, 4, 4, 1, overall 3, not reached, the same path that scored that way on Nov 27). BRL-9 one "Fair question"; the one-feature fact came on the third question, after the CEO said she did not have the feature detail, which contradicts her private fact. One run each.

## Not checked here
How live Claude behaves with the new persona line: settled by the live reruns recorded in `claude/blast-radius-status.md`.
