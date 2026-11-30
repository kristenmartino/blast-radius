# TMAY lane versions and persona lines (Nov 29, 2026)

Kristen approved all six recommendations Nov 29 ("approve all"). This branch carries items 1 and 2.

## 1. TMAY stressed beats per lane (all five versions now shown, still Draft)
| Lane | Stressed beats | Budgets lo / hi (s), beats 1–5 |
|---|---|---|
| CIO | 3 IBM, 4 RealPage (unchanged) | 9/9/12/18/11 · 12/11/15/23/14 |
| Data leadership | 1 Towers Watson, 2 Greyhound | 14/14/8/12/11 · 18/17/10/16/14 |
| AI leadership | 3 IBM, 5 Your own business | 9/9/12/12/17 · 12/11/15/15/21 |
| CTO | 3 IBM, 5 Your own business | 9/9/12/12/17 · 12/11/15/15/21 |
| CISO | 3 IBM, 4 RealPage | 9/9/12/18/11 · 12/11/15/23/14 |

- Budgets: each beat's share of 60 and 75 seconds by the word count of its Story Bank paragraph (20, 19, 17, 26, 24), stressed beats weighted 1.5. Computed in `math/numbers.js` (`N.tmL`) and `math/numbers.py`; JS = Python (1,450 values, Measured). Sums are within one second of 60 and 75 (rounding).
- Each lane version now has a 30-second cut and opener cues of its own, a screen at `#tmay-<lane>` and a row in its lane. `build.js` checks five beats, two stressed, sums and the new fields for all five.

### Second-model read (Sonnet)
It added the budgets (all within ±1) and found every opener cue fits its question. Its other flags, and why nothing changed:
- "Stressed beats do not get the most time per word": it counted words in the beat descriptions; the budgets use the Story Bank paragraph word counts, where each stressed beat gets 1.5× its share by construction.
- "The CIO and CISO 30-second cuts leave out beat 3": the CIO cut was approved earlier as written; the CISO cut copies it. Data, AI and CTO cuts keep one stressed beat in full and shorten the other, as a 30-second cut must.
- Beat 4's wording: reworded Nov 29 on Kristen's "yes" to "Land your ownership of billing and order-to-cash, working across business and engineering teams" (the old line's "priorities" had no verb). "One line" vs "one sentence" left as is.

## 2. Direct-question line (BRL-9, BRL-16)
- BRL-9 persona adds: "If asked directly what the prospect needs for its launch, say plainly which feature it is."
- BRL-16 persona adds: "If asked directly what you have promised your own team, or why the date matters to you, say what you told them."
- Live reruns: see the status doc.

## Checks (Measured)
`node test.js` 1,455/1,455 on 5 runs (new: each lane's TMAY row, route, five beats, the expected stressed cues and budget sums; screens at 360/390/414 px in light and dark).
