// Tell me about yourself, AI leadership version (Phase 5b). Uses the same five beats as the CIO-family version, with its own stressed beats and budgets
// (content/tmay.js; bank text is never copied in) with a close for each of the seven AI leadership titles. Built hidden; shown since Kristen approved its stressed beats (Nov 29).
'use strict';
const BASE = require('./tmay.js'), TL = require('../math/numbers.js').compute().tmL.ai, STRESS = [2, 4];
module.exports = {
  id: 'tmay-ai', lane: 'ai-leadership', status: 'Draft', pendingOk: false, forRoles: 'AI leadership roles',
  // Stressed beats approved by Kristen Nov 29 (beats 3 and 5); budgets from math/numbers.js (N.tmL.ai), checked in Python.
  bankUrl: BASE.bankUrl, bankVersion: BASE.bankVersion, targetSec: BASE.targetSec, cutSec: BASE.cutSec,
  beats: BASE.beats.map((b, i) => ({ n: b.n, cue: b.cue, job: b.job, stressed: STRESS.includes(i), lo: TL.lo[i], hi: TL.hi[i] })),
  cut30: 'One sentence covering beats 1 and 2, one sentence of beat 3, then beat 5 in full.',
  openers: [
    { q: 'Tell me about yourself.', use: 'All five beats in order, then the close for the role.' },
    { q: 'What have you built with AI?', use: 'Beat 5 in full, then beat 3 in one line, then the close.' },
    { q: 'Give me the short version.', use: 'The 30-second cut.' },
    { q: 'What have you been doing since RealPage?', use: 'Start at beat 5, then link back to beat 4 in one line.' }
  ],
  closes: [
    { role: 'Director of AI Enablement', text: 'Close by naming how many people use AI tools well today, the first group you would help next, and how you would measure it.' },
    { role: 'AI Program Lead', text: 'Close by naming the programs you would run first, the exit criteria you would set before each pilot, and when leadership would see results.' },
    { role: 'AI Governance Lead', text: 'Close by naming the inventory and policy you would put in place first, the highest-risk uses you would review, and who signs off.' },
    { role: 'Head of AI Transformation', text: 'Close by naming the two or three workflows you would change first, the measured value you would target, and how you would bring people along.' },
    { role: 'VP/SVP Enterprise AI', text: 'Close by naming the portfolio you would fund, what you would stop, and the measured value you would report to the executive team.' },
    { role: 'Head of AI', text: 'Close by naming the uses already working, the one you would scale next, and the risk you would keep under review.' },
    { role: 'Chief AI Officer (CAIO)', text: 'Close by naming the AI strategy’s two or three bets, how you would govern them, and what you would tell the board in your first quarter.' }
  ]
};
