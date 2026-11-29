// Shared module (Phase 5a): Board and executive communication. Six lessons and twelve keyed checks (two per lesson).
// Blast Radius owns this module for the C-suite series (claude/c-suite-series-plan.md); other apps link to it.
// Draft until Kristen reviews. Tiers: Read (page opened), Relayed (search-result text, page not opened), Inferred
// (general practice or arithmetic on invented figures). Every figure comes from math/numbers.js (N.bd).
// Pages opened Nov 28: G20/OECD Principles of Corporate Governance 2023, chapter V. Earlier pages reused: SEC Corporation
// Finance (Item 106, Nov 24), NIST CSF 2.0 (Nov 25), Amazon 2016 letter (Nov 24).
'use strict';
const { compute, flat, fill } = require('../math/numbers.js');
const F = flat(compute()), t = x => fill(x, F);
const SRC = {
  oecd: ['OECD, G20/OECD Principles of Corporate Governance 2023, Chapter V: The responsibilities of the board', 'https://www.oecd.org/en/publications/g20-oecd-principles-of-corporate-governance-2023_ed750b30-en/full-report/component-8.html', 'Read'],
  sec: ['SEC Division of Corporation Finance, Cybersecurity Risk Management, Strategy, Governance, and Incident Disclosure', 'https://www.sec.gov/corpfin/cybersecurity', 'Read'],
  csf: ['NIST, The NIST Cybersecurity Framework (CSF) 2.0, CSWP 29 (February 26, 2024)', 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf', 'Read'],
  bezos: ['Amazon, 2016 Letter to Shareholders', 'https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders', 'Read']
};
const ALL = ['director', 'vp', 'c-level'];
const lessons = [
  { id: 'bd-1', title: 'Oversight and management: what the board needs from you', levels: ALL,
    body: [
      'The G20/OECD Principles list the board’s key functions: reviewing and guiding corporate strategy, major plans of action, annual budgets and business plans, and overseeing major capital expenditures, acquisitions and divestitures; reviewing and assessing risk management policies and procedures, including digital security; monitoring the effectiveness of governance practices; and selecting, overseeing and monitoring key executives. Board members should act on a fully informed basis, and should have access to accurate, relevant and timely information (Read, OECD Principles 2023, chapter V).',
      'The Principles also say the board keeps final responsibility for oversight of the risk management system and should make sure there is appropriate oversight by senior management. For a US public company, Item 106 of Regulation S-K requires disclosure of the board’s oversight of cybersecurity risk and management’s role in assessing and managing it (Read, OECD Principles 2023; Read, SEC Corporation Finance).',
      'So the board oversees and management runs. Bring the board what it needs to oversee: the direction and the big investments, the largest risks and how they are trending, and the decisions that are theirs. Leave out how the work is done unless they ask. A technology leader who briefs the board like a steering committee pulls it into management and leaves its real questions unanswered. (Inferred.)'
    ],
    sources: [SRC.oecd, SRC.sec] },
  { id: 'bd-2', title: 'The strategy one-pager', levels: ['vp', 'c-level'],
    body: [
      'One page, five parts: where we are (two or three facts with numbers), where we are going and why (the business result), the three or four bets that get us there with what each costs, what we will stop doing, and the risks and how we will know early that a bet is failing. If a bet cannot be stated in a line with its cost and its measure, it is not ready for the board. (Inferred.)',
      'Bezos’s 2016 letter separates reversible decisions, which can be made quickly with about 70% of the information you wish you had, from those that need a heavier process (Read, Amazon, 2016 Letter to Shareholders). Use the same split on the page: say which bets can be reversed cheaply and which commit the company for years, and ask the board to spend its time on the second kind. (Inferred.)',
      'Write the stop list as carefully as the bets. A strategy that adds work and drops nothing is a wish list, and the board will read it as one. (Inferred.)'
    ],
    sources: [SRC.bezos] },
  { id: 'bd-3', title: 'The quarterly board update', levels: ALL,
    body: [
      'NIST CSF 2.0 lists oversight (GV.OV) as a Govern category: the results of risk activities are used to inform, improve and adjust the risk strategy (Read, NIST CSF 2.0). A quarterly update is how that loop reaches the board.',
      t('Keep the same five to seven measures every quarter, each as a trend against its target, so the board can see direction without relearning the page. Report money against plan to date. Example (invented): spend to date {{$bd.ytdSpend}}k against a plan of {{$bd.ytdPlan}}k ({{bd.ytdPct}}%), with one line on why and what happens next. (Inferred.)'),
      'Then the decisions you are asking for, each with its options, your recommendation and what happens if they do not decide. End with the risks that changed since last quarter. A page of green status lights tells the board nothing; a measure that got worse, with its cause and fix, tells them you are in control. (Inferred.)'
    ],
    sources: [SRC.csf] },
  { id: 'bd-4', title: 'Briefing the board on an outage or incident', levels: ALL,
    body: [
      'Brief early and in stages: a short first note when the incident is confirmed, then updates at set times, then a full review. Each update says what happened, what customers and the business feel, what is being done, what is not yet known, the next decision and when the next update comes. Say what you do not know; an early claim that has to be withdrawn costs more trust than the incident. Lessons rk-2 and rk-3 cover running the response and the disclosure clocks. (Inferred.)',
      'For a US public company, a cybersecurity incident judged material is disclosed on Form 8-K, and the board’s oversight of cybersecurity risk is described each year under Item 106 (Read, SEC Corporation Finance). Ask counsel early who decides materiality and on what facts. (Inferred.)',
      'After the incident, bring the board the cause, the cost, the decisions taken under pressure and why, and the two or three changes that stop a repeat, each with an owner and a date. Do not bring a list of forty actions. (Inferred.)'
    ],
    sources: [SRC.sec] },
  { id: 'bd-5', title: 'Budget defense', levels: ['vp', 'c-level'],
    body: [
      t('Split the budget into run (keeping today’s systems working) and change (new work), because a cut lands very differently on each. Example (invented, $k): a {{$bd.bud}}k budget is {{bd.runPct}}% run ({{$bd.run}}k) and {{$bd.chg}}k change. A 20% cut is {{$bd.cut}}k. Run costs are mostly contracts and people keeping systems up, so if the whole cut comes out of change, {{bd.chgCutPct}}% of all new work stops and {{$bd.chgLeft}}k remains. (Inferred.)'),
      'Defend with options, not refusals: show what each level of cut stops, which risks rise and who would accept them, and where real savings exist (duplicate tools, idle licences, renegotiated contracts). Lesson ec-2 covers how cuts read differently as operating and capital spend. (Inferred.)',
      'The board decides the level. Your job is to make the trade visible, recommend one option, and record what was accepted. (Inferred.)'
    ],
    sources: [] },
  { id: 'bd-6', title: 'Hard board questions', levels: ['vp', 'c-level'],
    body: [
      '“Are we secure?” Nobody is fully secure; give the trend on the largest risks, the biggest remaining gap and the plan and date for it. “Are we behind on AI?” Compare against your own goals: what is live, what it measurably returns, what is stopped and why, and what you would do with more money. “Why did spend rise faster than revenue?” Show unit cost (cost per order, per customer, per transaction) alongside the total, and what drove each. (Inferred.)',
      'Answer in one or two sentences first, then the evidence. If you do not know, say so and say when you will come back. Never guess a number to a board; a wrong figure in the minutes is hard to retract. (Inferred.)',
      'Prepare for these before every meeting: write the question, a two-sentence answer and the one chart that backs it. The Principles say board members should have access to accurate, relevant and timely information; a prepared answer is how you supply it (Read, OECD Principles 2023, V.F; the preparation advice is Inferred).'
    ],
    sources: [SRC.oecd] }
];
const checks = [
  { id: 'BD-01', lesson: 'bd-1', levels: ALL,
    stem: 'Which of these is a board function under the G20/OECD Principles, rather than a management one?',
    options: ['Reviewing and assessing risk management policies and procedures', 'Choosing which cloud region each application runs in', 'Approving each change request before it goes to production', 'Setting the order of items in the engineering backlog each sprint'],
    answer: 0, why: 'The Principles list reviewing and assessing risk management policies and procedures among the board’s key functions; the other options are management work.',
    whyNot: { 1: 'An operating choice that management makes.', 2: 'Change approval is an operating control run by management.', 3: 'Backlog order is a delivery decision.' } },
  { id: 'BD-02', lesson: 'bd-1', levels: ['vp', 'c-level'],
    stem: 'A director asks you to walk the board through the sprint plan for the ERP program. What do you do?',
    options: ['Walk through the sprint plan in full, since a director asked for it at the meeting', 'Offer the decisions, risks and trend; give delivery detail to that director', 'Decline to discuss the program at board level at all', 'Ask the program manager to present the full sprint plan instead'],
    answer: 1, why: 'The board oversees; it needs the decisions, the risks and the direction. Delivery detail can go to the director who wants it without turning the board into a steering committee.',
    whyNot: { 0: 'This pulls the board into management and uses its time on detail.', 2: 'The program is a major investment the board oversees; refusing is wrong.', 3: 'A different presenter does not fix the level of detail.' } },
  { id: 'BD-03', lesson: 'bd-2', levels: ['vp', 'c-level'],
    stem: 'Your strategy page lists five new bets and nothing the team will stop. What is wrong with it?',
    options: ['Five bets are too few for a technology strategy', 'With no stop list, it adds work with no trade: a wish list', 'Strategy pages should not mention bets at all', 'Nothing is wrong with it; stopping work belongs in the budget instead'],
    answer: 1, why: 'A strategy that adds work and drops nothing shows no trade-off; the stop list is what makes the bets believable.',
    whyNot: { 0: 'Three or four bets are easier to fund and follow than five.', 2: 'Bets with costs and measures are the core of the page.', 3: 'Stopping work is a strategy choice, not only a budget line.' } },
  { id: 'BD-04', lesson: 'bd-2', levels: ['vp', 'c-level'],
    stem: 'Which bets should the board spend most of its time on?',
    options: ['The cheapest bets, because they are the quickest to approve', 'The bets that commit the company for years and are costly to reverse', 'Every bet equally, so that no single area of the strategy is neglected', 'The bets the technology team is most excited about this year'],
    answer: 1, why: 'Reversible decisions can move fast with less information; the board’s time is best spent on commitments that are hard to undo.',
    whyNot: { 0: 'Cheap, reversible bets need the least board time.', 2: 'Equal time wastes the board on decisions that can be reversed.', 3: 'Enthusiasm is not a reason for board attention.' } },
  { id: 'BD-05', lesson: 'bd-3', levels: ALL,
    stem: 'Last quarter you showed seven measures; this quarter you want to show seven different ones. What should you do?',
    options: ['Show the new seven; fresh measures keep the board engaged', 'Keep the same measures as trends; change one only with a stated reason', 'Show all fourteen measures so that nothing is lost between the quarters', 'Drop measures and show status colours for each program instead'],
    answer: 1, why: 'A fixed set shown as trends lets the board see direction; changing the set each quarter hides it.',
    whyNot: { 0: 'New measures each quarter make trends impossible to read.', 2: 'Fourteen measures bury the ones that matter.', 3: 'Status colours say less than a measure against its target.' } },
  { id: 'BD-06', lesson: 'bd-3', levels: ALL,
    stem: 'One measure got worse this quarter. How should the update handle it?',
    options: ['Leave it out this quarter and report it once it recovers', 'Show it with its cause, the fix, its owner and the date', 'Average it with the other measures so the overall picture stays green', 'Move it to an appendix the board is unlikely to read'],
    answer: 1, why: 'A measure that got worse, with its cause and fix, shows control; hiding it costs trust when it surfaces.',
    whyNot: { 0: 'Dropping a bad measure breaks the trend and the board’s trust.', 2: 'Averaging hides the problem.', 3: 'An appendix nobody reads is hiding with extra steps.' } },
  { id: 'BD-07', lesson: 'bd-4', levels: ALL,
    stem: 'Two hours into an outage, the chair asks whether customer data was taken. You do not know yet. What do you say?',
    options: ['No, to keep the board calm while the team investigates', 'Not known yet; here is what we are doing and when you will hear next', 'Yes, to be safe, so that nobody can say we played it down later', 'Say nothing until the investigation is complete, however long that takes'],
    answer: 1, why: 'Say what is known, what is not, what is being done and when the next update comes; claim nothing unverified.',
    whyNot: { 0: 'A false reassurance that is later withdrawn costs more trust than the outage.', 2: 'Claiming a loss you have not found is also unverified and can trigger needless action.', 3: 'Silence leaves the board unable to oversee.' } },
  { id: 'BD-08', lesson: 'bd-4', levels: ['vp', 'c-level'],
    stem: 'After the incident, what does the board most need in the review?',
    options: ['The full timeline of every action taken, minute by minute', 'Cause, cost, decisions under pressure and a few owned, dated fixes', 'A list of all forty follow-up actions from the team’s retrospective', 'Assurance that the same incident cannot happen again'],
    answer: 1, why: 'The board needs the cause, the cost, why the hard calls were made and the few changes that stop a repeat, each owned and dated.',
    whyNot: { 0: 'Minute-by-minute detail is for the team’s review.', 2: 'Forty actions hide the ones that matter.', 3: 'No one can promise that; it would be a claim to retract later.' } },
  { id: 'BD-09', lesson: 'bd-5', levels: ['vp', 'c-level'],
    stem: t('The CFO asks for a 20% cut on a {{$bd.bud}}k budget that is {{bd.runPct}}% run. If it all comes from change, how much new work stops?'),
    options: ['20% of change work, the same share as the cut', t('{{bd.chgCutPct}}% of change work'), t('{{bd.runPct}}% of change work'), t('{{bd.chgLeftPct}}% of change work')],
    answer: 1, why: t('Change is {{$bd.chg}}k; a {{$bd.cut}}k cut from it stops {{bd.chgCutPct}}% of new work and leaves {{$bd.chgLeft}}k.'),
    whyNot: { 0: 'The cut is 20% of the whole budget, but change is only part of it.', 2: 'That is the run share of the budget, not the cut.', 3: 'That is the share of change work left, not the share stopped.' } },
  { id: 'BD-10', lesson: 'bd-5', levels: ['vp', 'c-level'],
    stem: 'What is the strongest way to answer a budget cut request at the board?',
    options: ['Refuse it, and explain that technology is already underfunded today', 'Options: what each cut stops, which risks rise, who accepts them', 'Cut every team by the same percentage so that it feels fair', 'Accept it and decide later which projects to stop'],
    answer: 1, why: 'Options make the trade visible; the board decides the level and records the risk it accepts.',
    whyNot: { 0: 'A refusal ends the conversation without showing the trade.', 2: 'An even cut ignores where it does the least damage.', 3: 'Accepting without the trade leaves the board unaware of what it chose.' } },
  { id: 'BD-11', lesson: 'bd-6', levels: ['vp', 'c-level'],
    stem: 'A director asks, “Are we behind on AI?” Which answer fits the board best?',
    options: ['Yes; every competitor has announced an AI strategy this year', 'Against our goals: what is live, what it returns, what we stopped', 'No; we have more AI pilots running than any company in the sector', 'It depends on how one defines AI, which is a hard question in itself'],
    answer: 1, why: 'Answer against the company’s own goals with measured value, not headlines or pilot counts.',
    whyNot: { 0: 'Announcements are not results; this answers a different question.', 2: 'A pilot count measures activity, not value.', 3: 'Evasion leaves the board without an answer.' } },
  { id: 'BD-12', lesson: 'bd-6', levels: ALL,
    stem: 'A director asks for a figure you do not have to hand. What do you do?',
    options: ['Give your best estimate so that the discussion keeps on moving', 'Say you do not have it and commit to a time you will send it', 'Ask a colleague in the room to guess the figure for you', 'Change the subject to a figure that you do have'],
    answer: 1, why: 'A guessed number can end up in the minutes; say you will come back, and do.',
    whyNot: { 0: 'An estimate in the minutes is hard to retract if it is wrong.', 2: 'A colleague’s guess is still a guess.', 3: 'Avoiding the question costs trust.' } }
];
const { place } = require('./place.js');
const POS = [0, 3, 2, 1, 3, 0, 2, 1, 1, 3, 0, 2];
checks.forEach((c, i) => place(c, POS[i]));
for (const x of lessons.concat(checks)) if (x.status === undefined) x.status = 'Draft';
module.exports = { lessons, checks };
