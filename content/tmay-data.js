// Tell me about yourself, data leadership version. Uses the same five beats as the CIO-family version, with its own stressed beats and budgets
// (content/tmay.js; bank text is never copied in) with a close for each of the six titles. Built hidden; shown since Kristen approved its stressed beats (Nov 29).
'use strict';
const BASE = require('./tmay.js'), TL = require('../math/numbers.js').compute().tmL.data, STRESS = [0, 1];
module.exports = {
  id: 'tmay-data', lane: 'data-leadership', status: 'Draft', pendingOk: false, forRoles: 'data roles',
  // Stressed beats approved by Kristen Nov 29 (beats 1 and 2); budgets from math/numbers.js (N.tmL.data), checked in Python.
  bankUrl: BASE.bankUrl, bankVersion: BASE.bankVersion, targetSec: BASE.targetSec, cutSec: BASE.cutSec,
  beats: BASE.beats.map((b, i) => ({ n: b.n, cue: b.cue, job: b.job, stressed: STRESS.includes(i), lo: TL.lo[i], hi: TL.hi[i] })),
  cut30: 'Beat 1 in full, one sentence of beat 2, then one sentence of beat 5.',
  openers: [
    { q: 'Tell me about yourself.', use: 'All five beats in order, then the close for the role.' },
    { q: 'Walk me through your work with data.', use: 'Beats 1 and 2 in full, then beat 5, then the close.' },
    { q: 'Give me the short version.', use: 'The 30-second cut.' },
    { q: 'What have you been doing since RealPage?', use: 'Start at beat 5, then link back to beat 4 in one line.' }
  ],
  closes: [
    { role: 'Chief Data Officer', text: 'Close by naming the data the board relies on, who owns it today, and the first decision you would take.' },
    { role: 'Chief Analytics Officer', text: 'Close by naming the decisions this company makes from analytics and how you would show the numbers can be trusted.' },
    { role: 'Chief Data Science Officer', text: 'Close by naming the models that would carry the most weight here and how you would keep each one honest after launch.' },
    { role: 'VP Data', text: 'Close by naming the data teams you would lead and the one platform or definition problem you would settle first.' },
    { role: 'Head of Data Science', text: 'Close by naming the first model or experiment you would take responsibility for and how you would measure it.' },
    { role: 'Director of Data Governance', text: 'Close by naming the owners and definitions you would put in place first and how you would keep teams using them.' }
  ]
};
