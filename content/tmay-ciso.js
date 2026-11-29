// Tell me about yourself, CISO version. Uses the same five beats as the CIO-family version, with its own stressed beats and budgets
// (content/tmay.js; bank text is never copied in) with a close for each of the five CISO-lane titles. Built hidden; shown since Kristen approved its stressed beats (Nov 29).
'use strict';
const BASE = require('./tmay.js'), TL = require('../math/numbers.js').compute().tmL.ciso, STRESS = [3, 2];
module.exports = {
  id: 'tmay-ciso', lane: 'ciso', status: 'Draft', pendingOk: false, forRoles: 'security-leadership roles',
  // Stressed beats approved by Kristen Nov 29 (beats 3 and 4); budgets from math/numbers.js (N.tmL.ciso), checked in Python.
  bankUrl: BASE.bankUrl, bankVersion: BASE.bankVersion, targetSec: BASE.targetSec, cutSec: BASE.cutSec,
  beats: BASE.beats.map((b, i) => ({ n: b.n, cue: b.cue, job: b.job, stressed: STRESS.includes(i), lo: TL.lo[i], hi: TL.hi[i] })),
  cut30: 'One sentence covering beats 1 and 2, then beat 4 in full, then one sentence of beat 5.',
  openers: [
    { q: 'Tell me about yourself.', use: 'All five beats in order, then the close for the role.' },
    { q: 'Walk me through the systems you have owned.', use: 'Beat 4 in full, then beat 3 in one line, then the close.' },
    { q: 'Give me the short version.', use: 'The 30-second cut.' },
    { q: 'What have you been doing since RealPage?', use: 'Start at beat 5, then link back to beat 4 in one line.' }
  ],
  closes: [
    { role: 'CISO', text: 'Close by naming the risk this company most needs reduced, the measure you would report to the board on it, and who owns it with you.' },
    { role: 'VP Information Security', text: 'Close by naming the program gaps you would close first, how you would fund them, and the measure that would show they are closing.' },
    { role: 'Head of Security', text: 'Close by naming the systems and data the business depends on most and the first exposure you would take off the table.' },
    { role: 'Director of Security Operations', text: 'Close by naming how quickly the team detects and contains incidents today and the first change you would make to shorten both.' },
    { role: 'Director of Governance, Risk and Compliance', text: 'Close by naming the controls and audits you would own, how you would keep exceptions from expiring unseen, and the first report you would give leadership.' }
  ]
};
