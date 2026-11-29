# Case interview: nobody trusts the numbers

A case interview for a Chief Data Officer role. The interviewer plays the CFO of Ellery Retail (fictional). Answer in writing. The company and figures are invented.

## Packet

### The question

> "Last quarter's board pack showed three different revenue numbers: Finance ${{cs.fin}}M, Sales ${{cs.sal}}M and the BI dashboard ${{cs.bi}}M. The board asked which is right. Nobody trusts our numbers. What do you do?"

### What you know

- Finance reports recognized revenue; Sales reports bookings; the BI dashboard counts billed revenue.
- Nobody owns the definition of revenue in the data platform.

### Task

Hand back one answer.

1. Answer the CFO in under 300 words: why the numbers differ, what you would do in the first 30 days, and how the board will know the problem is fixed.

Planted: three definitions with no owner; a gap of more than 4% between two of them; a board that needs one certified number.

## Key

### Figures

- Sales is ${{cs.salGap}}M ({{cs.salGapPct}}%) above Finance; BI is ${{cs.biGap}}M above Finance.

## Model answer

### Stage 1

The three numbers measure different things: Finance reports recognized revenue, Sales reports bookings, and the dashboard counts billed revenue. All three can be correct; the failure is that nobody owns the definition and the board pack mixes them. Sales runs ${{cs.salGap}}M ({{cs.salGapPct}}%) above Finance, which is the gap the board noticed. In 30 days I would name Finance as the owner of the revenue definition for the board, publish the three definitions side by side with when each is used, certify one dataset for recognized revenue, and add an automated check that the board figure reconciles to the ledger before the pack goes out. The board will know it is fixed when every revenue figure in the pack carries its definition and source, and corrections after publication drop to zero.

## Grading notes

- Explains that the definitions differ (recognized, bookings, billed).
- Names one owner and one certified number for the board.
- Adds a reconciliation check and a measure of success.
- Stays under 300 words.
