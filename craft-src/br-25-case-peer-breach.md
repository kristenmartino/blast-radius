# Case interview: after a peer's breach

A case interview for a CISO role. The interviewer plays the chair of the audit committee at Danforth Logistics (fictional). Answer in writing. The company and figures are invented.

## Packet

### The question

> "A competitor was breached last week through an unpatched VPN appliance. The board wants to know: could that happen to us, and what will you change?"

### What you know

- {{cs.kevOpen}} internet-facing vulnerabilities on CISA's Known Exploited Vulnerabilities list are open past your {{cs.kevDays}}-day target, one of them on your VPN.
- {{cs.adminMfaPct}}% of {{cs.admins}} admin accounts use phishing-resistant MFA; {{cs.adminGap}} do not.

### Task

Hand back one answer.

1. Answer the chair in under 250 words: whether it could happen here, what you are doing this week, what you will change in the program, and what you will report next quarter.

Planted: a known-exploited vulnerability on your own VPN; admin accounts without phishing-resistant MFA; a board asking for reassurance you cannot give in full.

## Key

### Figures

- {{cs.kevOpen}} known-exploited internet-facing vulnerabilities past the {{cs.kevDays}}-day target; {{cs.adminGap}} of {{cs.admins}} admins without phishing-resistant MFA.

## Model answer

### Stage 1

Yes, it could. We have {{cs.kevOpen}} internet-facing vulnerabilities on CISA's known-exploited list open past our {{cs.kevDays}}-day target, and one is on our VPN. This week we patch or isolate both, check the VPN's logs for signs of use, and move the {{cs.adminGap}} admin accounts without phishing-resistant MFA onto it. In the program, any known-exploited flaw on an internet-facing system gets an owner and a patch within 72 hours, or a documented exception with a compensating control and an end date, and I will report exceptions to you each quarter. Next quarter I will report the share of known-exploited flaws fixed in time and admin MFA coverage against target, with the trend.

## Grading notes

- Answers honestly that it could happen, citing the open VPN vulnerability.
- Gives this week's actions: patch or isolate, check logs, close the MFA gap.
- Changes the program (owner, time limit, exceptions) and says what it will report.
- Stays under 250 words.
