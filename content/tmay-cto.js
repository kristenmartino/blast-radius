// Tell me about yourself, CTO version. Uses the same five beats as the CIO-family version, with its own stressed beats and budgets
// (content/tmay.js; bank text is never copied in) with a close for each of the six CTO-lane titles. Built hidden; shown since Kristen approved its stressed beats (Nov 29).
'use strict';
const BASE = require('./tmay.js'), TL = require('../math/numbers.js').compute().tmL.cto, STRESS = [2, 4];
module.exports = {
  id: 'tmay-cto', lane: 'cto', status: 'Draft', pendingOk: false, forRoles: 'engineering-leadership roles',
  // Stressed beats approved by Kristen Nov 29 (beats 3 and 5); budgets from math/numbers.js (N.tmL.cto), checked in Python.
  bankUrl: BASE.bankUrl, bankVersion: BASE.bankVersion, targetSec: BASE.targetSec, cutSec: BASE.cutSec,
  beats: BASE.beats.map((b, i) => ({ n: b.n, cue: b.cue, job: b.job, stressed: STRESS.includes(i), lo: TL.lo[i], hi: TL.hi[i] })),
  cut30: 'One sentence covering beats 1 and 2, one sentence of beat 3, then beat 5 in full.',
  openers: [
    { q: 'Tell me about yourself.', use: 'All five beats in order, then the close for the role.' },
    { q: 'Walk me through what you have built.', use: 'Beat 3, then beat 5, then the close.' },
    { q: 'Give me the short version.', use: 'The 30-second cut.' },
    { q: 'What have you been doing since RealPage?', use: 'Start at beat 5, then link back to beat 4 in one line.' }
  ],
  closes: [
    { role: 'CTO', text: 'Close by naming the technology bet this company has to get right and the first measure you would put in front of the board.' },
    { role: 'VP Engineering', text: 'Close by naming the teams you would lead, how you would know delivery is improving, and the first thing you would change.' },
    { role: 'Head of Technology', text: 'Close by naming the systems the business depends on most and the first risk you would take off the table.' },
    { role: 'Director of Engineering', text: 'Close by naming the teams you would run, the delivery measure you would track, and the first problem you would fix with them.' },
    { role: 'Head of Platform Engineering', text: 'Close by naming the work the platform would take off product teams first and how you would know they want to use it.' },
    { role: 'Chief Architect', text: 'Close by naming the decision you would want recorded first and how you would keep architecture decisions moving without a bottleneck.' }
  ]
};
