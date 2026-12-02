// Click-tests build/index.html in headless Chrome: every screen at 360, 390 and 414 px in light and dark with no
// horizontal overflow (study-kit's width helper), the lane picker and level filter, routes, the theme switch,
// persistence after a reload, and study-kit's idle-write check against a database stand-in that sorts keys.
// Run: node build.js && node test.js
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const { overflow, shell, WIDTHS, SCHEMES } = require('./vendor/study-kit/widths.js');

const SCRATCH = process.env.SCRATCH || require('os').tmpdir();
// claude.ai serves the artifact body inside its own document; shell() reproduces that wrapper.
const html = fs.readFileSync(path.join(__dirname, 'build', 'index.html'), 'utf8');
const body = html.replace(/^[\s\S]*?<head>/, '').replace(/<\/head>\s*<body>/, '').replace(/<\/body>\s*<\/html>\s*$/, '').replace(/<meta[^>]*>/g, '').replace(/<title>.*?<\/title>/, '');
const file = path.join(SCRATCH, 'blast-radius-test.html');
fs.writeFileSync(file, shell(body));
const URL = 'file://' + file;

let pass = 0; const fails = [];
function ok(c, m) { if (c) pass++; else { fails.push(m); console.log('FAIL', m); } }

(async () => {
  const browser = await chromium.launch();
  const errs = [];
  const newPage = async (opts, init) => {
    const binds = (opts || {}).__bindings; if (opts) delete opts.__bindings;
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, opts));
    for (const k in (binds || {})) await ctx.exposeBinding(k, binds[k]);
    await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(); page.setDefaultTimeout(6000);
    page.on('pageerror', e => errs.push(e.message));
    page.on('dialog', d => { errs.push('native ' + d.type() + ' dialog: ' + d.message()); d.dismiss(); });   // the artifact frame refuses these
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    return { ctx, page };
  };
  const fit = async (page, label) => { const r = await overflow(page); ok(r.ok, 'overflow ' + label + ' ' + JSON.stringify(r)); };
  const act = (page, a, id) => page.locator('[data-act="' + a + '"]' + (id ? '[data-id="' + id + '"]' : '')).first().click();

  // ---- 0. confirm dialog: in-page, since the artifact frame refuses window.confirm (live finding, Nov 24)
  for (const w of WIDTHS) for (const scheme of SCHEMES) {
    const { ctx, page } = await newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    await page.goto(URL); await page.waitForFunction(() => window.__br);
    await page.evaluate(() => { window.__cfm = 0; window.__br.host.confirm('Clear feedback history?', 'Your answer is kept.', 'Clear', () => { window.__cfm++; }); });
    await page.waitForSelector('.cfm');
    ok(await page.locator('.cfm').getAttribute('role') === 'alertdialog' && await page.evaluate(() => document.activeElement.dataset.cfm) === 'cancel', w + ' ' + scheme + ': confirm is an in-page alertdialog, focus on Cancel');
    await fit(page, w + ' ' + scheme + ' confirm dialog');
    await page.keyboard.press('Escape');
    ok(await page.locator('.cfm').count() === 0 && await page.evaluate(() => window.__cfm) === 0, w + ' ' + scheme + ': Escape cancels');
    await page.evaluate(() => window.__br.host.confirm('Clear?', 'Body', 'Clear', () => { window.__cfm++; }));
    await page.locator('[data-cfm="ok"]').click();
    ok(await page.locator('.cfm').count() === 0 && await page.evaluate(() => window.__cfm) === 1, w + ' ' + scheme + ': OK runs the action');
    await ctx.close();
  }

  // ---- 1. every screen, every width, both themes
  for (const w of WIDTHS) for (const scheme of SCHEMES) {
    const { ctx, page } = await newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    const tag = w + ' ' + scheme;
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await fit(page, tag + ' home');
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.secrow');
    await fit(page, tag + ' CIO lane');
    await page.goto(URL + '#lane-ai-leadership'); await page.waitForSelector('.secrow');
    await fit(page, tag + ' AI leadership lane');
    await page.goto(URL + '#lane-data-leadership'); await page.waitForSelector('.secrow');
    await fit(page, tag + ' data leadership lane');
    await page.goto(URL + '#lane-cto'); await page.waitForSelector('.secrow');
    await fit(page, tag + ' CTO lane');
    await page.goto(URL + '#lane-ciso'); await page.waitForSelector('.secrow');
    await fit(page, tag + ' CISO lane');
    for (const h of ['#lesson-om-1', '#lesson-om-2', '#lesson-om-4', '#lesson-om-5', '#lesson-ec-1', '#lesson-ec-3', '#lesson-ec-5', '#prompts-cio', '#packet-br-1', '#packet-br-6', '#packet-br-7', '#stage-br-1-2', '#stage-br-6-1', '#stage-br-7-2', '#run-brn-1', '#run-brn-2', '#rp-brl-1', '#rp-brl-3',
      // Phase 2b: AI leadership lane
      '#lesson-as-1', '#lesson-as-5', '#lesson-ec-6', '#prompts-ai-leadership', '#packet-br-8', '#packet-br-9', '#packet-br-10', '#packet-br-11', '#lesson-as-7', '#packet-br-19', '#packet-br-20', '#stage-br-19-2', '#stage-br-20-4', '#stage-br-8-2', '#stage-br-9-2', '#stage-br-10-2', '#stage-br-11-1', '#run-brn-3', '#run-brn-4', '#rp-brl-4', '#rp-brl-6',
      // Phase 3a: data leadership lane
      '#lesson-dst-1', '#lesson-dst-6', '#lesson-dpv-1', '#lesson-dpv-6', '#lesson-ec-7', '#lesson-ec-8', '#prompts-data-leadership', '#packet-br-12', '#stage-br-12-1', '#stage-br-12-4', '#run-brn-5', '#rp-brl-7', '#rp-brl-8',
      // Phase 3b: CTO lane (every new screen)
      '#lesson-ts-1', '#lesson-ts-2', '#lesson-ts-3', '#lesson-ts-4', '#lesson-ts-5', '#lesson-ts-6', '#lesson-ed-1', '#lesson-ed-2', '#lesson-ed-3', '#lesson-ed-4', '#lesson-ed-5', '#lesson-ed-6', '#prompts-cto',
      '#packet-br-13', '#packet-br-14', '#stage-br-13-1', '#stage-br-13-2', '#stage-br-13-3', '#stage-br-13-4', '#stage-br-14-1', '#stage-br-14-2', '#stage-br-14-3', '#stage-br-14-4', '#run-brn-6', '#rp-brl-9', '#rp-brl-10', '#rp-brl-11',
      // Phase 4a: risk module and incident sims (every new screen)
      '#lesson-rk-1', '#lesson-rk-2', '#lesson-rk-3', '#lesson-rk-4', '#lesson-rk-5', '#lesson-rk-6', '#run-brn-7', '#run-brn-8', '#run-brn-9',
      // Phase 4b: CISO lane (every new screen)
      '#lesson-sp-1', '#lesson-sp-2', '#lesson-sp-3', '#lesson-sp-4', '#lesson-sp-5', '#lesson-sp-6', '#prompts-ciso',
      '#packet-br-15', '#packet-br-16', '#stage-br-15-1', '#stage-br-15-2', '#stage-br-15-3', '#stage-br-15-4', '#stage-br-16-1', '#stage-br-16-2', '#stage-br-16-3', '#stage-br-16-4', '#rp-brl-12', '#rp-brl-13', '#rp-brl-14',
      // Phase 5a: board, people and change, vendors, BR-17, BR-18, BRL-15..17 (every new screen)
      '#lesson-bd-1', '#lesson-bd-2', '#lesson-bd-3', '#lesson-bd-4', '#lesson-bd-5', '#lesson-bd-6', '#lesson-pc-1', '#lesson-pc-2', '#lesson-pc-3', '#lesson-pc-4', '#lesson-pc-5', '#lesson-pc-6',
      '#lesson-bv-1', '#lesson-bv-2', '#lesson-bv-3', '#lesson-bv-4', '#lesson-bv-5', '#lesson-bv-6', '#packet-br-17', '#packet-br-18', '#stage-br-17-1', '#stage-br-17-2', '#stage-br-17-3', '#stage-br-17-4',
      '#stage-br-18-1', '#stage-br-18-2', '#stage-br-18-3', '#stage-br-18-4', '#rp-brl-15', '#rp-brl-16', '#rp-brl-17',
      // Phase 5b: BRN-10, BRN-11, the five case interviews (BR-21..25)
      '#run-brn-10', '#run-brn-11', '#packet-br-21', '#packet-br-22', '#packet-br-23', '#packet-br-24', '#packet-br-25', '#stage-br-21-1', '#stage-br-22-1', '#stage-br-23-1', '#stage-br-24-1', '#stage-br-25-1']) {
      await page.goto(URL + h); await page.waitForTimeout(150); await fit(page, tag + ' ' + h);
    }
    await page.goto(URL + '#lesson-om-3'); await page.waitForSelector('[data-act="check-pick"]');
    await page.locator('[data-act="check-pick"]').first().click(); await page.waitForSelector('.verdict');
    await fit(page, tag + ' lesson with a checked answer');
    for (const ls of ['ts-4', 'ed-2', 'ed-6', 'rk-1', 'rk-3', 'rk-4', 'sp-1', 'sp-6']) { await page.goto(URL + '#lesson-' + ls); await page.waitForSelector('[data-act="check-pick"]');
      for (const b of await page.locator('[data-act="check-pick"][data-j="0"]').all()) await b.click();
      await page.waitForTimeout(80); await fit(page, tag + ' ' + ls + ' with answered checks'); }
    for (const rn of ['brn-6', 'brn-7', 'brn-8', 'brn-9']) { await page.goto(URL + '#run-' + rn); await page.waitForSelector('.opts');
      await page.locator('[data-act="run-pick"][data-j="0"]').first().click(); await page.waitForTimeout(120);
      await fit(page, tag + ' ' + rn + ' step with feedback'); }
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.secrow');
    await page.evaluate(() => { BANK.tmay.pendingOk = false; location.hash = '#tmay-cio'; }); await page.waitForSelector('.beat');
    await fit(page, tag + ' TMAY');
    for (const tl of ['data-leadership', 'cto', 'ciso', 'ai-leadership']) { await page.evaluate(h => { location.hash = h; }, '#tmay-' + tl); await page.waitForSelector('.beat'); await fit(page, tag + ' TMAY ' + tl); }
    await page.goto(URL + '#craft'); await page.waitForTimeout(150); await fit(page, tag + ' craft list');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150); await fit(page, tag + ' sims list');
    // the forced themes too (the switch sets data-theme)
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await act(page, 'theme', scheme === 'dark' ? 'light' : 'dark');
    await fit(page, tag + ' home, forced other theme');
    await ctx.close();
  }

  // ---- 2. lane picker, level filter, routes, theme, reload
  {
    const { ctx, page } = await newPage();
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    const lanes = await page.locator('.lanebtn').evaluateAll(b => b.map(x => ({ id: x.dataset.id, off: x.disabled, t: x.textContent })));
    ok(lanes.map(l => l.id).join() === 'cio,ai-leadership,data-leadership,cto,ciso', 'lane order ' + lanes.map(l => l.id).join());
    ok(lanes.filter(l => !l.off).map(l => l.id).join() === 'cio,ai-leadership,data-leadership,cto,ciso', 'all five lanes active');
    ok(lanes.every(l => !/\b(CDO|CRO|CPO|CCO)\b/.test(l.t)), 'no colliding bare acronyms in lane names');
    const tog = await page.locator('[data-act="level"]').evaluateAll(b => b.map(x => x.dataset.id + ':' + x.getAttribute('aria-pressed')));
    ok(tog.join() === 'director:true,vp:true,c-level:true', 'levels default to all on ' + tog.join());
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await page.locator('[data-act="level"][data-id="c-level"]').getAttribute('aria-pressed') === 'true' && await page.locator('[data-act="level"][aria-pressed="true"]').count() === 1, 'filter narrows to C-level');
    await act(page, 'level', 'c-level'); await page.waitForTimeout(100);
    ok(await page.locator('[data-act="level"][aria-pressed="true"]').count() === 1 && await page.locator('.toast').count() === 1, 'last level cannot be turned off (toast)');
    await act(page, 'lane', 'cio'); await page.waitForSelector('.secrow');
    ok(/#lane-cio$/.test(page.url()), 'opening CIO sets #lane-cio');
    ok(/C-level/.test(await page.locator('.playtop .meta').textContent()), 'lane header shows the level filter');
    ok(await page.locator('.secrow').count() === 17 && /Operating model/.test(await page.locator('.secrow').first().textContent()), 'CIO lane lists its sections');
    await page.reload(); await page.waitForSelector('.secrow');
    ok(await page.locator('[data-act="level"][aria-pressed="true"]').count() === 1, 'level filter survives a reload');
    await act(page, 'home'); await page.waitForSelector('.lanebtn');
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="cio"]').textContent()), 'last lane remembered');
    await page.goto(URL + '#lane-nope'); await page.waitForSelector('.lanebtn');
    ok(true, 'unknown lane route falls back to home');
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.secrow');
    await act(page, 'theme', 'dark');
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'dark', 'theme switch sets dark');
    await page.reload(); await page.waitForSelector('.secrow');
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'dark', 'theme survives a reload');
    await act(page, 'theme', 'system');
    ok(await page.evaluate(() => document.documentElement.hasAttribute('data-theme')) === false, 'system theme clears the override');
    { const want = require('fs').readFileSync(require('path').join(__dirname, 'vendor/study-kit/VERSION'), 'utf8').split('\n')[0].replace(/^v/, ''); ok(await page.evaluate(w => window.StudyKit.version.replace(/^v/, '') === w, want), 'study-kit ' + want + ' loaded (vendor/study-kit/VERSION)'); }
    await ctx.close();
  }

  // ---- 2b. Phase 1 content: lane lists, level filter on content, lessons, prompts, packets, the sim's best path
  {
    const { ctx, page } = await newPage();
    const BANK = await (async () => { await page.goto(URL); await page.waitForSelector('.lanebtn'); return page.evaluate(() => BANK); })();
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.itemrow');
    ok(await page.locator('#cio-operating-model .itemrow').count() === 6, 'lane lists 6 lessons');
    ok(await page.locator('#cio-portfolio-cases .itemrow').count() === 6, 'lane lists 6 cases');
    ok(await page.locator('#cio-renewal-sim .itemrow').count() === 1 && await page.locator('#cio-behavioral .itemrow').count() === 1, 'lane lists the sim and the prompts');
    ok(await page.locator('.secrow .soon').count() === 0, 'every CIO section now has content');
    ok(await page.locator('#cio-tmay .itemrow').count() === 1, 'TMAY listed now its stressed beats are approved (Nov 29)');
    ok(await page.locator('#cio-operating-model .cchip.draft, #cio-portfolio-cases .cchip.draft, #cio-renewal-sim .cchip.draft, #cio-behavioral .cchip.draft').count() === 0, 'reviewed Phase 1 items carry no Draft label (Kristen, Nov 24)');
    ok(await page.locator('#cio-economics .cchip.draft').count() === 8 && await page.locator('#cio-first-90 .cchip.draft').count() === 1 && await page.locator('#cio-cost-sim .cchip.draft').count() === 1 && await page.locator('#cio-role-plays .cchip.draft').count() === 3, 'new Phase 2 items carry Draft labels');
    // C-level only: the Director-only case and Director/VP items drop out
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    const cases = await page.locator('#cio-portfolio-cases .itemrow b').allTextContents();
    ok(cases.length === 3 && cases.indexOf('Sunsetting a legacy order system') === -1, 'C-level filter: cases ' + cases.join(' / '));
    ok(await page.locator('#cio-renewal-sim .itemrow').count() === 0 && /1 more hidden/.test(await page.locator('#cio-renewal-sim').textContent()), 'C-level filter hides the Director/VP sim and says so');
    ok(await page.locator('#cio-operating-model .itemrow').count() === 5, 'C-level filter: 5 lessons');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    // lesson: answer one check right and one wrong
    await page.goto(URL + '#lesson-om-1'); await page.waitForSelector('[data-act="check-pick"]');
    const c1 = BANK.modules[0].checks.find(c => c.id === 'OM-01'), c2 = BANK.modules[0].checks.find(c => c.id === 'OM-02');
    await page.locator('[data-act="check-pick"][data-id="OM-01"][data-j="' + c1.answer + '"]').click(); await page.waitForTimeout(80);
    const wrong = (c2.answer + 1) % 4;
    await page.locator('[data-act="check-pick"][data-id="OM-02"][data-j="' + wrong + '"]').click(); await page.waitForTimeout(80);
    const v = await page.locator('.verdict').allTextContents();
    ok(v.join() === 'Right,Not quite', 'checks mark right and wrong ' + v.join());
    ok(await page.locator('#check-om-02 .is-correct').count() === 1 && await page.locator('#check-om-02 .is-wrong').count() === 1, 'wrong pick shows the answer and the pick');
    ok((await page.locator('#check-om-02').textContent()).indexOf(c2.whyNot[wrong]) !== -1, 'wrong pick shows its whyNot');
    ok(await page.locator('#check-om-02 [data-act="check-pick"]:not([disabled])').count() === 0, 'answered check locks');
    ok(await page.locator('.src a[href^="https://"]').count() === 2, 'lesson 1 lists its two sources');
    await page.locator('a.btn-primary').click(); await page.waitForTimeout(150);
    ok(/#lesson-om-2$/.test(page.url()), 'Next goes to lesson 2');
    await act(page, 'lane', 'cio'); await page.waitForSelector('.itemrow');
    ok(/#lane-cio$/.test(page.url()), 'lesson back button returns to the lane');
    // answer positions are spread
    const pos = [].concat(...BANK.modules.map(m => m.checks.map(c => c.answer)), ...BANK.runs.map(r => r.steps.map(s => s.answer)));
    ok([0, 1, 2, 3].every(j => pos.filter(x => x === j).length >= 3), 'answer positions spread across A to D ' + pos.join(''));
    // prompts
    await page.goto(URL + '#prompts-cio'); await page.waitForSelector('.stem');
    ok(await page.locator('.stem').count() === 10, '10 prompts');
    const hrefs = await page.locator('.src a').evaluateAll(a => a.map(x => x.getAttribute('href')));
    ok(hrefs.length >= 13 && hrefs.every(h => /^https:\/\/claude\.ai\/artifact\/J5TiiDwLanHF9oMU1UFPJ6#(story-\d+|f\d+)$/.test(h)), 'story links point at Story Bank cards (' + hrefs.length + ')');
    for (const r of ['CIO', 'Director of IT', 'VP Business Systems', 'Head of Enterprise Applications']) ok((await page.locator('.roles .pill').allTextContents()).indexOf(r) !== -1, 'prompts cover ' + r);
    // packets and stages: numbers filled, no placeholders anywhere in the page data
    ok(!/\{\{/.test(JSON.stringify(BANK)) && !/NaN/.test(JSON.stringify(BANK)), 'no unfilled {{placeholders}} or NaN in the page data');
    await page.goto(URL + '#packet-br-1'); await page.waitForTimeout(200);
    ok(/Two ERPs after an acquisition/.test(await page.locator('main').textContent()), 'packet BR-1 opens');
    await page.goto(URL + '#stage-br-1-2'); await page.waitForSelector('#craft-text');
    ok(/Three-year cost/.test(await page.locator('main').textContent()), 'stage BR-1.2 opens');
    ok(BANK.craft[0].stages[1].checklist.indexOf('Option A totals $2,380,500') !== -1, 'checklist numbers filled from the math module');
    // sim: best path ends at 100% predictability and the top ending
    await page.goto(URL + '#run-brn-1'); await page.waitForSelector('.opts');
    const steps = BANK.runs[0].steps;
    for (let i = 0; i < steps.length; i++) {
      await page.locator('[data-act="run-pick"][data-j="' + steps[i].answer + '"]').click(); await page.waitForTimeout(120);
      const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
    }
    const end = await page.locator('main').textContent();
    ok(/100(\.0)?%/.test(end) && /A renewal the CFO trusts/.test(end), 'sim best path: 100% and the top ending');
    await fit(page, '390 sim result');

    // Phase 2a: economics checks, BR-7 tables, BRN-2 best path, role-plays without Claude, TMAY
    await page.goto(URL + '#lesson-ec-5'); await page.waitForSelector('[data-act="check-pick"]');
    ok(/Technology economics/.test(await page.locator('.playtop').textContent()), 'economics lesson header');
    const ec10 = BANK.modules[1].checks.find(c => c.id === 'EC-10');
    await page.locator('[data-act="check-pick"][data-id="EC-10"][data-j="' + ec10.answer + '"]').click(); await page.waitForTimeout(80);
    ok(/Right/.test(await page.locator('#check-ec-10 .verdict').textContent()), 'EC-10 keyed answer marks right');
    ok(await page.locator('.src a[href^="https://"]').count() === 1, 'lesson ec-5 lists its source');
    const b7 = BANK.craft.find(p => p.id === 'BR-7');
    ok(b7 && JSON.stringify(b7.sections).indexOf('Orderwell') !== -1 && JSON.stringify(b7.sections).indexOf('In house') !== -1, 'BR-7 tables rendered from data/br7.json');
    ok(b7.stages[1].checklist.indexOf('Order management notice is due in 15 days') !== -1, 'BR-7 checklist numbers filled');
    await page.goto(URL + '#run-brn-2'); await page.waitForSelector('.opts');
    const st2 = BANK.runs.find(r => r.id === 'BRN-2').steps;
    for (let i = 0; i < st2.length; i++) {
      await page.locator('[data-act="run-pick"][data-j="' + st2[i].answer + '"]').click(); await page.waitForTimeout(120);
      const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
    }
    const end2 = await page.locator('main').textContent();
    ok(/100(\.0)?%/.test(end2) && /Costs that scale with value/.test(end2), 'BRN-2 best path: 100% and the top ending');
    await page.goto(URL + '#run-brn-2'); await page.waitForTimeout(150);
    await page.locator('[data-act="run-replay"]').click(); await page.waitForTimeout(120);
    await page.locator('[data-act="run-pick"][data-j="' + ((st2[0].answer + 1) % 4) + '"]').first().click(); await page.waitForTimeout(120);
    ok(/BRN-2-01|Q1/.test(await page.locator('main').textContent()), 'BRN-2 replay and a wrong pick render');
    for (const id of ['brl-1', 'brl-2', 'brl-3']) {
      await page.goto(URL + '#rp-' + id); await page.waitForSelector('.fbblock');
      ok(/opens with/.test(await page.locator('main').textContent()), 'role-play ' + id + ' shows the opening line without Claude');
    }
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.secrow');
    ok(await page.locator('#cio-role-plays .itemrow').count() === 3 && await page.locator('#cio-cost-sim .itemrow').count() === 1 && await page.locator('#cio-first-90 .itemrow').count() === 1 && await page.locator('#cio-economics .itemrow').count() === 8, 'lane lists the Phase 2a content (economics now has ec-6)');
    await page.evaluate(() => { BANK.tmay.pendingOk = true; location.hash = '#lane-ai-leadership'; }); await page.waitForTimeout(100);
    await page.evaluate(() => { location.hash = '#tmay-cio'; }); await page.waitForTimeout(150);
    ok(await page.locator('.beat').count() === 0, 'TMAY route stays closed while pending');
    await page.evaluate(() => { BANK.tmay.pendingOk = false; location.hash = '#lane-cio'; }); await page.waitForTimeout(100);
    await page.evaluate(() => { location.hash = '#tmay-cio'; }); await page.waitForSelector('.beat');
    ok(await page.locator('.beat').count() === 5 && await page.locator('.beat.stressed').count() === 2, 'TMAY: five beats, two stressed');
    const secs = await page.locator('.beat .secs').allTextContents();
    const lo = secs.reduce((a, x) => a + +x.split(/\D+/)[0], 0), hi = secs.reduce((a, x) => a + +x.split(/\D+/)[1], 0);
    ok(Math.abs(lo - 60) <= 1 && Math.abs(hi - 75) <= 1, 'TMAY budgets sum to about 60 and 75 seconds (' + lo + ', ' + hi + ')');
    for (const [tl, cues] of [['data-leadership', 'Towers Watson,Greyhound'], ['cto', 'IBM,Your own business'], ['ciso', 'IBM,RealPage'], ['ai-leadership', 'IBM,Your own business']]) {
      await page.evaluate(h => { location.hash = h; }, '#tmay-' + tl); await page.waitForTimeout(120); await page.waitForSelector('.beat');
      const st = (await page.locator('.beat.stressed b').allTextContents()).map(x => x.replace(/^\d+\. /, '')).join(',');
      const ts = await page.locator('.beat .secs').allTextContents(), tlo = ts.reduce((a, x) => a + +x.split(/\D+/)[0], 0), thi = ts.reduce((a, x) => a + +x.split(/\D+/)[1], 0);
      ok(await page.locator('.beat').count() === 5 && st === cues && Math.abs(tlo - 60) <= 1 && Math.abs(thi - 75) <= 1 && await page.locator('.closes, .card p b').count() > 5, tl + ' TMAY: five beats, stresses ' + cues + ', budgets ' + tlo + ' and ' + thi); }
    ok(await page.locator('a[href="https://claude.ai/artifact/J5TiiDwLanHF9oMU1UFPJ6#practice"]').count() === 1, 'TMAY links the bank’s career introduction');
    ok(!/I started at Towers Watson/.test(JSON.stringify(BANK)), 'no Story Bank text is copied into the page');
    await ctx.close();
  }

  // ---- 2c. Phase 2b: AI leadership lane
  {
    const { ctx, page } = await newPage();
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    const BANK = await page.evaluate(() => BANK);
    await act(page, 'lane', 'ai-leadership'); await page.waitForSelector('.secrow');
    ok(/#lane-ai-leadership$/.test(page.url()), 'opening AI leadership sets #lane-ai-leadership');
    ok(await page.locator('.secrow').count() === 21 && await page.locator('.secrow .soon').count() === 0, 'AI lane lists 21 sections, all built');
    const roles = await page.locator('.roles .pill').allTextContents();
    ok(roles.join('|') === 'Director of AI Enablement|AI Program Lead|AI Governance Lead|Head of AI Transformation|VP/SVP Enterprise AI|Head of AI|Chief AI Officer (CAIO)', 'AI lane shows its seven titles');
    const n = sel => page.locator(sel + ' .itemrow').count();
    ok(await n('#ai-leadership-strategy') === 7 && await n('#ai-leadership-operating-model') === 6 && await n('#ai-leadership-economics') === 8, 'AI lane: 7 strategy lessons (as-7, AA-9), shared operating model (6) and economics (8)');
    ok(await n('#ai-leadership-cost-sim') === 1 && await n('#ai-leadership-rollout-sim') === 1 && await n('#ai-leadership-intake-sim') === 1, 'AI lane: BRN-2 cross-listed, rollout and intake sims');
    ok(await n('#ai-leadership-packets') === 6 && await n('#ai-leadership-first-90') === 1 && await n('#ai-leadership-role-plays') === 5 && await n('#ai-leadership-behavioral') === 1, 'AI lane: 6 packets (BR-19, BR-20 added), first 90 days, 5 role-plays, prompts');
    ok(await page.locator('#ai-leadership-cost-sim a[href="#run-brn-2"]').count() === 1, 'BRN-2 listed in the AI lane under its own id');
    const links = await page.locator('#ai-leadership-links a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
    ok(links.length === 13 && links.every(h => /^https:\/\/claude\.ai\/artifact\/(QYnRq1waW4tqzRKHHVBD7H|1kZMmGtxwBPidFEo3Uwfea)#[a-z0-9-]+$/.test(h)), 'links section: 13 links to Inspect & Adapt and Dry Run routes (' + links.length + ')');
    ok(['#deck-aigp', '#deck-aigov', '#deck-ab731', '#packet-cf-6', '#ai-c-en-01'].every(r => links.some(h => h.endsWith(r))), 'links include the AIGP, AI governance and AB-731 decks, CF-6 and AIPM-EN-01');
    ok(await page.locator('#ai-leadership-strategy .cchip.draft').count() === 7 && await page.locator('#ai-leadership-packets .cchip.draft').count() === 5 && await page.locator('#ai-leadership-role-plays .cchip.draft').count() === 5, 'Phase 2b and 5a items labelled Draft (BR-10 reviewed Nov 29)');
    ok(await page.locator('#ai-leadership-operating-model .cchip.draft').count() === 0, 'shared reviewed lessons stay unlabelled in the AI lane');
    // a shared lesson opened from the AI lane returns to the AI lane; from the CIO lane, to the CIO lane
    await page.locator('#ai-leadership-economics a[href="#lesson-ec-6"]').click(); await page.waitForSelector('[data-act="check-pick"]');
    ok(/Back to the AI leadership lane/.test(await page.locator('main').textContent()), 'ec-6 opened from the AI lane links back to it');
    ok(await page.locator('[data-act="check-pick"][data-id^="EC-1"]').count() === 16, 'ec-6 shows four checks');
    const ec11 = BANK.modules[1].checks.find(c => c.id === 'EC-11');
    await page.locator('[data-act="check-pick"][data-id="EC-11"][data-j="' + ec11.answer + '"]').click(); await page.waitForTimeout(80);
    ok(/Right/.test(await page.locator('#check-ec-11 .verdict').textContent()) && /\$3\.86/.test(await page.locator('#check-ec-11').textContent()), 'EC-11 keyed answer $3.86 marks right');
    await page.locator('.playtop [data-act="lane"]').click(); await page.waitForSelector('.secrow');
    ok(/#lane-ai-leadership$/.test(page.url()) || await page.locator('#ai-leadership-strategy').count() === 1, 'lesson back button returns to the AI lane');
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.secrow');
    await page.locator('#cio-economics a[href="#lesson-ec-1"]').click(); await page.waitForSelector('[data-act="check-pick"]');
    ok(/Back to the CIO lane/.test(await page.locator('main').textContent()), 'ec-1 opened from the CIO lane links back to it');
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.secrow');
    ok(await page.locator('#cio-economics .itemrow').count() === 8 && await page.locator('#cio-cost-sim .itemrow').count() === 1, 'CIO lane now lists 8 economics lessons, BRN-2 still once');
    // strategy lesson and checks
    await page.goto(URL + '#lesson-as-5'); await page.waitForSelector('[data-act="check-pick"]');
    ok(/AI strategy and portfolio/.test(await page.locator('.playtop').textContent()) && await page.locator('.src a[href^="https://metr.org/"]').count() === 1, 'as-5 opens with its METR source');
    const as9 = BANK.modules[2].checks.find(c => c.id === 'AS-09');
    await page.locator('[data-act="check-pick"][data-id="AS-09"][data-j="' + as9.answer + '"]').click(); await page.waitForTimeout(80);
    ok(/Right/.test(await page.locator('#check-as-09 .verdict').textContent()), 'AS-09 keyed answer marks right');
    ok(BANK.modules[2].lessons.every(l => l.body.every(p => /\((Read|Relayed|Inferred)/.test(p))), 'every strategy paragraph carries a tier tag');
    // prompts
    await page.goto(URL + '#prompts-ai-leadership'); await page.waitForSelector('.stem');
    ok(await page.locator('.stem').count() === 12, '12 AI leadership prompts');
    ok(/Back to the AI leadership lane/.test(await page.locator('.playtop [data-act="lane"]').getAttribute('aria-label')), 'prompts screen links back to the AI lane');
    const ph = await page.locator('.src a').evaluateAll(a => a.map(x => x.getAttribute('href')));
    ok(ph.length === 24 && ph.every(h => /^https:\/\/claude\.ai\/artifact\/J5TiiDwLanHF9oMU1UFPJ6#(story-\d+|f\d+)$/.test(h)), 'AI prompts link Story Bank cards (' + ph.length + ')');
    await page.goto(URL + '#prompts-cio'); await page.waitForSelector('.stem');
    ok(await page.locator('.stem').count() === 10, 'CIO prompts unchanged at 10');
    // packets: numbers and tables from the data files
    const pk = id => BANK.craft.find(p => p.id === id);
    { const t8 = JSON.stringify(pk('BR-8').sections); ok(t8.indexOf('Auto-deny low-value claims') !== -1 && t8.indexOf('R-020') !== -1 && t8.indexOf('R-021') === -1 && /Total[^0-9]+200[^0-9]+11/.test(t8), 'BR-8 tables: the 20 shown rows and the category totals (200, 11 high risk) from data/br8.json'); }
    ok(pk('BR-8').stages[1].checklist.indexOf('Top five: R-003, R-020, R-006, R-018, R-010') !== -1, 'BR-8 top five filled from the math module');
    ok(pk('BR-9').stages[1].checklist.indexOf('Measured capacity $4,305,600 a year') !== -1, 'BR-9 measured case filled');
    ok(pk('BR-10').stages[1].checklist.indexOf('Total $894,000, $298 a person') !== -1, 'BR-10 full cost filled');
    ok(pk('BR-19').stages[1].checklist.indexOf('221 workshops (151 office, 70 frontline)') !== -1 && pk('BR-19').stages[1].checklist.indexOf('Champion time $45,625') !== -1 && pk('BR-19').stages[1].checklist.indexOf('Busiest champions run 4 workshops, 16 hours') !== -1, 'BR-19 workshops, hours and cost filled');
    ok(pk('BR-20').stages[1].checklist.indexOf('560 hours in all, $11,520 of staff time') !== -1 && pk('BR-20').stages[3].checklist.indexOf('255 hours, $15,300') !== -1, 'BR-20 hours and costs filled');
    { const a7 = BANK.modules[2].lessons.find(l => l.id === 'as-7'); ok(a7 && a7.sources.length === 5 && a7.sources.every(x => x[2] === 'Read') && BANK.modules[2].checks.filter(c => c.lesson === 'as-7').length === 2, 'as-7 has five Read sources and two checks'); }
    ok(pk('BR-11').stages[1].checklist.indexOf('Home underwriting notice is due in 10 days') !== -1 && JSON.stringify(pk('BR-11').sections).indexOf('Quarrel Labs') !== -1, 'BR-11 notice date and tables filled');
    await page.goto(URL + '#stage-br-8-2'); await page.waitForSelector('#craft-text');
    ok(/Corrected ranking/.test(await page.locator('main').textContent()), 'stage BR-8.2 opens');
    // sims: best path to 100% and the top ending
    for (const [rid, top] of [['BRN-3', 'Adoption the CFO can count'], ['BRN-4', 'A queue people trust']]) {
      await page.goto(URL + '#run-' + rid.toLowerCase()); await page.waitForSelector('.opts');
      const st = BANK.runs.find(r => r.id === rid).steps;
      for (let i = 0; i < st.length; i++) {
        await page.locator('[data-act="run-pick"][data-j="' + st[i].answer + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const end = await page.locator('main').textContent();
      ok(/100(\.0)?%/.test(end) && end.indexOf(top) !== -1, rid + ' best path: 100% and the top ending');
    }
    // a promising-the-survey path on BRN-3 lands below 100%
    await page.goto(URL + '#run-brn-3'); await page.waitForTimeout(150);
    await page.locator('[data-act="run-replay"]').click(); await page.waitForTimeout(120);
    { const st = BANK.runs.find(r => r.id === 'BRN-3').steps;
      for (let i = 0; i < st.length; i++) {
        const j = i === 3 ? st[i].options.findIndex(o => /survey’s/.test(o)) : st[i].answer;
        await page.locator('[data-act="run-pick"][data-j="' + j + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const m = /Predictability\s*(\d+(\.\d)?)%/.exec(await page.locator('main').textContent());
      ok(m && +m[1] < 100, 'BRN-3: promising survey hours lowers predictability (' + (m && m[1]) + '%)'); }
    for (const id of ['brl-4', 'brl-5', 'brl-6']) {
      await page.goto(URL + '#rp-' + id); await page.waitForSelector('.fbblock');
      ok(/opens with/.test(await page.locator('main').textContent()), 'role-play ' + id + ' shows the opening line without Claude');
    }
    // ---- Phase 3a: data leadership lane
    for (const id of ['brl-7', 'brl-8']) {
      await page.goto(URL + '#rp-' + id); await page.waitForSelector('.fbblock');
      ok(/opens with/.test(await page.locator('main').textContent()), 'role-play ' + id + ' shows the opening line without Claude');
    }
    ok(BANK.roleplays.length === 17, 'seventeen role-plays (Phase 5a adds BRL-15..17)');
    await page.goto(URL + '#lane-data-leadership'); await page.waitForSelector('.secrow');
    { const n = sel => page.locator(sel + ' .itemrow').count();
      ok(await n('#data-leadership-data-strategy') === 6 && await n('#data-leadership-data-products') === 6 && await n('#data-leadership-operating-model') === 6 && await n('#data-leadership-economics') === 8, 'data lane: 6 + 6 module lessons, shared operating model (6) and economics (8)');
      ok(await n('#data-leadership-platform-sim') === 1 && await n('#data-leadership-first-90') === 1 && await n('#data-leadership-role-plays') === 3 && await n('#data-leadership-behavioral') === 1, 'data lane: BRN-5, BR-12, 3 role-plays, prompts');
      ok(await n('#data-leadership-tmay') === 1, 'data lane TMAY listed');
      const dl = await page.locator('#data-leadership-links a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(dl.length === 28 && ['#deck-cdmpdmf', '#cards-cdmpdmf', '#learn-cdmpdmf-13', '#deck-dp600', '#dp-c-06', '#de-c-07', '#mc-01', '#metrics'].every(r => dl.some(h => h.endsWith(r))), 'data lane links (' + dl.length + ')');
      ok(await page.locator('#data-leadership-data-strategy .cchip.draft').count() === 6 && await page.locator('#data-leadership-data-products .cchip.draft').count() === 6 && await page.locator('#data-leadership-platform-sim .cchip.draft').count() === 1 && await page.locator('#data-leadership-first-90 .cchip.draft').count() === 1, 'data lane new items carry Draft labels'); }
    // lesson keyed answers
    for (const [mid, cid, ls] of [['data-strategy', 'DST-03', 'dst-2'], ['data-products', 'DPV-05', 'dpv-3']]) {
      const m = BANK.modules.find(x => x.id === mid), c = m.checks.find(x => x.id === cid);
      await page.goto(URL + '#lesson-' + ls); await page.waitForSelector('[data-act="check-pick"]');
      await page.locator('[data-act="check-pick"][data-id="' + cid + '"][data-j="' + c.answer + '"]').click(); await page.waitForTimeout(80);
      ok(/Right/.test(await page.locator('#check-' + cid.toLowerCase() + ' .verdict').textContent()), cid + ' keyed answer marks right');
      ok(m.lessons.every(l => l.body.every(p => /\((Read|Relayed|Inferred)/.test(p))), mid + ': every paragraph carries a tier tag');
    }
    await page.goto(URL + '#lesson-ec-7'); await page.waitForSelector('[data-act="check-pick"]');
    { const ec = BANK.modules.find(x => x.id === 'economics').checks.find(x => x.id === 'EC-15');
      await page.locator('[data-act="check-pick"][data-id="EC-15"][data-j="' + ec.answer + '"]').click(); await page.waitForTimeout(80);
      ok(/Right/.test(await page.locator('#check-ec-15 .verdict').textContent()), 'EC-15 keyed answer marks right'); }
    // prompts
    await page.goto(URL + '#prompts-data-leadership'); await page.waitForSelector('.stem');
    ok(await page.locator('.stem').count() === 10, '10 data leadership prompts');
    { const ph2 = await page.locator('.src a').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(ph2.length === 20 && ph2.every(h => /^https:\/\/claude\.ai\/artifact\/J5TiiDwLanHF9oMU1UFPJ6#(story-\d+|f\d+)$/.test(h)), 'data prompts link Story Bank cards (' + ph2.length + ')'); }
    // BR-12: numbers, tables
    { const b12 = pk('BR-12'), tx = JSON.stringify(b12.sections);
      ok(b12.stages[0].checklist.indexOf('24 datasets costing $41,850 a month; 6 feed the board pack') !== -1, 'BR-12 stage 1 filled from the math module');
      ok(/Customer master/.test(tx) && /Supplier costs/.test(tx) && !/\{\{/.test(tx) && !/NaN|undefined/.test(tx), 'BR-12 tables filled, no placeholder left'); }
    // BRN-5 best path
    await page.goto(URL + '#run-brn-5'); await page.waitForSelector('.opts');
    { const st = BANK.runs.find(r => r.id === 'BRN-5').steps;
      for (let i = 0; i < st.length; i++) {
        await page.locator('[data-act="run-pick"][data-j="' + st[i].answer + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const end = await page.locator('main').textContent();
      ok(/100(\.0)?%/.test(end) && !/NaN|\{\{/.test(end), 'BRN-5 best path: 100% predictability'); }
    ok(BANK.runs.find(r => r.id === 'BRN-5').endings[0].title && new RegExp(BANK.runs.find(r => r.id === 'BRN-5').endings[0].title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(await page.locator('main').textContent()), 'BRN-5 best path reaches the top ending');
    // ---- Phase 3b: CTO lane
    for (const id of ['brl-9', 'brl-10', 'brl-11']) {
      await page.goto(URL + '#rp-' + id); await page.waitForSelector('.fbblock');
      ok(/opens with/.test(await page.locator('main').textContent()), 'role-play ' + id + ' shows the opening line without Claude');
    }
    await page.goto(URL + '#lane-cto'); await page.waitForSelector('.secrow');
    { const n = sel => page.locator(sel + ' .itemrow').count();
      ok(await page.locator('.secrow').count() === 20, 'CTO lane lists 20 sections');
      ok(await n('#cto-tech-strategy') === 6 && await n('#cto-engineering-delivery') === 6 && await n('#cto-operating-model') === 6 && await n('#cto-economics') === 8, 'CTO lane: 6 + 6 module lessons, shared operating model (6) and economics (8)');
      ok(await n('#cto-debt-sim') === 1 && await n('#cto-cost-sim') === 1 && await page.locator('#cto-cost-sim a[href="#run-brn-2"]').count() === 1 && await n('#cto-first-90') === 1 && await n('#cto-packets') === 1 && await n('#cto-role-plays') === 3 && await n('#cto-behavioral') === 1, 'CTO lane: BRN-6, BRN-2 under its own id, BR-13, BR-14, 3 role-plays, prompts');
      ok(await n('#cto-tmay') === 1, 'CTO lane TMAY listed');
      const cl = await page.locator('#cto-links a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(cl.length === 22 && ['#deck-togafea1', '#cards-togafea1', '#learn-togafea1-5', '#learn-itil5f-12', '#deck-palebm', '#learn-pal1-4', '#tp', '#tpm', '#tp-c-03', '#tp-q-10', '#eng-sd'].every(r => cl.some(h => h.endsWith(r))), 'CTO lane links (' + cl.length + ')');
      ok(await page.locator('#cto-tech-strategy .cchip.draft').count() === 6 && await page.locator('#cto-engineering-delivery .cchip.draft').count() === 6 && await page.locator('#cto-debt-sim .cchip.draft').count() === 1 && await page.locator('#cto-first-90 .cchip.draft').count() === 1 && await page.locator('#cto-packets .cchip.draft').count() === 1 && await page.locator('#cto-role-plays .cchip.draft').count() === 3, 'CTO lane new items carry Draft labels'); }
    await page.goto(URL + '#lane-cio'); await page.waitForSelector('.secrow');
    ok(await page.locator('#cio-cost-sim .itemrow').count() === 1 && await page.locator('#cio-economics .itemrow').count() === 8, 'CIO lane unchanged: BRN-2 once, 8 economics lessons');
    // every new keyed check marks right in the page, and every paragraph carries a tier tag
    for (const mid of ['tech-strategy', 'engineering-delivery']) {
      const m = BANK.modules.find(x => x.id === mid);
      ok(m.lessons.length === 6 && m.checks.length === 12 && m.checks.every(c => c.status === 'Draft' && c.levels.length), mid + ': 6 lessons, 12 Draft checks with levels');
      ok(m.lessons.every(l => l.body.every(p => /\((Read|Relayed|Inferred)/.test(p))), mid + ': every paragraph carries a tier tag');
      for (const l of m.lessons) {
        await page.goto(URL + '#lesson-' + l.id); await page.waitForSelector('[data-act="check-pick"]');
        for (const c of m.checks.filter(x => x.lesson === l.id)) {
          await page.locator('[data-act="check-pick"][data-id="' + c.id + '"][data-j="' + c.answer + '"]').click(); await page.waitForTimeout(60);
          ok(/Right/.test(await page.locator('#check-' + c.id.toLowerCase() + ' .verdict').textContent()), c.id + ' keyed answer marks right');
        }
      }
    }
    // prompts
    await page.goto(URL + '#prompts-cto'); await page.waitForSelector('.stem');
    ok(await page.locator('.stem').count() === 10, '10 CTO prompts');
    { const ph3 = await page.locator('.src a').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(ph3.length === 21 && ph3.every(h => /^https:\/\/claude\.ai\/artifact\/J5TiiDwLanHF9oMU1UFPJ6#(story-\d+|f\d+)$/.test(h)), 'CTO prompts link Story Bank cards (' + ph3.length + ')'); }
    // BR-13 and BR-14: numbers and tables from the data files
    { const b13 = pk('BR-13'), t13 = JSON.stringify(b13.sections);
      ok(b13.stages[0].checklist.indexOf('16 services costing $62,500 a month; 4 without an owning team, 2 of them customer-facing') !== -1, 'BR-13 stage 1 filled from the math module');
      ok(/Payments gateway/.test(t13) && /P1-08/.test(t13) && !/\{\{/.test(t13) && !/NaN|undefined/.test(t13), 'BR-13 tables filled from data/br13.json, no placeholder left');
      const b14 = pk('BR-14'), t14 = JSON.stringify(b14.sections);
      ok(b14.stages[2].checklist.indexOf('Payback 3.46 quarters') !== -1 && /Yard management/.test(t14) && !/\{\{|NaN|undefined/.test(t14), 'BR-14 filled from data/br14.json and the math module'); }
    // BRN-6 best path: 100% predictability and the top ending; a wrong Q2 pick lowers predictability
    await page.goto(URL + '#run-brn-6'); await page.waitForSelector('.opts');
    { const r6 = BANK.runs.find(r => r.id === 'BRN-6'), st = r6.steps;
      ok(r6.status === 'Draft' && r6.lane === 'cto' && st.length === 8, 'BRN-6: Draft, CTO lane, eight steps');
      for (let i = 0; i < st.length; i++) {
        await page.locator('[data-act="run-pick"][data-j="' + st[i].answer + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const end = await page.locator('main').textContent();
      ok(/100(\.0)?%/.test(end) && !/NaN|\{\{/.test(end), 'BRN-6 best path: 100% predictability');
      ok(end.indexOf(r6.endings[0].title) !== -1, 'BRN-6 best path reaches the top ending');
      await page.locator('[data-act="run-replay"]').click(); await page.waitForTimeout(120);
      for (let i = 0; i < st.length; i++) {
        const j = i === 1 ? st[1].options.findIndex(o => /^None/.test(o)) : st[i].answer;
        await page.locator('[data-act="run-pick"][data-j="' + j + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const m = /predictability\s*(\d+(\.\d)?)%/i.exec(await page.locator('main').textContent());
      ok(m && +m[1] < 100, 'BRN-6: holding back no capacity lowers predictability (' + (m && m[1]) + '%)'); }
    // ---- Phase 4a: shared risk module and the incident sims, in all four active lanes
    { const n = sel => page.locator(sel + ' .itemrow').count();
      for (const [ln, sims] of [['cio', ['brn-7']], ['ai-leadership', ['brn-8', 'brn-9']], ['data-leadership', ['brn-9']], ['cto', ['brn-7']], ['ciso', ['brn-7', 'brn-8', 'brn-9']]]) {
        await page.goto(URL + '#lane-' + ln); await page.waitForSelector('.secrow');
        ok(await n('#' + ln + '-risk') === 6 && await page.locator('#' + ln + '-risk .cchip.draft').count() === 6, ln + ' lane lists the risk module (6 Draft lessons)');
        ok(await n('#' + ln + '-incident-sim') === sims.length, ln + ' lane lists ' + sims.length + ' incident sim(s)');
        for (const id of sims) ok(await page.locator('#' + ln + '-incident-sim a[href="#run-' + id + '"]').count() === 1, ln + ' lane links ' + id + ' under its own id');
        ok(await page.locator('#' + ln + '-incident-sim .cchip.draft').count() === sims.length, ln + ' incident sims carry Draft labels');
      }
      await page.goto(URL + '#lane-data-leadership'); await page.waitForSelector('.secrow');
      ok(await page.locator('.secrow').count() === 18, 'data lane lists 18 sections'); }
    { const m = BANK.modules.find(x => x.id === 'risk');
      ok(m && m.lessons.length === 6 && m.checks.length === 12 && m.lessons.concat(m.checks).every(x => x.status === 'Draft' && x.levels.length), 'risk: 6 lessons, 12 Draft checks with levels');
      ok(m.lessons.every(l => l.body.every(p => /\((Read|Relayed|Inferred)/.test(p))), 'risk: every paragraph carries a tier tag');
      ok(!/\{\{|NaN|undefined/.test(JSON.stringify(m)), 'risk: no unfilled placeholder or NaN');
      for (const l of m.lessons) {
        await page.goto(URL + '#lesson-' + l.id); await page.waitForSelector('[data-act="check-pick"]');
        for (const c of m.checks.filter(x => x.lesson === l.id)) {
          await page.locator('[data-act="check-pick"][data-id="' + c.id + '"][data-j="' + c.answer + '"]').click(); await page.waitForTimeout(60);
          ok(/Right/.test(await page.locator('#check-' + c.id.toLowerCase() + ' .verdict').textContent()), c.id + ' keyed answer marks right');
        }
      } }
    // ---- Phase 4b: CISO lane
    for (const id of ['brl-12', 'brl-13', 'brl-14']) {
      await page.goto(URL + '#rp-' + id); await page.waitForSelector('.fbblock');
      ok(/opens with/.test(await page.locator('main').textContent()), 'role-play ' + id + ' shows the opening line without Claude');
    }
    await page.goto(URL + '#lane-ciso'); await page.waitForSelector('.secrow');
    { const n = sel => page.locator(sel + ' .itemrow').count();
      ok(await page.locator('.secrow').count() === 17 && await page.locator('.secrow .soon').count() === 0, 'CISO lane lists 17 sections, all built');
      const roles = await page.locator('.roles .pill').allTextContents();
      ok(['CISO', 'VP Information Security', 'Head of Security', 'Director of Security Operations', 'Director of Governance, Risk and Compliance'].every(r => roles.indexOf(r) !== -1), 'CISO lane shows its five titles');
      ok(await n('#ciso-security-program') === 6 && await n('#ciso-risk') === 6 && await n('#ciso-operating-model') === 6 && await n('#ciso-economics') === 8, 'CISO lane: 6 module lessons, shared risk (6), operating model (6) and economics (8)');
      ok(await n('#ciso-first-90') === 1 && await n('#ciso-packets') === 1 && await n('#ciso-role-plays') === 3 && await n('#ciso-behavioral') === 1, 'CISO lane: BR-15, BR-16, 3 role-plays, prompts');
      ok(await n('#ciso-tmay') === 1, 'CISO lane TMAY listed');
      const cl = await page.locator('#ciso-links a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(cl.length === 12 && ['#learn-az900-7', '#deck-az900', '#learn-cdmpdmf-7', '#deck-aigp', '#gdc', '#gd-gv-03', '#gd-gv-13', '#gd-cp-01', '#gd-cp-02', '#gd-cp-11'].every(r => cl.some(h => h.endsWith(r))), 'CISO lane links (' + cl.length + ')');
      ok(await page.locator('#ciso-security-program .cchip.draft').count() === 6 && await page.locator('#ciso-first-90 .cchip.draft').count() === 1 && await page.locator('#ciso-packets .cchip.draft').count() === 1 && await page.locator('#ciso-role-plays .cchip.draft').count() === 3, 'CISO lane new items carry Draft labels'); }
    { const m = BANK.modules.find(x => x.id === 'security-program');
      ok(m && m.lessons.length === 6 && m.checks.length === 12 && m.lessons.concat(m.checks).every(x => x.status === 'Draft' && x.levels.length), 'security-program: 6 lessons, 12 Draft checks with levels');
      ok(m.lessons.every(l => l.body.every(p => /\((Read|Relayed|Inferred)/.test(p))), 'security-program: every paragraph carries a tier tag');
      ok(!/\{\{|NaN|undefined/.test(JSON.stringify(m)), 'security-program: no unfilled placeholder or NaN');
      for (const l of m.lessons) {
        await page.goto(URL + '#lesson-' + l.id); await page.waitForSelector('[data-act="check-pick"]');
        for (const c of m.checks.filter(x => x.lesson === l.id)) {
          await page.locator('[data-act="check-pick"][data-id="' + c.id + '"][data-j="' + c.answer + '"]').click(); await page.waitForTimeout(60);
          ok(/Right/.test(await page.locator('#check-' + c.id.toLowerCase() + ' .verdict').textContent()), c.id + ' keyed answer marks right');
        }
      } }
    await page.goto(URL + '#prompts-ciso'); await page.waitForSelector('.stem');
    ok(await page.locator('.stem').count() === 10, '10 CISO prompts');
    { const h = await page.locator('.src a').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(h.length === 21 && h.every(x => /^https:\/\/claude\.ai\/artifact\/J5TiiDwLanHF9oMU1UFPJ6#(story-\d+|f\d+)$/.test(x)), 'CISO prompts link Story Bank cards (' + h.length + ')'); }
    { const b15 = pk('BR-15'), t15 = JSON.stringify(b15.sections), b16 = pk('BR-16'), t16 = JSON.stringify(b16.sections);
      ok(b15.stages[0].checklist.indexOf('5 KEV findings, 3 internet-facing, 2 with no owner; 4 past 14 days') !== -1, 'BR-15 stage 1 filled from the math module');
      ok(/Remote-access VPN appliance/.test(t15) && /T-10/.test(t15) && !/\{\{|NaN|undefined/.test(t15), 'BR-15 tables filled from data/br15.json, no placeholder left');
      ok(b16.stages[2].checklist.indexOf('I-1, I-2, I-3 for $950k, cutting $1,350k') !== -1 && /Q4/.test(t16) && /I-6/.test(t16) && !/\{\{|NaN|undefined/.test(t16), 'BR-16 filled from data/br16.json and the math module'); }
    // the stage clock is in every stage's text
    for (const rid of ['BRN-7', 'BRN-8', 'BRN-9']) {
      const r = BANK.runs.find(x => x.id === rid);
      ok(r.status === 'Draft' && r.section === 'incident-sim' && r.steps.length === 8, rid + ': Draft, incident-sim, eight steps');
      ok(r.steps.every(st => /^(\d+:\d\d after|Day \d+\.)/.test(st.stem) && /^(Hour \d+:\d\d|Day \d+)$/.test(st.phase)), rid + ': every stage says how long since detection');
      ok(!/\{\{|NaN|undefined/.test(JSON.stringify(r)), rid + ': no unfilled placeholder or NaN');
    }
    // best paths: 100% predictability and the top ending; a wrong pick with a promise lowers predictability
    for (const [rid, wrongStep, wrongRe] of [['BRN-7', 1, /^Wipe/], ['BRN-8', 2, /^Seats for all/], ['BRN-9', 4, /^Wait three weeks/]]) {
      const r = BANK.runs.find(x => x.id === rid), st = r.steps;
      await page.goto(URL + '#run-' + rid.toLowerCase()); await page.waitForSelector('.opts');
      for (let i = 0; i < st.length; i++) {
        await page.locator('[data-act="run-pick"][data-j="' + st[i].answer + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const end = await page.locator('main').textContent();
      ok(/100(\.0)?%/.test(end) && !/NaN|\{\{/.test(end), rid + ' best path: 100% predictability');
      ok(end.indexOf(r.endings[0].title) !== -1, rid + ' best path reaches the top ending');
      await page.locator('[data-act="run-replay"]').click(); await page.waitForTimeout(120);
      for (let i = 0; i < st.length; i++) {
        const j = i === wrongStep ? st[i].options.findIndex(o => wrongRe.test(o)) : st[i].answer;
        if (i === wrongStep) ok(j >= 0 && j !== st[i].answer, rid + ': wrong option found at step ' + (i + 1));
        await page.locator('[data-act="run-pick"][data-j="' + j + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const m = /predictability\s*(\d+(\.\d)?)%/i.exec(await page.locator('main').textContent());
      ok(m && +m[1] < 100, rid + ': the wrong promise lowers predictability (' + (m && m[1]) + '%)');
    }
    // BRN-7's flag: wiping at hour 1:30 changes the next stage's text
    { const st = BANK.runs.find(x => x.id === 'BRN-7').steps;
      await page.goto(URL + '#run-brn-7'); await page.waitForTimeout(150);
      if (await page.locator('[data-act="run-replay"]').count()) { await page.locator('[data-act="run-replay"]').first().click(); }
      await page.waitForSelector('.opts');
      await page.locator('[data-act="run-pick"][data-j="' + st[0].answer + '"]').click(); await page.waitForTimeout(120);
      { const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); } }
      await page.locator('[data-act="run-pick"][data-j="' + st[1].options.findIndex(o => /^Wipe/.test(o)) + '"]').click(); await page.waitForTimeout(120);
      { const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); } }
      ok(/destroyed the disk images/.test(await page.locator('main').textContent()), 'BRN-7: wiping at hour 1:30 shows in the next stage'); }
    ok(BANK.roleplays.every(r => /^You are talking with /.test(r.persona)), 'every role-play persona names who the learner is');
    ok(BANK.roleplays.every(r => /never say whether the leader’s answer, question or plan is good, fair/.test(r.persona)), 'every persona carries the no-verdict line (Nov 28)');
    { const src = require('fs').readFileSync(path.join(__dirname, 'index.src.html'), 'utf8');
      ok(/roleplay: \{[^}]*overall: 'mean'/.test(src), "role-play overall is the rounded mean of the lines (Nov 28)"); }
    ok(/auto-renews for three years unless notice is given within 15 days/.test(BANK.roleplays.find(r => r.id === 'BRL-1').brief), 'BRL-1 brief gives the renewal notice (Nov 28)');
    ok(/^Any exception, or the safe route that avoids one/.test(BANK.roleplays.find(r => r.id === 'BRL-13').rubric[2]), 'BRL-13 rubric line 3 covers the no-exception route (Nov 28)');
    // ---- Phase 5a: board, people and change, vendors (shared, every lane), BR-17, BR-18 (every lane), BRL-15..17
    for (const id of ['brl-15', 'brl-16', 'brl-17']) {
      await page.goto(URL + '#rp-' + id); await page.waitForSelector('.fbblock');
      ok(/opens with/.test(await page.locator('main').textContent()), 'role-play ' + id + ' shows the opening line without Claude');
    }
    for (const ln of ['cio', 'ai-leadership', 'data-leadership', 'cto', 'ciso']) {
      await page.goto(URL + '#lane-' + ln); await page.waitForSelector('.secrow');
      const n = sel => page.locator(sel + ' .itemrow').count();
      ok(await n('#' + ln + '-board') === 6 && await n('#' + ln + '-people-change') === 6 && await n('#' + ln + '-vendors') === 6, ln + ' lane lists the board, people and change, and vendor modules (6 lessons each)');
      ok(await page.locator('#' + ln + '-board-briefing a[href="#packet-br-18"]').count() === 1 && await page.locator('#' + ln + '-board-briefing .cchip.draft').count() === 1, ln + ' lane lists BR-18 with a Draft label');
      ok(await page.locator('#' + ln + '-board .cchip.draft').count() === 6 && await page.locator('#' + ln + '-people-change .cchip.draft').count() === 6 && await page.locator('#' + ln + '-vendors .cchip.draft').count() === 6, ln + ' lane: new module lessons carry Draft labels');
    }
    ok(await (async () => { await page.goto(URL + '#lane-ai-leadership'); await page.waitForSelector('.secrow'); return page.locator('#ai-leadership-packets a[href="#packet-br-17"]').count(); })() === 1, 'AI lane lists BR-17');
    for (const [lid, bid] of [['pc-3', 'chm1-1'], ['pc-4', 'chm1-1'], ['pc-5', 'chm1-5'], ['pc-6', 'chm1-2']]) {
      await page.goto(URL + '#lesson-' + lid); await page.waitForSelector('[data-act="check-pick"]');
      ok(await page.locator('a[href="https://claude.ai/artifact/NcnNXDQ9Q86Lppapc1VSUW#lesson-' + bid + '"]').count() === 1, lid + ' links Bench Strength ' + bid);
    }
    for (const [mid, pre] of [['board', 'bd'], ['people-change', 'pc'], ['vendors', 'bv']]) {
      const m = BANK.modules.find(x => x.id === mid);
      ok(m && m.lessons.length === 6 && m.checks.length === 12 && m.lessons.concat(m.checks).every(x => x.status === 'Draft' && x.levels.length), mid + ': 6 lessons, 12 Draft checks with levels');
      ok(m.lessons.every(l => l.id.indexOf(pre + '-') === 0 && l.body.every(p => /\((Read|Relayed|Inferred)/.test(p))), mid + ': every paragraph carries a tier tag');
      ok(!/\{\{|NaN|undefined/.test(JSON.stringify(m)), mid + ': no unfilled placeholder or NaN');
      for (const l of m.lessons) {
        await page.goto(URL + '#lesson-' + l.id); await page.waitForSelector('[data-act="check-pick"]');
        for (const c of m.checks.filter(x => x.lesson === l.id)) {
          await page.locator('[data-act="check-pick"][data-id="' + c.id + '"][data-j="' + c.answer + '"]').click(); await page.waitForTimeout(60);
          ok(/Right/.test(await page.locator('#check-' + c.id.toLowerCase() + ' .verdict').textContent()), c.id + ' keyed answer marks right');
        }
      }
    }
    // ---- Phase 5b: BRN-10 (every lane), BRN-11 (AI lane), case interviews BR-21..25, AI TMAY held back
    for (const [ln, cs] of [['cio', 'br-21'], ['ai-leadership', 'br-22'], ['data-leadership', 'br-23'], ['cto', 'br-24'], ['ciso', 'br-25']]) {
      await page.goto(URL + '#lane-' + ln); await page.waitForSelector('.secrow');
      ok(await page.locator('#' + ln + '-opmodel-sim a[href="#run-brn-10"]').count() === 1 && await page.locator('#' + ln + '-cases a[href="#packet-' + cs + '"]').count() === 1, ln + ' lane lists BRN-10 and its case interview ' + cs.toUpperCase());
      ok(await page.locator('#' + ln + '-cases .cchip.draft').count() === 1 && await page.locator('#' + ln + '-opmodel-sim .cchip.draft').count() === 1, ln + ' lane: BRN-10 and the case carry Draft labels');
    }
    { await page.goto(URL + '#lane-ai-leadership'); await page.waitForSelector('.secrow');
      ok(await page.locator('#ai-leadership-portfolio-sim a[href="#run-brn-11"]').count() === 1, 'AI lane lists BRN-11');
      ok(await page.locator('#ai-leadership-tmay .itemrow').count() === 1, 'AI lane TMAY listed');
      ok(BANK.tmayAi.closes.length === 7 && BANK.tmayAi.pendingOk === false, 'AI TMAY: seven closes, shown (approved Nov 29)'); }
    for (const [id, wrongRe, label] of [['BRN-10', /^Central throughout/, 'central throughout'], ['BRN-11', /largest claimed value/, 'scaling by claimed value']]) {
      const r = BANK.runs.find(x => x.id === id), st = r.steps, wi = id === 'BRN-10' ? 0 : 3;
      ok(r.status === 'Draft' && st.length === 8 && !/\{\{|NaN|undefined/.test(JSON.stringify(r)), id + ': Draft, eight steps, filled');
      await page.goto(URL + '#run-' + id.toLowerCase()); await page.waitForSelector('.opts');
      for (let i = 0; i < st.length; i++) {
        await page.locator('[data-act="run-pick"][data-j="' + st[i].answer + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const end = await page.locator('main').textContent();
      ok(/100(\.0)?%/.test(end) && !/NaN|\{\{/.test(end) && end.indexOf(r.endings[0].title) !== -1, id + ' best path: 100% predictability and the top ending');
      await page.locator('[data-act="run-replay"]').click(); await page.waitForTimeout(120);
      for (let i = 0; i < st.length; i++) {
        const j = i === wi ? st[i].options.findIndex(o => wrongRe.test(o)) : st[i].answer;
        await page.locator('[data-act="run-pick"][data-j="' + j + '"]').click(); await page.waitForTimeout(120);
        const nx = page.locator('[data-act="run-next"]'); if (await nx.count()) { await nx.first().click(); await page.waitForTimeout(120); }
      }
      const m = /predictability\s*(\d+(\.\d)?)%/i.exec(await page.locator('main').textContent());
      ok(m && +m[1] < 100, id + ': ' + label + ' lowers predictability (' + (m && m[1]) + '%)');
    }
    { const t = ['BR-21', 'BR-22', 'BR-23', 'BR-24', 'BR-25'].map(id => pk(id));
      ok(t.every(p => p.stages.length === 1 && p.status === 'Draft' && !/\{\{|NaN|undefined/.test(JSON.stringify(p.sections))), 'case interviews: one stage each, Draft, filled');
      ok(t[0].stages[0].checklist[0] === 'Computes $5,300k found and $4,700k left: 31.33% of the change budget', 'BR-19 checklist filled from the math module'); }
    { const b17 = pk('BR-17'), t17 = JSON.stringify(b17.sections), b18 = pk('BR-18'), t18 = JSON.stringify(b18.sections);
      ok(b17.stages[0].checklist.indexOf('High tier: A-05, A-08, A-12, A-14, A-15') !== -1 && /Translation browser extension/.test(t17) && !/\{\{|NaN|undefined/.test(t17), 'BR-17 filled from data/br17.json and the math module');
      ok(b18.stages[2].checklist.indexOf('J-1, J-2, J-4 for $1,450k, $1,670k of value') !== -1 && /Route optimization/.test(t18) && /"Q4","92","95"/.test(t18) && !/\{\{|NaN|undefined/.test(t18), 'BR-18 filled from data/br18.json and the math module');
      ok(JSON.stringify(b18.alsoIn) === JSON.stringify(['ai-leadership', 'data-leadership', 'cto', 'ciso']), 'BR-18 is listed in every lane'); }
    await ctx.close();
  }

  // ---- 3. idle-write check (study-kit's method): a database that returns keys sorted; no writes once idle
  {
    // The stand-in database lives in the test process (exposeBinding), so it survives the reload that plays the
    // second device. An earlier version kept it in sessionStorage, which came back empty after the file:// reload in
    // 4 of 20 runs (Measured Nov 24); that was the intermittent "second device" failure.
    const STORE = {};
    const { ctx, page } = await newPage({ __bindings: { __dbGet: () => JSON.stringify(STORE), __dbPut: (src, p, d) => { STORE[p] = d; } } }, () => {
      const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { o[k] = sortKeys(v[k]); return o; }, {}) : v;
      // docs live in sessionStorage so a reload acts like a second device (localStorage cleared, account kept)
      const docs = {}, ready = window.__dbGet().then(j => Object.assign(docs, JSON.parse(j))), sets = {}; window.__docs = docs; window.__sets = sets;
      const mkRef = p => { const ls = []; const snap = () => ({ exists: !!docs[p], data: () => docs[p] ? JSON.parse(JSON.stringify(docs[p])) : undefined });
        return { set: async d => { sets[p] = (sets[p] || 0) + 1; docs[p] = sortKeys(JSON.parse(JSON.stringify(d))); window.__dbPut(p, docs[p]); setTimeout(() => ls.forEach(f => f(snap())), 5); }, onSnapshot: next => { ls.push(next); ready.then(() => setTimeout(() => next(snap()), 30)); return () => {}; } }; };
      const refs = {}, db = { doc: p => refs[p] || (refs[p] = mkRef(p)) };
      window.claude = { use: async n => n === 'db' ? db : n === 'user' ? { id: async () => 'u_loop' } : null };
    });
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await page.waitForTimeout(800);
    ok(/Saved to your account/.test(await page.locator('#prefs-saved').textContent()), 'save line shows the account once db attaches');
    await act(page, 'level', 'director');
    await act(page, 'lane', 'cio'); await page.waitForSelector('.secrow');
    await page.waitForTimeout(5000);
    const n = await page.evaluate(() => Object.assign({}, window.__sets));
    await page.waitForTimeout(3000);
    const n2 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok((n['data/users/u_loop/prefs'] || 0) >= 1, 'idle-write: prefs document written (' + JSON.stringify(n) + ')');
    ok(JSON.stringify(n2) === JSON.stringify(n), 'idle-write: no further writes once idle (' + JSON.stringify(n) + ' then ' + JSON.stringify(n2) + ')');
    ok(!n['data/users/u_loop/craft'] && !n['data/users/u_loop/sims'], 'idle-write: empty Craft and Simulations documents are never written');
    const d = await page.evaluate(() => window.__docs['data/users/u_loop/prefs']);
    ok(d && d.prefs && d.prefs.levels && d.prefs.levels.v.join() === 'vp,c-level' && d.prefs.lane.v === 'cio', 'idle-write: prefs hold the filter and lane ' + JSON.stringify(d && d.prefs));
    // a second device: the stored copy loads, and loading it writes nothing
    await page.evaluate(() => localStorage.clear()); await page.goto(URL); await page.reload(); await page.waitForSelector('.lanebtn'); await page.waitForTimeout(3000);
    ok(await page.locator('[data-act="level"][aria-pressed="true"]').count() === 2, 'second device: filter comes from the account');
    const n3 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n3) === '{}', 'second device: loading writes nothing (' + JSON.stringify(n3) + ')');
    await ctx.close();
  }

  await browser.close();
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  console.log(pass + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
