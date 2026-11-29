// Tell me about yourself, AI leadership version (Phase 5b). Uses the same five beats and budgets as the CIO-family version
// (content/tmay.js; bank text is never copied in) with a close for each of the seven AI leadership titles. Built hidden: pendingOk,
// because the stressed beats for AI leadership roles need Kristen's OK before the screen is shown (as for the other lanes).
'use strict';
module.exports = {
  id: 'tmay-ai', lane: 'ai-leadership', status: 'Draft', pendingOk: true,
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
