// Shared module (Phase 5a, plan's shared module 2): Build, buy, partner and vendors. Six lessons and twelve keyed checks.
// Complements ts-5 (buy against build), ec-1 (total cost of ownership) and rk-4 (third-party risk and contract security
// terms) without repeating them. Draft until Kristen reviews.
// Tiers: Read (page opened), Relayed (search-result text, page not opened), Inferred (general practice or arithmetic on
// invented figures). Every figure comes from math/numbers.js (N.bv).
// Pages opened Nov 28: NIST SP 800-161 Rev. 1 (update 1). Earlier pages reused: Fowler Utility vs Strategic and Hohpe (Nov 24),
// Microsoft Enterprise Agreement guidance (Phase 1), NIST CSF 2.0 (Nov 25).
'use strict';
const { compute, flat, fill } = require('../math/numbers.js');
const F = flat(compute()), t = x => fill(x, F);
const SRC = {
  utility: ['Martin Fowler, Utility Vs Strategic Dichotomy (2010)', 'https://www.martinfowler.com/bliki/UtilityVsStrategicDichotomy.html', 'Read'],
  hohpe: ['Gregor Hohpe, Revisiting Buy vs. Build: 3 Traps to Avoid (AWS Enterprise Strategy blog, 2020)', 'https://aws.amazon.com/blogs/enterprise-strategy/revisiting-buy-vs-build-3-traps-to-avoid', 'Read'],
  msea: ['Microsoft, Enterprise Agreement licensing guidance (true-up)', 'https://microsoft.com/licensing/guidance/Enterprise-Agreement', 'Read'],
  scrm: ['NIST SP 800-161 Rev. 1, Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations (May 2022, updated November 1, 2024)', 'https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final', 'Read'],
  csf: ['NIST, The NIST Cybersecurity Framework (CSF) 2.0, CSWP 29 (February 26, 2024)', 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf', 'Read']
};
const ALL = ['director', 'vp', 'c-level'];
const lessons = [
  { id: 'bv-1', title: 'Sourcing models: build, buy, partner, outsource', levels: ALL,
    body: [
      'Fowler separates strategic software (supporting what the company competes on) from utility software (supporting what it does not), and advises buying a package and adapting the process to it for utility work. Hohpe calls buying the sensible default for most of an estate and warns that building in house creates lock-in of its own through technical debt and rewrites. Lesson ts-5 covers that choice (Read, Fowler; Read, Hohpe).',
      'Between building and buying sit two more models. Partnering shares the work and the upside with another firm, for a capability neither has alone; it needs clear ownership of the result and of the data. Outsourcing or a managed service hands a whole function to a provider against service levels; it moves the work; the accountability stays with you. (Inferred.)',
      'Choose by what the capability is to the business, how fast it changes, and who can run it well at what cost. Write down the exit for each choice before you sign: what it costs to bring the work back or move it elsewhere. (Inferred.)'
    ],
    sources: [SRC.utility, SRC.hohpe] },
  { id: 'bv-2', title: 'Contract terms that decide the cost', levels: ['director', 'vp'],
    body: [
      t('The list price is one term among several. Term length, renewal and notice, price increases at renewal, minimum commitments, true-ups and termination rights often matter more. Example (invented, $k): {{$bv.base}}k a year with a {{bv.up}}% uplift each year costs {{$bv.y2u}}k and {{$bv.y3u}}k in years two and three, {{$bv.totU}}k in all. A cap of {{bv.cap}}% gives {{$bv.y2c}}k and {{$bv.y3c}}k, {{$bv.totC}}k in all: {{$bv.capSave}}k saved by one clause. (Inferred.)'),
      'Some enterprise agreements reconcile usage once a year: Microsoft’s Enterprise Agreement uses an annual true-up, in which you report and pay for licences added during the year (Read, Microsoft EA guidance). Know when each count is taken and who takes it, or the bill will surprise you. (Inferred.)',
      'Put every renewal and notice date in a calendar with an owner, ninety days ahead. Auto-renewals with short notice windows are where leverage is lost; packet BR-7 plants one. Security and data terms for vendors are in lesson rk-4. (Inferred.)'
    ],
    sources: [SRC.msea] },
  { id: 'bv-3', title: 'Vendor consolidation', levels: ALL,
    body: [
      t('Consolidating overlapping tools saves money only after the migration is paid for. Example (invented): three tools serve {{bv.aU}}, {{bv.bU}} and {{bv.cU}} users at {{$bv.aP}}, {{$bv.bP}} and {{$bv.cP}} per user a year, {{$bv.cur}} in all. Moving all {{bv.newUsers}} users to the first tool at a negotiated {{$bv.newPrice}} costs {{$bv.nw}} a year, saving {{$bv.save}}. With {{$bv.mig}} of one-off migration work, the payback is {{bv.payback}} months. (Inferred.)'),
      'Count what the price per user leaves out: integrations to rebuild, data to move, retraining, the months of running two tools side by side, and the features one group loses. A consolidation that saves on licences but costs a team its workflow will be undone quietly. (Inferred.)',
      'Consolidation also changes your leverage: fewer, larger contracts win better prices but make you more dependent on each vendor. Lesson bv-6 covers that trade. (Inferred.)'
    ],
    sources: [] },
  { id: 'bv-4', title: 'Service levels and credits', levels: ['director', 'vp'],
    body: [
      t('An availability commitment is a budget of downtime. Example (invented): {{bv.slaPct}}% over a 30-day month allows {{bv.allowMin}} minutes down. (Inferred.)'),
      t('Service credits rarely cover the loss. Example (invented): a {{$bv.fee}} monthly fee with a {{bv.creditPct}}% credit for a missed month returns {{$bv.credit}}; a {{bv.hours}}-hour outage that costs the business {{$bv.lossH}} an hour loses {{$bv.loss}}. The credit covers {{bv.creditShare}}% of it. Credits signal intent; they are not insurance. (Inferred.)'),
      'So design for the vendor failing: know which business process stops, what the workaround is, and whether a second provider or a fallback is worth its cost. Ask for the right to exit after repeated misses, which is worth more than a larger credit. (Inferred.)'
    ],
    sources: [] },
  { id: 'bv-5', title: 'Managing vendors after the contract', levels: ['director', 'vp'],
    body: [
      'NIST SP 800-161 Rev. 1 gives guidance for identifying, assessing and mitigating cybersecurity risk throughout the supply chain at all levels of an organization, and for folding that work into existing risk management (Read, NIST SP 800-161r1). NIST CSF 2.0 places supplier risk under Govern (GV.SC), covering suppliers from due diligence through the end of the relationship (Read, NIST CSF 2.0).',
      'Give every important vendor an internal owner, a short scorecard (service levels met, incidents, cost against plan, how fast issues get fixed) and a regular review: quarterly for the critical few, yearly for the rest. Put issues in writing with dates; a vendor that hears complaints only at renewal has had no chance to fix them, and you have no record. (Inferred.)',
      'Tier vendors by what stops if they fail and what data they hold, and spend review time accordingly. Lesson rk-4 sets out the security review for each tier. (Inferred.)'
    ],
    sources: [SRC.scrm, SRC.csf] },
  { id: 'bv-6', title: 'Concentration, lock-in and exit', levels: ['vp', 'c-level'],
    body: [
      'Dependence on one vendor is a risk to price, to service and to strategy. Know your largest dependencies by spend and by what stops if they fail, and which of them you could not leave within a year. (Inferred.)',
      'Lock-in is not always bad: deep use of one platform can be cheaper and faster than staying portable. Choose it on purpose, price the exit, and keep the parts that are hardest to move (your data, in a format you can read; your integrations, documented) under your own control. (Inferred.)',
      'Negotiate exit terms when you have leverage, before signing: data export in a usable format, help with transition, and notice periods long enough to move. After signing, leverage passes to the vendor. (Inferred.)'
    ],
    sources: [] }
];
const checks = [
  { id: 'BV-01', lesson: 'bv-1', levels: ALL,
    stem: 'You outsource the service desk to a managed provider. Who is accountable to the business for service quality?',
    options: ['The provider, since the contract moved the work to them', 'You: outsourcing moves the work; you keep the accountability', 'Procurement, because it negotiated and signed the contract', 'Nobody until the first service review takes place'],
    answer: 1, why: 'A managed service moves the work against service levels; the accountability to the business stays with the leader who chose it.',
    whyNot: { 0: 'The provider answers to you under the contract; the business still holds you accountable.', 2: 'Procurement runs the buying process, not the service.', 3: 'Accountability starts on day one.' } },
  { id: 'BV-02', lesson: 'bv-1', levels: ['vp', 'c-level'],
    stem: 'What should you write down for each sourcing choice before signing?',
    options: ['The vendor’s roadmap for the next three years', 'The exit: what it costs to bring the work back or move it', 'A written promise from the vendor that its prices will not rise', 'The names of the vendor’s account team members'],
    answer: 1, why: 'The exit cost is part of the choice; knowing it before signing keeps the decision honest and the leverage yours.',
    whyNot: { 0: 'A roadmap is a hope, not a term.', 2: 'Price protection comes from a contract cap, not a promise.', 3: 'Account teams change; the exit terms do not.' } },
  { id: 'BV-03', lesson: 'bv-2', levels: ['director', 'vp'],
    stem: t('On {{$bv.base}}k a year, how much does a {{bv.cap}}% renewal cap save over three years against a {{bv.up}}% uplift?'),
    options: [t('{{$bv.capSave}}k'), '$20k', '$42k', '$60k'],
    answer: 0, why: t('Uncapped: {{$bv.base}}k + {{$bv.y2u}}k + {{$bv.y3u}}k = {{$bv.totU}}k. Capped: {{$bv.base}}k + {{$bv.y2c}}k + {{$bv.y3c}}k = {{$bv.totC}}k. The difference is {{$bv.capSave}}k.'),
    whyNot: { 1: 'That is the year-two difference only.', 2: 'That is the year-three difference only.', 3: 'That ignores compounding: 4 and then 8 points of the base.' } },
  { id: 'BV-04', lesson: 'bv-2', levels: ['director', 'vp'],
    stem: 'Where is negotiating leverage most often lost on an existing contract?',
    options: ['In the first meeting with a new account executive', 'At an auto-renewal whose notice window passed unnoticed', 'When the vendor publishes a new product roadmap', 'In the annual service review held with the vendor’s team'],
    answer: 1, why: 'A missed notice window renews the contract on the vendor’s terms; a dated calendar with an owner prevents it.',
    whyNot: { 0: 'A new contact does not change the terms.', 2: 'Roadmaps do not bind either side.', 3: 'A review is where you build leverage, not lose it.' } },
  { id: 'BV-05', lesson: 'bv-3', levels: ALL,
    stem: t('Consolidation saves {{$bv.save}} a year and needs {{$bv.mig}} of one-off migration work. What is the payback?'),
    options: ['6 months', '12 months', t('{{bv.payback}} months'), '36 months'],
    answer: 2, why: t('{{$bv.mig}} ÷ {{$bv.save}} a year is two years, {{bv.payback}} months.'),
    whyNot: { 0: 'That would need a saving four times larger.', 1: 'That would need a saving twice as large.', 3: 'That adds a year the arithmetic does not support.' } },
  { id: 'BV-06', lesson: 'bv-3', levels: ALL,
    stem: 'Which cost does a per-user price comparison most often leave out of a consolidation case?',
    options: ['The licence price of the tool being kept', 'Migration, retraining and months of running both tools', 'The number of users who will move to the new tool', 'The vendor’s list price before the negotiated discount'],
    answer: 1, why: 'The per-user comparison covers licences; the migration, retraining and overlap months are the costs it misses.',
    whyNot: { 0: 'The kept tool’s price is in the comparison.', 2: 'User counts are in the comparison.', 3: 'The negotiated price is the one that matters, and it is in the comparison.' } },
  { id: 'BV-07', lesson: 'bv-4', levels: ['director', 'vp'],
    stem: t('How many minutes of downtime does {{bv.slaPct}}% availability allow in a 30-day month?'),
    options: ['4.32 minutes', t('{{bv.allowMin}} minutes'), '432 minutes', '99.9 minutes'],
    answer: 1, why: t('A 30-day month has 43,200 minutes; 0.1% of that is {{bv.allowMin}}.'),
    whyNot: { 0: 'That is 99.99% availability.', 2: 'That is 99% availability.', 3: 'That confuses the percentage with minutes.' } },
  { id: 'BV-08', lesson: 'bv-4', levels: ['director', 'vp'],
    stem: t('A {{bv.hours}}-hour outage costs the business {{$bv.loss}}; the credit is {{$bv.credit}}. What does that tell you?'),
    options: ['Ask for a larger credit percentage at the next renewal', 'Credits are not insurance; plan a fallback and negotiate an exit right', 'Move the work to whichever competing vendor offers the highest credits', 'Nothing; the credit is the vendor’s full responsibility'],
    answer: 1, why: t('The credit covers {{bv.creditShare}}% of the loss. Designing for failure and an exit right after repeated misses protect the business more.'),
    whyNot: { 0: 'Even a larger credit would cover a small share of the loss.', 2: 'High credits do not prevent outages.', 3: 'The loss still falls on the business.' } },
  { id: 'BV-09', lesson: 'bv-5', levels: ['director', 'vp'],
    stem: 'A vendor keeps missing fix dates. Renewal is in eight months. What do you do now?',
    options: ['Wait, and raise it at renewal, when your leverage is at its greatest', 'Put the misses in writing with dates and review them each quarter', 'Switch vendors immediately, whatever it costs to move', 'Ask the team to work around the vendor’s problems quietly'],
    answer: 1, why: 'A written record and a regular review give the vendor a chance to fix it and give you evidence at renewal.',
    whyNot: { 0: 'Raising it only at renewal leaves no record and no chance to fix.', 2: 'An unplanned switch can cost more than the problem.', 3: 'Quiet workarounds hide the cost and the evidence.' } },
  { id: 'BV-10', lesson: 'bv-5', levels: ['director', 'vp'],
    stem: 'Under NIST CSF 2.0, where does supplier risk management sit?',
    options: ['Under Protect, as an access control', 'Under Govern, as supply chain risk management (GV.SC)', 'Under Recover, as part of restoration', 'Outside the framework, in the procurement policy only'],
    answer: 1, why: 'CSF 2.0 places cybersecurity supply chain risk management in the Govern Function, category GV.SC.',
    whyNot: { 0: 'Protect covers safeguards, not supplier governance.', 2: 'Recover covers restoration after an incident.', 3: 'CSF 2.0 brought it into the framework under Govern.' } },
  { id: 'BV-11', lesson: 'bv-6', levels: ['vp', 'c-level'],
    stem: 'When is deep dependence on one platform a reasonable choice?',
    options: ['Never; staying portable is always worth what it costs', 'When chosen on purpose, with the exit priced and the data kept usable', 'Whenever the vendor offers the largest discount anywhere in the market', 'Only if the vendor promises never to raise its prices'],
    answer: 1, why: 'Lock-in can be cheaper and faster; it is reasonable when chosen deliberately with the exit priced and the hardest parts kept under your control.',
    whyNot: { 0: 'Portability has its own cost and can be the wrong trade.', 2: 'A discount alone does not price the exit.', 3: 'A promise is not a contract term.' } },
  { id: 'BV-12', lesson: 'bv-6', levels: ['vp', 'c-level'],
    stem: 'When should exit terms such as data export and transition help be negotiated?',
    options: ['Before signing, while you still have leverage', 'At the first renewal, once the relationship is proven', 'When you decide to leave the vendor', 'Never; they are standard in every contract'],
    answer: 0, why: 'Leverage is highest before signing; after that it passes to the vendor.',
    whyNot: { 1: 'At renewal the vendor already holds your data and integrations.', 2: 'By then you have no leverage at all.', 3: 'They are not standard and must be written in.' } }
];
const { place } = require('./place.js');
const POS = [3, 1, 0, 2, 1, 3, 0, 2, 3, 1, 2, 0];
checks.forEach((c, i) => place(c, POS[i]));
for (const x of lessons.concat(checks)) if (x.status === undefined) x.status = 'Draft';
module.exports = { lessons, checks };
