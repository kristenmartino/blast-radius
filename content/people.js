// Shared module (Phase 5a): People and change. Six lessons and twelve keyed checks (two per lesson).
// Stands in for the People app's module until that app exists (claude/c-suite-series-plan.md). ADKAR and the ACMP Standard
// are taught without tying them to an exam (plan of record). Draft until Kristen reviews.
// Tiers: Read (page opened), Relayed (search-result text, page not opened), Inferred (general practice or arithmetic on
// invented figures). Every figure comes from math/numbers.js (N.pc).
// Pages opened Nov 28: Prosci, The Prosci ADKAR Model; ACMP, Standard for Change Management 2nd Edition process group study aid;
// US Department of Labor WARN page. Earlier pages reused: Team Topologies key concepts (Nov 24), METR (Nov 24).
'use strict';
const { compute, flat, fill } = require('../math/numbers.js');
const F = flat(compute()), t = x => fill(x, F);
const SRC = {
  tt: ['Team Topologies, Key Concepts', 'https://teamtopologies.com/key-concepts', 'Read'],
  adkar: ['Prosci, The Prosci ADKAR Model', 'https://www.prosci.com/methodology/adkar', 'Read'],
  acmp: ['ACMP, Standard for Change Management, 2nd Edition: process group study aid', 'https://cdn.ymaws.com/www.acmpglobal.org/resource/collection/DE1CC97B-CBBD-435B-B6C0-300FA4448786/2026-06-29_Standard_Study_Aid.pdf', 'Read'],
  metr: ['METR, Measuring the impact of early-2025 AI on experienced open-source developer productivity (July 10, 2025)', 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/', 'Read'],
  warn: ['US Department of Labor, Worker Adjustment and Retraining Notification (WARN) Act', 'https://www.dol.gov/agencies/eta/layoffs/warn', 'Read']
};
const ALL = ['director', 'vp', 'c-level'];
// Links out (Dec 1): Bench Strength owns the shared people and change module (claude/c-suite-series-plan.md). Route form
// #lesson-<id> and lesson ids chm1-1..5 Read in /home/claude/bench-strength (content/chm1.js, published-ids.json, origin/main
// 76c1ee9). The pairing follows Bench Strength's own links back (chm1-1 to pc-3 and pc-4, chm1-2 to pc-6, chm1-5 to pc-5).
const BS = 'https://claude.ai/artifact/NcnNXDQ9Q86Lppapc1VSUW';
const BSL = (id, title, note) => ({ title, url: BS + '#lesson-' + id, app: 'Bench Strength', note });
const lessons = [
  { id: 'pc-1', title: 'Org design for technology functions', levels: ALL,
    body: [
      'Team Topologies describes four team types (stream-aligned, platform, enabling and complicated-subsystem) and three ways teams interact (collaboration, X-as-a-Service and facilitation), and treats team cognitive load as a limit to design around. Lesson ed-3 covers these in depth (Read, Team Topologies key concepts).',
      t('Design the structure from the work: which streams of change the business needs, which shared platforms serve them, and where decisions should sit. Then count managers. Example (invented): {{pc.eng}} engineers need {{pc.mgr8}} first-line managers at a span of {{pc.span8}}, or {{pc.mgr6}} at a span of {{pc.span6}}: {{pc.mgrMore}} more managers, each a cost and a layer that decisions pass through. (Inferred.)'),
      'Change structure only to fix a named failure, such as slow handoffs between two teams or a platform nobody owns, and test whether a narrower fix would do. Each reorganization costs months of lost momentum and trust. Lesson om-6 covers changing the operating model itself. (Inferred.)'
    ],
    sources: [SRC.tt] },
  { id: 'pc-2', title: 'Hiring, levelling and career ladders', levels: ['director', 'vp'],
    body: [
      'A career ladder says what each level is expected to deliver, in scope and impact. Write separate tracks for managers and individual contributors that reach the same seniority, so a strong engineer does not have to manage people to be promoted. Calibrate across teams, so the same work earns the same level everywhere. (Inferred.)',
      t('Plan hiring backwards from the people you need. Example (invented): to hire {{pc.hires}} engineers when {{pc.accept}}% of offers are accepted takes {{pc.offers}} offers; if one onsite in four ({{pc.onsiteToOffer}}%) ends in an offer, that is {{pc.onsites}} onsite interviews, each costing several engineers’ hours. Raising the acceptance rate or the onsite pass rate cuts that load more than adding recruiters. (Inferred.)'),
      'Use structured interviews with the same questions and a written rubric for every candidate at a level; it makes decisions comparable and easier to defend. (Inferred.)'
    ],
    sources: [] },
  { id: 'pc-3', title: 'ADKAR: how one person changes', levels: ALL,
    body: [
      'Prosci describes ADKAR as a model for individual change, with five elements: Awareness (understand why the change is needed), Desire (choose to take part and support it), Knowledge (know how to change and what success requires), Ability (put the new skills and behaviours into practice) and Reinforcement (sustain the change and prevent backsliding). It calls the elements sequential but not linear, and says to find each person’s earliest barrier point and focus support there. ADKAR is part of Prosci’s wider methodology, not a full method on its own (Read, Prosci ADKAR page).',
      'In practice, most failed rollouts skip Awareness and Desire: training (Knowledge) starts before people know why the change is happening or want it. Training cannot fix a Desire gap; the sponsor and the person’s own manager can. (Inferred.)',
      'Diagnose before acting. Ask a sample of affected people a question per element; where answers first drop off is where to spend effort. (Inferred.)'
    ],
    sources: [SRC.adkar],
    links: [BSL('chm1-1', 'ADKAR and the ACMP Standard in brief: the people leader’s use', 'chm1-1; the people leader’s view of ADKAR')] },
  { id: 'pc-4', title: 'The ACMP Standard for change management', levels: ['director', 'vp'],
    body: [
      'The ACMP Standard for Change Management (2nd Edition) organizes the work into five process groups: Evaluate Change Impact and Organizational Readiness; Formulate the Change Management Strategy; Develop the Change Management Plan; Execute the Change Management Plan; and Close the Change Management Effort, handing over to ongoing sustaining work (Read, ACMP study aid).',
      'ADKAR describes how a person moves through a change; the ACMP process groups describe how an organization runs the change effort. They fit together: the impact and readiness assessment tells you which groups face the biggest ADKAR gaps, and the plan aims activity at them. (Inferred.)',
      'At the executive level, own three things: an active, visible sponsor; a readiness and impact assessment done before the plan is written; and a defined close, with the measures that show adoption has held and who owns them afterwards. (Inferred.)'
    ],
    sources: [SRC.acmp, SRC.adkar],
    links: [BSL('chm1-1', 'ADKAR and the ACMP Standard in brief: the people leader’s use', 'chm1-1; the people leader’s view of the Standard')] },
  { id: 'pc-5', title: 'Literacy and adoption programs', levels: ALL,
    body: [
      t('Licences issued is not adoption. Example (invented): a company of {{pc.staff}} issues {{pc.issued}} assistant licences and {{pc.active}} people use the tool weekly: {{pc.activeIssuedPct}}% of licences and {{pc.activeStaffPct}}% of staff. The {{pc.idle}} idle licences at {{$pc.price}} a month cost {{$pc.idleYear}} a year. (Inferred.)'),
      'Self-reported time saved can be wrong in either direction. METR’s 2025 study found experienced developers believed AI tools made them faster when measured completion times were slower (Read, METR). Measure on a sample against a baseline before reporting value. Lesson as-5 covers claimed against measured value. (Inferred.)',
      'Build literacy by role, not one course for everyone: what the tool is good and bad at, what data may and may not go into it, and how to check its output. Pair it with champions in each team and a library of worked uses. Packet BR-10 and simulation BRN-3 practise this. (Inferred.)'
    ],
    sources: [SRC.metr],
    links: [BSL('chm1-5', 'Measuring adoption', 'chm1-5; adoption measures for any change')] },
  { id: 'pc-6', title: 'Communicating job impact', levels: ['vp', 'c-level'],
    body: [
      'When a change affects jobs, say so early and plainly: which roles change, what happens to the people in them (new duties, retraining, redeployment or exit), what support they get and when they will know. Rumour fills every gap you leave, and it is always worse than the facts. (Inferred.)',
      'Bring HR and counsel in before anything is announced. In the US, the WARN Act requires advance notice of qualified plant closings and mass layoffs (Read, US Department of Labor WARN page); other countries have their own consultation rules. The thresholds and timing are counsel’s call. (Inferred.)',
      'Do not promise that no jobs will change if you cannot keep it. Commit to what you can: honest information on a known date, a fair process, and real help for people whose roles end. Role-play BRL-6 practises this conversation. (Inferred.)'
    ],
    sources: [SRC.warn],
    links: [BSL('chm1-2', 'Sponsorship and change networks', 'chm1-2; sponsors and people managers carry the message')] }
];
const checks = [
  { id: 'PC-01', lesson: 'pc-1', levels: ALL,
    stem: t('{{pc.eng}} engineers, managed at a span of {{pc.span6}} instead of {{pc.span8}}, need how many more first-line managers?'),
    options: [t('{{pc.mgrMore}}'), '2', '12', '30'],
    answer: 0, why: t('{{pc.eng}} ÷ {{pc.span8}} rounds up to {{pc.mgr8}}; {{pc.eng}} ÷ {{pc.span6}} is {{pc.mgr6}}; the difference is {{pc.mgrMore}}.'),
    whyNot: { 1: 'That is the difference in span, not in managers.', 2: 'That is the number of managers at a span of 15.', 3: 'That is the total at a span of 6, not the increase.' } },
  { id: 'PC-02', lesson: 'pc-1', levels: ['vp', 'c-level'],
    stem: 'A new leader plans to reorganize the whole technology function in the first month. What should come first?',
    options: ['Announce the new structure quickly, before resistance has time to build up', 'Name the failure to fix and test whether a narrower fix would solve it', 'Copy the structure that worked at the leader’s previous company', 'Survey all staff and adopt whichever structure is most popular'],
    answer: 1, why: 'A reorganization costs months of momentum; it should fix a named failure that a smaller change cannot.',
    whyNot: { 0: 'Speed without a diagnosis risks fixing the wrong thing.', 2: 'A structure fits the work and the company, not the leader’s history.', 3: 'Popularity is not a diagnosis.' } },
  { id: 'PC-03', lesson: 'pc-2', levels: ['director', 'vp'],
    stem: 'Why give individual contributors a track that reaches the same seniority as managers?',
    options: ['So that the company can pay engineers less than it pays managers', 'So strong engineers can advance without having to manage people', 'Because managers should not be promoted beyond the director level', 'Because a dual track removes the need for calibration across teams'],
    answer: 1, why: 'A parallel track lets strong engineers keep growing in their craft without moving into management to be promoted.',
    whyNot: { 0: 'Parity of level is the point; this reverses it.', 2: 'The tracks do not cap managers.', 3: 'Calibration is still needed on both tracks.' } },
  { id: 'PC-04', lesson: 'pc-2', levels: ['director', 'vp'],
    stem: t('You need {{pc.hires}} hires; {{pc.accept}}% of offers are accepted and {{pc.onsiteToOffer}}% of onsites end in an offer. How many onsites?'),
    options: ['48', t('{{pc.onsites}}'), '16', '128'],
    answer: 1, why: t('{{pc.hires}} hires at {{pc.accept}}% acceptance need {{pc.offers}} offers; at one offer per four onsites that is {{pc.onsites}} onsites.'),
    whyNot: { 0: 'That divides the hires by 25% and skips the acceptance rate.', 2: 'That is the number of offers, not onsites.', 3: 'That doubles the correct count.' } },
  { id: 'PC-05', lesson: 'pc-3', levels: ALL,
    stem: 'Staff have finished training on a new system, but many still do not see why it replaced the old one. Which ADKAR element is the earliest gap?',
    options: ['Knowledge, so the team should run the training again', 'Awareness: they do not yet understand why the change is needed', 'Ability, so the team should add more practice sessions', 'Reinforcement, so the team should add rewards for using the system'],
    answer: 1, why: 'Prosci says to support the earliest barrier point; not knowing why the change is needed is an Awareness gap, which comes before Knowledge.',
    whyNot: { 0: 'They already have the training; repeating it does not explain why.', 2: 'Ability comes after Awareness, Desire and Knowledge.', 3: 'Reinforcement sustains a change people have already made.' } },
  { id: 'PC-06', lesson: 'pc-3', levels: ALL,
    stem: 'Who is best placed to close a Desire gap for a team member?',
    options: ['The trainer who runs the new system course', 'The sponsor and the person’s own manager', 'The vendor’s customer success manager', 'The help desk, when the person calls in'],
    answer: 1, why: 'Desire is a choice to take part; the sponsor sets the reason and the person’s manager makes it personal. Training addresses Knowledge.',
    whyNot: { 0: 'Training builds Knowledge, not Desire.', 2: 'A vendor cannot speak for the company’s reasons.', 3: 'The help desk supports Ability once people are using the system.' } },
  { id: 'PC-07', lesson: 'pc-4', levels: ['director', 'vp'],
    stem: 'Which comes first among the ACMP Standard’s process groups?',
    options: ['Develop the Change Management Plan', 'Evaluate Change Impact and Organizational Readiness', 'Execute the Change Management Plan', 'Formulate the Change Management Strategy'],
    answer: 1, why: 'The Standard starts by evaluating the change’s impact and the organization’s readiness, then formulates the strategy, develops and executes the plan, and closes.',
    whyNot: { 0: 'The plan comes after the strategy.', 2: 'Execution comes after the plan.', 3: 'The strategy comes after the impact and readiness evaluation.' } },
  { id: 'PC-08', lesson: 'pc-4', levels: ['director', 'vp'],
    stem: 'How do ADKAR and the ACMP process groups relate?',
    options: ['They are competing methods; a company has to pick only one', 'ADKAR is each person’s change; ACMP is running the change effort', 'ACMP replaced ADKAR when the 2nd Edition of the Standard came out', 'ADKAR applies only to software changes; ACMP applies to all others'],
    answer: 1, why: 'Prosci calls ADKAR a model for individual change; the ACMP process groups describe how the organization runs the change effort. They are used together.',
    whyNot: { 0: 'They work at different levels and fit together.', 2: 'They work at different levels; neither replaced the other.', 3: 'ADKAR applies to any change people must make.' } },
  { id: 'PC-09', lesson: 'pc-5', levels: ALL,
    stem: t('{{pc.issued}} licences issued, {{pc.active}} weekly users, {{pc.staff}} staff. What should the adoption report lead with?'),
    options: [t('{{pc.issued}} licences issued, as a sign of reach'), t('{{pc.activeIssuedPct}}% of licences in weekly use, {{pc.activeStaffPct}}% of staff'), 'The number of training courses completed so far', 'The survey score for satisfaction with the tool'],
    answer: 1, why: t('Weekly use against licences and staff shows adoption; {{pc.idle}} idle licences cost {{$pc.idleYear}} a year.'),
    whyNot: { 0: 'Issued licences measure purchasing, not use.', 2: 'Courses completed measure activity.', 3: 'Satisfaction is not use or value.' } },
  { id: 'PC-10', lesson: 'pc-5', levels: ALL,
    stem: 'Users report saving six hours a week with an AI tool. What do you do before reporting it?',
    options: ['Report it; the users know their own time best', 'Measure on a sample against a baseline, since self-reports can mislead', 'Halve the figure to be cautious, and report that smaller number instead', 'Report licences issued instead, since time saved cannot be measured'],
    answer: 1, why: 'Self-reported savings can be wrong; METR found developers believed they were faster when measured times were slower.',
    whyNot: { 0: 'Self-reports can be wrong in either direction.', 2: 'An arbitrary discount is still a guess.', 3: 'Time saved can be measured on a sample.' } },
  { id: 'PC-11', lesson: 'pc-6', levels: ['vp', 'c-level'],
    stem: 'An automation will change 40 roles in finance. When do you tell the people affected?',
    options: ['After go-live, once the effect on each person’s role is fully certain and agreed', 'Early, with what changes, the support offered and when they will know more', 'Never directly; let their managers handle it as it comes up', 'Only if someone asks, to avoid alarming the rest of the team'],
    answer: 1, why: 'Early, plain information on a known date beats rumour; bring HR and counsel in first.',
    whyNot: { 0: 'Waiting lets rumour fill the gap.', 2: 'Managers need a shared message and support, not silence.', 3: 'Silence until asked looks like hiding.' } },
  { id: 'PC-12', lesson: 'pc-6', levels: ['vp', 'c-level'],
    stem: 'A team asks you to promise that no jobs will be lost. You cannot be sure. What do you say?',
    options: ['Promise it, so that the team stays calm and productive through the change', 'Commit to honest information on a date, a fair process and real help', 'Say jobs will certainly be lost, so that nobody is surprised later', 'Decline to discuss jobs until the project is complete'],
    answer: 1, why: 'Do not promise what you cannot keep; commit to honesty, process and support.',
    whyNot: { 0: 'A broken promise costs more trust than the change.', 2: 'Claiming a certainty you do not have is also wrong.', 3: 'Refusing to discuss it leaves people to rumour.' } }
];
const { place } = require('./place.js');
const POS = [2, 0, 3, 1, 2, 1, 0, 3, 1, 3, 0, 2];
checks.forEach((c, i) => place(c, POS[i]));
for (const x of lessons.concat(checks)) if (x.status === undefined) x.status = 'Draft';
module.exports = { lessons, checks };
