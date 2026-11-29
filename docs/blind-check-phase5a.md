# Phase 5a checks (Nov 28, 2026)

Scope: shared modules Board and executive communication (bd-1..6, BD-01..12), People and change (pc-1..6, PC-01..12) and Build, buy, partner and vendors (bv-1..6, BV-01..12); packets BR-17 (AI acceptable-use policy and model inventory) and BR-18 (quarterly board technology, data and AI briefing); role-plays BRL-15..17. Export: `node tools/export-blind-5a.js <dir>`.

## Sources opened for this phase (Read)
- G20/OECD Principles of Corporate Governance 2023, chapter V (board functions V.D, fully informed basis V.A, timely information V.F, final responsibility for the risk management system).
- Prosci, The Prosci ADKAR Model (the five elements, "a model for individual change", "sequential but not linear", earliest barrier point).
- ACMP, Standard for Change Management 2nd Edition process group study aid (the five process groups). This is ACMP's own study aid, not the full Standard.
- US Department of Labor WARN page (advance notice of qualified plant closings and mass layoffs). The thresholds are on 20 CFR 639, whose fetch needed approval while Kristen was away; they are left out and the lesson says they are counsel's call.
- NIST SP 800-161 Rev. 1 (update of November 1, 2024).
- Reused from earlier phases (opened then): SEC Corporation Finance (Item 106, Form 8-K), NIST CSF 2.0 (GV.OV, GV.SC), Amazon 2016 letter, Team Topologies key concepts, METR, Fowler, Hohpe, Microsoft EA guidance. New sentences citing them were compared with the earlier lessons' wording.

## Math
- 1,230 values, JS = Python (`math/check.js`), after the BR-17 merge-rule change too (Measured).
- BR-18's best set is found by checking every combination in both modules: J-1, J-2, J-4 ($1,450k, $1,670k of value); funding down a ranked list gives J-1, J-3, J-4, J-6 ($1,300k, $1,660k) and drops J-2, whose vendor support ends.

## Answer-length rule
- `node tools/length-check.js`: key strictly longest in 2 of 36 items (6%), none over 1.3× (first draft: 22 of 36, 61%; rebalanced before any review).

## Blind check (Claude Sonnet, no key)
- 36 of 36 keys agreed. Every lesson figure recomputed with no mismatch. It did not open the cited pages (answered from recall), so the source claims rest on the pages opened above.
- Flags and what was done:
  - BR-17 stage 1 checklist listed the vendors that may train without saying "on Confidential or Personal data" (A-09 trains on Public data; A-17 is Unknown on Internal data). Fixed: the checklist line now names the scope.
  - BR-17: merging A-11 (Confidential) into A-01 (Internal) left A-01 Low. Fixed: the rule now says a merged tool takes the most sensitive data of its entries, applied in both math modules; A-01 moves to Medium (High 5, Medium 9, Low 2).
  - BRL-17: rubric line 4 (what happens to the date) had no hidden fact behind it, and the no-personal-data term was in the facts but not the rubric. Fixed: her fourth hidden fact now says she would rather the signing slip and expects the Chief Data Officer to take the terms to the vendor; rubric line 3 names the personal-data term.
  - Answered, no change: pc-3's "sequential but not linear" is Prosci's own wording (page opened); pc-4's source is ACMP's study aid (labelled as such); bv-1's Fowler paraphrase matches the wording fact-checked in ts-1 (Phase 3b); bd-5, pc-2, bv-3, bv-4 cite no page because every paragraph is Inferred; BR-18 spend over plan is in the key (100.82%) and the model answer; BRL-15's unused-licence saving ($496,800) closes part of the CFO's gap by design.

## Blind recheck
- After the fixes, the same reviewer recounted BR-17 under the new merge rule from the table: High 5, Medium 9 (with A-01), Low 2, matching both math modules. It confirmed all four BRL-17 rubric lines are reachable from the hidden facts. (Its first recheck read the export from before the rebuild; the rewritten files were then confirmed and reread.)

## Fact check (Claude Sonnet)
- Opened 5 of 13 sources (OECD chapter V, Prosci ADKAR, ACMP study aid, DOL WARN, NIST SP 800-161r1); the other 8 fetches needed approval while Kristen was away and timed out. Those 8 were opened in earlier phases and the new sentences match the earlier lessons' wording; an independent reopening is Untested.
- Wrong: none.
- Overstated, fixed: bd-1 now says the board reviews and guides strategy, major plans of action, annual budgets and business plans, and oversees major capital expenditures, acquisitions and divestitures (was "directing"); board members should have access to accurate, relevant and timely information (the "ensure that they obtain" half dropped, in bd-1 and bd-6); final responsibility is for oversight of the risk management system, with appropriate oversight by senior management.
- Minor, fixed: PC-08's why-not no longer says the Standard is methodology-neutral (not on the page read); it now says the two work at different levels.
- Confirmed: pc-3 (Prosci wording), pc-4 (ACMP's five groups, in order), pc-6 (WARN, no thresholds), bv-5 (SP 800-161r1 abstract and date).
