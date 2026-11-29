"""Second, independent computation of every number in math/numbers.js, using exact decimal arithmetic.
Written from the rules in the packet and simulation text, not translated from the JS. build.js runs this and
fails if any value differs from the JS result by more than half a cent. Prints {path: value} as JSON."""
import json
import math
from decimal import Decimal as D, ROUND_HALF_UP

def c(x):  # round to the cent
    return D(x).quantize(D('0.01'), rounding=ROUND_HALF_UP)

def k(x):  # dollars to $k, 2 decimals
    return c(D(x) / 1000)

out = {}
def put(key, v):
    out[key] = float(v) if isinstance(v, D) else v

# ---- BRN-1 renewal simulation (fictional prices)
crm_price, crm_lic, crm_active, crm_inactive = D(1380), 650, 512, 41
crm_right = math.ceil(crm_active * 11 / 10)            # active users plus a 10% buffer, rounded up
for kk, v in [('crmPrice', 1380), ('crmLicensed', crm_lic), ('crmActive', crm_active), ('crmInactive180', crm_inactive), ('crmRight', crm_right)]:
    put(kk, v)
right_save = c((crm_lic - crm_right) * crm_price)
tight_save = c((crm_lic - crm_active) * crm_price)
re_add, re_months = 52, 6
re_add_cost = c(re_add * crm_price * re_months / D(12))
put('crmRightSave', right_save); put('crmTightSave', tight_save); put('reAdd', re_add); put('reAddMonths', re_months); put('reAddCost', re_add_cost)

suite, ent, dep, leavers, months = D(264), 1900, 2014, 96, 5
over, over_clean = dep - ent, dep - leavers - ent
true_up = c(over * suite * months / D(12))
true_up_clean = c(over_clean * suite * months / D(12))
for kk, v in [('suitePrice', 264), ('entitled', ent), ('deployed', dep), ('leavers', leavers), ('monthsLeft', months), ('over', over), ('overClean', over_clean)]:
    put(kk, v)
put('trueUp', true_up); put('trueUpClean', true_up_clean); put('trueUpAvoided', true_up - true_up_clean)

tally, t_seats, t_active, tier_min, migration = D(960), 180, 150, 700, D(38000)
tier = c(crm_price * D('0.88'))
baseline = crm_right * crm_price + t_seats * tally
keep_both = crm_right * crm_price + t_active * tally
cons_seats, cons_all = crm_right + t_active, crm_right + t_seats
cons_cost, cons_all_cost = c(cons_seats * tier), c(cons_all * tier)
for kk, v in [('tallyPrice', 960), ('tallySeats', t_seats), ('tallyActive', t_active), ('tierMin', tier_min), ('tierDiscPct', 12), ('migration', migration),
              ('tierPrice', tier), ('baseline', baseline), ('keepBoth', keep_both), ('consSeats', cons_seats), ('consAllSeats', cons_all),
              ('consCost', cons_cost), ('consAllCost', cons_all_cost), ('keepBothSave', baseline - keep_both), ('consGross', baseline - cons_cost),
              ('consNet', baseline - cons_cost - migration), ('consAllNet', baseline - cons_all_cost - migration)]:
    put(kk, v)

y1 = cons_cost
roll3 = c(y1 + y1 * D('1.07') + y1 * D('1.07') * D('1.07'))
lock3 = c(y1 * 3)
put('upliftPct', 7); put('year1', y1); put('roll3', roll3); put('lock3', lock3); put('termSave', roll3 - lock3)
put('termSaveY2', c(y1 * D('0.07'))); put('termSaveY3', c(y1 * (D('1.07') ** 2 - 1)))
put('flexPct', 5); put('overbuySeats', 800); put('overbuyCost3', c(800 * tier * 3))

prem, power = D(420), 60
put('premium', 420); put('power', power)
put('upsellAll', c(cons_seats * prem)); put('upsellPower', c(power * prem)); put('upsellSwapDisc', c(cons_cost * D('0.02')))

put('startK', 50)
cons_net = baseline - cons_cost - migration
put('bestPathK', c(50 + k(right_save) + k(true_up - true_up_clean) + k(cons_net)))
put('pv.s1.right', k(right_save)); put('pv.s1.tight', k(tight_save)); put('pv.s1.reAdd', -k(re_add_cost))
put('pv.s2.avoided', k(true_up - true_up_clean)); put('pv.s2.cut', k(true_up))
put('pv.s3.cons', k(cons_net)); put('pv.s3.keep', k(baseline - keep_both)); put('pv.s3.allPlanned', k(cons_net)); put('pv.s3.allActual', k(baseline - cons_all_cost - migration))

# ---- BR-1
per_user, acq_users, acq_erp, mig, integ, integ_run, syn = D(1200), 260, D(310000), D(1400000), D(220000), D(40000), D(450000)
ext_cost = c(acq_erp * D('1.15'))
users23 = c(acq_users * per_user * 2)
opt_a = mig + users23 + ext_cost
opt_b = acq_erp * 3 + integ + integ_run * 3
for kk, v in [('perUser', per_user), ('acqUsers', acq_users), ('acqErp', acq_erp), ('migErp', mig), ('extPct', 15), ('integ', integ), ('integRun', integ_run),
              ('synergy', syn), ('extCost', ext_cost), ('usersY23', users23), ('noticeMonths', 1), ('optA', opt_a), ('optB', opt_b),
              ('synergy2', syn * 2), ('optANet', opt_a - syn * 2), ('gap', opt_a - syn * 2 - opt_b), ('breakEvenSynergy', c((opt_a - opt_b) / 2))]:
    put('b1.' + kk, v)

# ---- BR-2
p_seat, a_seat, a_seats, a_acc, overlap = D(150), D(96), 95, 6800, 1240
a_cost, add_cost = a_seat * a_seats * 12, p_seat * a_seats * 12
for kk, v in [('pSeat', p_seat), ('aSeat', a_seat), ('aSeats', a_seats), ('aAccounts', a_acc), ('overlap', overlap), ('aCost', a_cost), ('addCost', add_cost),
              ('dupPct', float(D(overlap * 100) / a_acc).__round__(1)), ('delta', add_cost - a_cost)]:
    put('b2.' + kk, v)

# ---- BR-3
host, arch_once, arch_year = D(14000), D(38000), D(6000)
for kk, v in [('host', host), ('archOnce', arch_once), ('archYear', arch_year), ('hostYear', host * 12), ('archMonth', arch_year / 12),
              ('paybackMonths', (arch_once / (host - arch_year / 12)).quantize(D('0.01'), rounding=ROUND_HALF_UP)),
              ('firstYearSave', host * 12 - arch_once - arch_year)]:
    put('b3.' + kk, v)

# ---- BR-4
lic = D(5000000)
for kk, v in [('lic', lic), ('maintPct', 22), ('extPts', 2), ('maint', lic * D('0.22')), ('extYear', lic * D('0.02')), ('ext3', lic * D('0.02') * 3), ('maintExt', lic * D('0.24'))]:
    put('b4.' + kk, v)

# ---- BR-5
fields = 1140
for kk, v in [('fields', fields), ('deadPct', 61), ('breaks', 9), ('hoursRelease', 120), ('releases', 2), ('rate', 95),
              ('deadFields', int((D(fields) * D('0.61')).quantize(D(1), rounding=ROUND_HALF_UP))), ('hoursYear', 240), ('costYear', D(240) * 95)]:
    put('b5.' + kk, v)

# ---- BR-6: TIME quadrant from business value (functional fit) and technical fit, 3 or above counts as high
apps = [('Order hub', 5, 4, 420000), ('Field service app', 4, 2, 185000), ('Old intranet', 1, 2, 64000), ('Expense tool', 2, 4, 38000),
        ('Payroll bridge', 2, 1, 51000), ('Quote builder A', 3, 3, 72000), ('Quote builder B', 2, 2, 69000), ('Data warehouse', 5, 3, 310000),
        ('Shipping labels', 4, 1, 47000), ('Survey tool', 1, 4, 12000)]
def quad(v, f):
    hi_v, hi_f = v >= 3, f >= 3
    return {(True, True): 'Invest', (True, False): 'Migrate', (False, True): 'Tolerate', (False, False): 'Eliminate'}[(hi_v, hi_f)]
by = {}
for i, (n, v, f, cost) in enumerate(apps):
    q = quad(v, f)
    for kk, val in [('name', n), ('value', v), ('fit', f), ('cost', cost), ('quad', q)]:
        put('b6.apps.%d.%s' % (i, kk), val)
    by[q] = by.get(q, 0) + cost
for q, v in by.items():
    put('b6.byQuad.' + q, v)
put('b6.total', sum(a[3] for a in apps))

# ---- EC-07, EC-10
put('ec.spendUp', 40); put('ec.ordersX', 2); put('ec.perOrderDropPct', int(((1 - D('1.4') / 2) * 100).quantize(D(1), rounding=ROUND_HALF_UP)))
put('ec.selfFixed', 52000); put('ec.perReq', 0.006); put('ec.breakEvenM', float((D(52000) / D('0.006') / D(1000000)).quantize(D('0.1'), rounding=ROUND_HALF_UP)))

# ---- BRL-1
put('rp.itBudget', 16000000); put('rp.cutPct', 15); put('rp.cut', D(16000000) * D('0.15')); put('rp.opex', D(16000000) * D('0.6')); put('rp.capex', D(16000000) * D('0.4'))

# ---- BR-7 (reads the same data file; derived figures recomputed here)
import os
D7 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br7.json')))
apps, cons = D7['apps'], {c['id']: c for c in D7['contracts']}
put('b7.appCount', len(apps)); put('b7.contractCount', len(cons))
put('b7.appTotal', sum(a['cost'] for a in apps))
put('b7.unowned', sum(1 for a in apps if a['owner'] == '')); put('b7.unownedCritical', sum(1 for a in apps if a['owner'] == '' and a['critical']))
put('b7.inHouse', sum(1 for a in apps if a['contract'] == ''))
om = cons['C-08']; put('b7.omNoticeDays', om['renewDays'] - om['noticeDays']); put('b7.omLock', om['value'] * om['autoYears']); put('b7.omAutoYears', om['autoYears'])
due = [c for c in cons.values() if c['renewDays'] <= 120]
put('b7.due120Count', len(due)); put('b7.due120Value', sum(c['value'] for c in due))
put('b7.notice60Count', sum(1 for c in cons.values() if c['renewDays'] - c['noticeDays'] <= 60))
tw = next(a for a in apps if a['name'] == 'Expense tool (Tripwise)'); sp = next(a for a in apps if a['name'] == 'Expense tool (Spendly)')
put('b7.twPerUser', c(D(tw['cost']) / tw['users'])); mv = c(D(sp['users']) * tw['cost'] / tw['users'])
put('b7.spMoveCost', mv); put('b7.dupSave', D(sp['cost']) - mv); put('b7.spNoticeDays', cons['C-04']['renewDays'] - cons['C-04']['noticeDays'])

# ---- BRN-2 inference cost (per request = tokens x price per million)
M = D(1000000)
cb = (D(2000) * 3 + D(400) * 15) / M
cc = (D(200) * 3 + D(1800) * D('0.3') + D(400) * 15) / M          # cached prefix read at 10% of the input price
cbl = cc * (1 - D('0.4') * D('0.5'))                               # 40% of traffic on the batch API at half price
def r6(x): return x.quantize(D('0.000001'), rounding=ROUND_HALF_UP)
vol = [500000, 1000000, 2000000, 3000000, 4000000, 5000000]
for kk, v in [('pin', 3), ('pout', 15), ('cachePct', 10), ('batchPct', 50), ('fixedTok', 1800), ('varTok', 200), ('outTok', 400), ('batchSharePct', 40),
              ('cBase', r6(cb)), ('cCache', r6(cc)), ('cBlend', r6(cbl))] + [('v%d' % (i + 1), x) for i, x in enumerate(vol)]:
    put('i.' + kk, v)
s1 = c(vol[0] * (cb - cc)); s2 = c(vol[1] * D('0.4') * cc * D('0.5'))
fc4 = c(vol[3] * cbl); act4 = c(2600000 * cbl)
def pay(commit, disc, use): return c(commit * (1 - disc) + max(D(0), use - commit))
c80, c150 = c(fc4 * D('0.8')), c(fc4 * D('1.5'))
pay80, pay100, pay150 = pay(c80, D('0.2'), act4), pay(fc4, D('0.2'), act4), pay(c150, D('0.25'), act4)
plan80, plan100, plan150 = fc4 - pay(c80, D('0.2'), fc4), fc4 - pay(fc4, D('0.2'), fc4), fc4 - pay(c150, D('0.25'), fc4)
api5 = c(vol[4] * cbl); fixed = D(52000)
for kk, v in [('base1', c(vol[0] * cb)), ('cache1', c(vol[0] * cc)), ('save1', s1), ('cheapPlanned', c(vol[0] * cb * 2 / 3)),
              ('save2', s2), ('cost2', c(vol[1] * cbl)), ('tickets3', 250000), ('cost3', c(vol[2] * cbl)),
              ('perTicket3', float((vol[2] * cbl / 250000).quantize(D('0.001'), rounding=ROUND_HALF_UP))),
              ('fc4', fc4), ('act4v', 2600000), ('act4', act4), ('discPct', 20), ('bigDiscPct', 25),
              ('c80', c80), ('c100', fc4), ('c150', c150), ('pay80', pay80), ('pay100', pay100), ('pay150', pay150),
              ('plan80', plan80), ('plan100', plan100), ('plan150', plan150), ('save80', act4 - pay80), ('save100', act4 - pay100), ('save150', act4 - pay150), ('over150', pay150 - act4),
              ('gpu', 22000), ('staff', 30000), ('selfFixed', fixed), ('api5', api5), ('selfGap', fixed - api5),
              ('breakEvenM', float((fixed / cbl / M).quantize(D('0.1'), rounding=ROUND_HALF_UP))),
              ('unitDropPct', float(((1 - cbl / cb) * 100).quantize(D('0.1'), rounding=ROUND_HALF_UP))),
              ('spend6', c(vol[5] * cbl)), ('spendBase6', c(vol[5] * cb)), ('startK', 10),
              ('bestK', c(10 + k(s1) + k(s2) + k(act4 - pay80)))]:
    put('i.' + kk, v)
for kk, v in [('s1', k(s1)), ('cheapPlan', k(c(vol[0] * cb * 2 / 3))), ('s2', k(s2)), ('p80', k(plan80)), ('a80', k(act4 - pay80)),
              ('p100', k(plan100)), ('a100', k(act4 - pay100)), ('p150', k(plan150)), ('a150', k(act4 - pay150)), ('self', -k(fixed - api5))]:
    put('i.pv.' + kk, v)

# ==== Phase 2b: AI leadership lane (fictional figures), recomputed from the stated rules
def r1(x): return x.quantize(D('0.1'), rounding=ROUND_HALF_UP)
def whole(x): return int(D(x).quantize(D(1), rounding=ROUND_HALF_UP))

# ---- ec-6: cost per task = model cost per attempt x attempts + review minutes at the hourly rate + escape rate x cost
att, tries, rev_min, rate45, esc_pct, esc_cost = D('0.04'), D('1.5'), 4, D(45), 2, D(40)
model = c(att * tries); review = c(rate45 * rev_min / 60); esc = c(D(esc_pct) / 100 * esc_cost); tot = model + review + esc
ft_att = D('0.02'); ft_model = c(ft_att * tries)
for kk, v in [('att', att), ('tries', tries), ('revMin', rev_min), ('rate', 45), ('escPct', esc_pct), ('escCost', 40), ('model', model), ('review', review),
              ('esc', esc), ('total', tot), ('noEsc', model + review), ('noReview', model + esc), ('reviewSharePct', float(r1(review / tot * 100))),
              ('halfReviewSave', c(review / 2)), ('halfModelSave', c(model / 2)), ('oneTrySave', c(att * (tries - 1))), ('halfEscSave', c(esc / 2)),
              ('ftSetup', 18000), ('ftAtt', ft_att), ('ftModel', ft_model), ('ftSaveEach', model - ft_model), ('ftBreakEven', whole(D(18000) / (model - ft_model)))]:
    put('ec6.' + kk, v)

# ---- BRN-3 rollout: value counted in hours a week saved (claimed by survey or measured by time study)
staff, price, lic1, vol, extra, reclaimed = 5000, D(28), 1200, 300, 600, 150
active2 = lic1 * 70 // 100; active2_thin = lic1 * 45 // 100; lic3 = lic1 + extra - reclaimed; active4 = active2 + extra * 70 // 100
def per_year(n): return c(n * price * 12)
three = c(staff * price * 12 * D('0.85') * 3); one = c(staff * price * 12 * D('0.85'))
ro = [('staff', staff), ('price', 28), ('L1', lic1), ('vol', vol), ('actPct', 70), ('thinPct', 45), ('claimH', 5), ('measH', D('1.6')), ('midH', D('3.3')),
      ('E', extra), ('R', reclaimed), ('L3', lic3), ('A2', active2), ('A2thin', active2_thin), ('A4', active4), ('champions', lic1 // 50), ('disc3', 15),
      ('yrL1', per_year(lic1)), ('yrAll', per_year(staff)), ('yrVol', per_year(vol)), ('yrL3', per_year(lic3)), ('yrA4', per_year(active4)),
      ('restAll', staff - lic1 - extra), ('all3yr', three), ('allYr', one), ('perActiveAll', c(one / active4)), ('perActiveL3', c(per_year(lic3) / active4)),
      ('h2meas', active2 * D('1.6')), ('h2claim', active2 * 5), ('h2mid', active2 * D('3.3')), ('h2lic', lic1 * 5),
      ('h4meas', active4 * D('1.6')), ('h4claim', active4 * 5), ('inc4meas', (active4 - active2) * D('1.6')), ('inc4claim', (active4 - active2) * 5),
      ('thinDelta', active2_thin - active2), ('cash', 180000), ('permReview', 60000), ('best', 120 + active4 * D('1.6')),
      ('unlicensed', staff - lic1), ('studyN', 40), ('unused', reclaimed), ('startH', 120), ('A4thin', active2_thin + extra * 70 // 100)]
for kk, v in ro: put('ro.' + kk, v)
dl = active2_thin - active2
for kk, v in [('q2.meas', active2 * D('1.6')), ('q2.claim', active2 * 5), ('q2.mid', active2 * D('3.3')), ('q2.lic', lic1 * 5),
              ('thin.meas', dl * D('1.6')), ('thin.claim', dl * 5), ('thin.mid', dl * D('3.3')),
              ('q4.meas', (active4 - active2) * D('1.6')), ('q4.claim', (active4 - active2) * 5)]:
    put('ro.pv.' + kk, v)

# ---- BRN-4 intake queue: 200 requests by type; three pods of two people for eight weeks
q = dict(total=200, self=60, dup=40, dupDistinct=8, vendor=35, low=25, build=30, risk=10, pods=3, weeks=8)
assert q['self'] + q['dup'] + q['vendor'] + q['low'] + q['build'] + q['risk'] == q['total']
a2 = 200 - 60; a3 = a2 - 40 + 8; a4 = a3 - 35
q.update(podWeeks=24, after2=a2, after3=a3, after4=a4, after6=a4 - 1, claimsPods=2, claimsWeeks=4, claimsPw=8, claimsK=420, vpPw=6, vpPlanK=150, vpActK=30,
         vendorPw=35, pilotPlanK=300, pilotLaunchK=90, pilotWeeks=6, pilotAcc=71, pilotTarget=90, startK=200, dupPairs=32, bestK=620)
for kk, v in q.items(): put('iq.' + kk, v)

# ---- BR-8: council's draft rubric 2*value + feasibility; corrected rubric subtracts a risk penalty (L 0, M 1, H 4)
#      and sends every high-risk request to review. Top five are the shown builds ranked on the corrected score.
B8 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br8.json')))
allr = B8['rows']; shown = allr[:B8['shown']]
pen = {'L': 0, 'M': 1, 'H': 4}
def draft_s(r): return 2 * r['value'] + r['feas']
def fixed_s(r): return draft_s(r) - pen[r['risk']]
first = max(shown, key=lambda r: (draft_s(r), -int(r['id'][2:])))
cands = sorted([r for r in shown if r['cat'] == 'build' and r['risk'] != 'H'], key=lambda r: (-fixed_s(r), r['id']))[:5]
for kk, v in [('total', len(allr)), ('shown', len(shown))] + [(k, sum(1 for r in allr if r['cat'] == k)) for k in ['self', 'dup', 'vendor', 'low', 'build', 'risk']] + [
        ('high', sum(1 for r in allr if r['risk'] == 'H')), ('highShown', sum(1 for r in shown if r['risk'] == 'H')),
        ('draftTopId', first['id']), ('draftTopScore', draft_s(first)), ('draftTopFixed', fixed_s(first)),
        ('topIds', ', '.join(r['id'] for r in cands)), ('topScores', ', '.join(str(fixed_s(r)) for r in cands)), ('topPw', sum(r['pw'] for r in cands)),
        ('buildPwAll', sum(r['pw'] for r in allr if r['cat'] == 'build' and r['risk'] != 'H')), ('capacityPw', 39),
        ('afterRoute', sum(1 for r in allr if r['cat'] in ('build', 'risk')))]:
    put('b8.' + kk, v)

# ---- BR-9: vendor case = all seats x survey hours x 46 weeks x $60; measured case = expected active users x time-study hours
seats, pilot, pilot_active = 2000, 400, 260
act = seats * pilot_active // pilot
lic = c(seats * 30 * 12)
for kk, v in [('seats', seats), ('price', 30), ('pilot', pilot), ('pilotActive', pilot_active), ('actPct', pilot_active * 100 // pilot), ('active', act),
              ('surveyH', D('4.5')), ('studyN', 60), ('studyH', D('1.2')), ('weeks', 46), ('rate', 60), ('cash', 250000), ('licence', lic),
              ('vendorCase', c(seats * D('4.5') * 46 * 60)), ('measCase', c(act * D('1.2') * 46 * 60)), ('measHours', act * D('1.2')), ('claimHours', seats * D('4.5')),
              ('breakEvenH', float((lic / (act * 46 * 60)).quantize(D('0.01'), rounding=ROUND_HALF_UP))),
              ('overstateX', float(r1(seats * D('4.5') / (act * D('1.2'))))), ('cashGap', c(lic - 250000))]:
    put('b9.' + kk, v)

# ---- BR-10: learning hours by tier x $50 an hour, plus $180,000 delivery
grp = {'exec': 40, 'mgr': 360, 'know': 1900, 'front': 700}
n = sum(grp.values())
hrs = {'hBasics': n * 1, 'hRole': (grp['mgr'] + grp['know']) * 4, 'hFront': grp['front'] * 2, 'hChamp': 60 * 12, 'hExec': grp['exec'] * 3}
H_all = sum(hrs.values()); tc = c(H_all * 50); tt = tc + 180000
for kk, v in list(grp.items()) + list(hrs.items()) + [('staff', n), ('champs', 60), ('rate', 50), ('delivery', 180000), ('hours', H_all), ('timeCost', tc),
              ('total', tt), ('perHead', c(tt / n)), ('timeSharePct', float(r1(tc / tt * 100)))]:
    put('b10.' + kk, v)

# ---- BR-19: train-the-trainer. Office and manager learners in groups of up to 15, frontline crews of up to 10;
# 6 hours of champion training, each session 1.5 hours to run plus 1 hour to prepare; 12-hour allowance; observe 10% of sessions
ch = 60; offc = 360 + 1900; frnt = 700
s_off = -(-offc // 15); s_fr = -(-frnt // 10); ses = s_off + s_fr
per = D('1.5') + 1
lmax = -(-ses // ch); at_max = ses - ch * (lmax - 1)
h_max = 6 + lmax * per; h_less = 6 + (lmax - 1) * per
ch_h = ch * 6 + ses * per
hr_s = -(-(offc + frnt) // 25); hr_l = -(-hr_s // ch)
obs = -(-ses * 10 // 100)
for kk, v in [('champs', ch), ('office', offc), ('front', frnt), ('gOffice', 15), ('gFront', 10), ('ttt', 6), ('len', D('1.5')), ('prep', 1), ('allow', 12),
              ('rate', 50), ('obsPct', 10), ('hrGroup', 25), ('learners', offc + frnt), ('sOffice', s_off), ('sFront', s_fr), ('sessions', ses),
              ('loadMax', lmax), ('atMax', at_max), ('atLess', ch - at_max), ('hMax', h_max), ('hLess', h_less), ('gapMax', h_max - 12),
              ('champHours', ch_h), ('allowTotal', ch * 12), ('overTotal', ch_h - ch * 12), ('cost', c(ch_h * 50)), ('observe', obs),
              ('obsHours', obs * D('1.5')), ('hrSessions', hr_s), ('hrLoad', hr_l), ('hrHours', 6 + hr_l * per)]:
    put('b19.' + kk, v)

# ---- BR-20: four organisations; hours = people x hours each; cost = paid hours x hourly rate (volunteers and students unpaid)
for kk, v in [('sbStaff', 40), ('sbH', 3), ('sbRate', 28), ('sbHours', 40 * 3), ('sbCost', c(40 * 3 * 28)),
              ('npStaff', 120), ('npHStaff', 3), ('npVols', 400), ('npHVol', D('0.5')), ('npRate', 32), ('npStaffHours', 360), ('npVolHours', 400 * D('0.5')),
              ('npHours', 360 + 400 * D('0.5')), ('npCost', c(360 * 32)),
              ('unFac', 600), ('unHFac', 4), ('unStu', 8000), ('unHStu', 1), ('unFacHours', 2400), ('unStuHours', 8000), ('unHours', 10400),
              ('agStaff', 85), ('agH', 3), ('agRate', 60), ('agHours', 255), ('agCost', c(255 * 60))]:
    put('b20.' + kk, v)

# ---- BR-11: Tamsin Mutual's inventory and contracts
B11 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br11.json')))
tl, ct = B11['tools'], {x['id']: x for x in B11['contracts']}
for kk, v in [('toolCount', len(tl)), ('toolCost', sum(x['cost'] for x in tl)), ('decisions', len([x for x in tl if x['customerDecision']])),
              ('decisionsUntested', len([x for x in tl if x['customerDecision'] and not x['tested']])), ('noOwner', len([x for x in tl if x['owner'] == ''])),
              ('noContract', len([x for x in tl if x['contract'] == '' and x['source'] != 'In house'])), ('inHouse', len([x for x in tl if x['source'] == 'In house'])),
              ('regDays', B11['regulatorDays']), ('qaNotice', ct['A-03']['renewDays'] - ct['A-03']['noticeDays']), ('qaValue', ct['A-03']['value']),
              ('wmNotice', ct['A-06']['renewDays'] - ct['A-06']['noticeDays']), ('trains', len([x for x in ct.values() if x['trainsOnData']])),
              ('contractTotal', sum(x['value'] for x in ct.values()))]:
    put('b11.' + kk, v)

# ---- ec-7: warehouse and lakehouse billing (credits per second with a 60-second minimum at each start; BigQuery slot-hours vs TiB)
cph, cprice, wakes, runs, minimum, dim = D(4), D(3), 30, 10, 60, 30
billed = wakes * max(runs, minimum)
cred_day = c(cph * billed / D(3600))
for kk, v in [('credPerHr', 4), ('credPrice', 3), ('wakes', wakes), ('runSec', runs), ('minSec', minimum), ('days', dim), ('billedSec', billed), ('credDay', cred_day),
              ('credMonth', c(cred_day * dim)), ('monthCost', c(cred_day * dim * cprice)), ('noMinCost', c(cph * wakes * runs / D(3600) * dim * cprice)),
              ('allDayCost', c(cph * 24 * dim * cprice)), ('hourlyCost', c(cph * wakes * dim * cprice))]:
    put('ec7.' + kk, v)
tib, slots, srate, hrs = D('6.25'), 100, D('0.04'), 720
slot_month = c(slots * hrs * srate)
for kk, v in [('tibRate', tib), ('slots', slots), ('slotRate', srate), ('hrs', hrs), ('slotMonth', slot_month), ('breakTib', c(slot_month / tib)),
              ('wrongTib', c(slot_month / (tib / 10))), ('tenthTib', c(slot_month / tib / 10))]:
    put('ec7.' + kk, v)

# ---- ec-8: unit cost and chargeback
direct = {'Sales': D(70000), 'Mkt': D(40000), 'Fin': D(30000)}
queries = {'Sales': D(1200000), 'Mkt': D(720000), 'Fin': D(480000)}
shared_pool = D(40000)
qsum = sum(queries.values()); plat = sum(direct.values()) + shared_pool
for g, key in [('Sales', 'Sales'), ('Mkt', 'Mkt'), ('Fin', 'Fin')]:
    alloc = c(shared_pool * queries[g] / qsum)
    put('ec8.d' + key, direct[g]); put('ec8.q' + key, queries[g]); put('ec8.sh' + key, c(100 * queries[g] / qsum))
    put('ec8.a' + key, alloc); put('ec8.l' + key, c(direct[g] + alloc))
put('ec8.shared', shared_pool); put('ec8.total', plat); put('ec8.qTot', qsum)
put('ec8.evenMkt', c(direct['Mkt'] + shared_pool / 3)); put('ec8.thirds', c(plat / 3))
u1 = 1000 * plat / qsum; u6 = D(1000) * 210000 / 3500000
put('ec8.unit1', c(u1)); put('ec8.m6cost', 210000); put('ec8.m6q', 3500000); put('ec8.unit6', c(u6))
put('ec8.costUpPct', c(100 * (D(210000) - plat) / plat)); put('ec8.qUpPct', c(100 * (D(3500000) - qsum) / qsum)); put('ec8.unitDownPct', c(100 * (u1 - u6) / u1))

# ---- BRN-5: data platform, eight quarters
usage = [40, 44, 47, 52, 58, 61, 64, 66, 70, 76, 95, 71]       # $k a month at list price
tot = sum(usage)
def saving(commit):                                             # pay 70% of the commitment every month, list price for usage above it
    paid = sum(D(commit) * D('0.7') + max(D(0), D(u) - commit) for u in usage)
    return c(tot - paid)
put('dp.workDays', 260); put('dp.domains', 14); put('dp.datasets', 412); put('dp.boardDs', 38); put('dp.testsPer', 6); put('dp.daysPer', 3); put('dp.eng', 2)
put('dp.boardTests', 38 * 6); put('dp.boardDays', 38 * 3); put('dp.allDays', 412 * 3)
put('dp.boardWeeks', c(D(38 * 3) / 2 / 5)); put('dp.allWeeks', c(D(412 * 3) / 2 / 5)); put('dp.allYears', c(D(412 * 3) / 2 / 5 / 52))
put('dp.pctPay', 100 - 30); put('dp.monthsText', ', '.join(str(u) for u in usage)); put('dp.yrOnDemand', tot); put('dp.avgMonth', c(D(tot) / 12)); put('dp.floorMonth', min(usage)); put('dp.peakMonth', max(usage)); put('dp.discPct', 30)
c_nine = max(c for c in usage if sum(1 for u in usage if u >= c) >= 9)
opt = max(range(0, 101), key=lambda c: (saving(c), -c))
put('dp.cPeak', 95); put('dp.cAvg', 62); put('dp.cNine', c_nine); put('dp.cFloor', 40); put('dp.optCommit', opt); put('dp.sOpt', saving(opt)); put('dp.headline', c(D(tot) * D('0.3')))
put('dp.sPeak', saving(95)); put('dp.sAvg', saving(62)); put('dp.sNine', saving(c_nine)); put('dp.sFloor', saving(40))
act = {'sales': D(48200), 'mkt': D(61500), 'fin': D(39800)}
put('dp.sSales', 48200); put('dp.sMkt', 61500); put('dp.sFin', 39800)
put('dp.overSales', c(100 * (act['sales'] - act['fin']) / act['fin'])); put('dp.overMkt', c(100 * (act['mkt'] - act['fin']) / act['fin']))
rev = D(112000000); over_amt = c(rev * 3 / 91)
put('dp.rev', rev); put('dp.dupDays', 3); put('dp.qDays', 91); put('dp.over', over_amt); put('dp.overPct', c(100 * over_amt / rev))
put('dp.tolPct', D('0.5')); put('dp.tol', c(rev * D('0.005'))); put('dp.boardMetrics', 11); put('dp.metricsCert', 1); put('dp.metricsUncert', 3)
put('dp.budget', 400000); put('dp.monCost', 160000); put('dp.reconHours', 1600); put('dp.rate', 45); put('dp.monSave', 1600 * 45)
put('dp.pipeCost', 400000); put('dp.pipePlan', 600000); put('dp.pipeConf', 150000)
put('dp.claimHours', 12000); put('dp.claim', 12000 * 45); put('dp.lic', 190); put('dp.licPrice', 500); put('dp.licSave', 190 * 500); put('dp.startK', 120)
put('dp.pv.peakPlan', c(D(tot) * D('0.3'))); put('dp.pv.peakAct', saving(95)); put('dp.pv.avg', saving(62)); put('dp.pv.nine', saving(c_nine)); put('dp.pv.floor', saving(40))
put('dp.pv.mon', k(1600 * 45)); put('dp.pv.pipePlan', k(600000)); put('dp.pv.pipeAct', k(150000)); put('dp.pv.claim', k(12000 * 45)); put('dp.pv.conf', k(190 * 500))
put('dp.bestK', c(120 + saving(c_nine) + k(1600 * 45) + k(190 * 500)))

# ---- BR-12: Ashgrove Outfitters' inventory and customer extract (data/br12.json), counted with plain loops
B12 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br12.json')))
inv, cu = B12['inventory'], B12['customers']
def sales_def(x):
    if x['status'] != 'open': return False
    return x['lastOrder'] != -1 and x['lastOrder'] <= 730
def mkt_def(x):
    emailed = x['engage'] != -1 and x['engage'] <= 90
    ordered = x['lastOrder'] != -1 and x['lastOrder'] <= 90
    return emailed or ordered
def fin_def(x): return x['test'] == 0 and x['orders12'] >= 1
def tally(rows, fn):
    t = 0
    for r in rows:
        if fn(r): t += 1
    return t
brd = [r for r in inv if r['feedsBoard']]
unused = [r for r in inv if r['q30'] == 0]
for kk, v in [('invTotal', len(inv)), ('noOwner', tally(inv, lambda r: r['owner'] == '')), ('board', len(brd)), ('boardNoOwner', tally(brd, lambda r: r['owner'] == '')),
              ('zeroTests', tally(inv, lambda r: r['tests'] == 0)), ('boardStale', max(r['refreshDays'] for r in brd)), ('unusedN', len(unused)),
              ('unusedMonth', sum(r['cost'] for r in unused)), ('invMonth', sum(r['cost'] for r in inv)),
              ('custTables', tally(inv, lambda r: r['name'] == 'Customer master' or r['name'].startswith('cust_main'))),
              ('dupMonth', [r['cost'] for r in inv if r['name'] == 'cust_main_v2'][0]),
              ('cust', len(cu)), ('sales', tally(cu, sales_def)), ('mkt', tally(cu, mkt_def)), ('fin', tally(cu, fin_def)),
              ('all3', tally(cu, lambda x: sales_def(x) and mkt_def(x) and fin_def(x))), ('any', tally(cu, lambda x: sales_def(x) or mkt_def(x) or fin_def(x))),
              ('none', tally(cu, lambda x: not (sales_def(x) or mkt_def(x) or fin_def(x)))), ('testAcc', tally(cu, lambda x: x['test'] == 1)),
              ('salesTest', tally(cu, lambda x: sales_def(x) and x['test'] == 1)), ('salesNotFin', tally(cu, lambda x: sales_def(x) and not fin_def(x))),
              ('shown', B12['shown'])]:
    put('b12.' + kk, v)
shn = cu[:B12['shown']]
for kk, fn in [('shS', sales_def), ('shM', mkt_def), ('shF', fin_def)]:
    put('b12.' + kk, tally(shn, fn))
put('b12.shAll', tally(shn, lambda x: sales_def(x) and mkt_def(x) and fin_def(x))); put('b12.shAny', tally(shn, lambda x: sales_def(x) or mkt_def(x) or fin_def(x)))
put('b12.packDays', 21); put('b12.budgetDays', 60)
put('b12.unusedYear', sum(r['cost'] for r in unused) * 12); put('b12.invYear', sum(r['cost'] for r in inv) * 12)
put('b12.salesOver', c(100 * D(tally(cu, sales_def) - tally(cu, fin_def)) / tally(cu, fin_def)))

# ================= Phase 3b: CTO lane. Written from the lesson, simulation and packet text, not from the JS.
# ---- lessons ts-n / ed-n
put('cto.deploys', 46); put('cto.qWeeks', 13); put('cto.fails', 9); put('cto.leadDays', 6); put('cto.recoverHrs', 5)
put('cto.perWeek', c(D(46) / 13)); put('cto.cfr', c(D(900) / 46))
four_weeks_min = D(28) * 24 * 60
budget_a = four_weeks_min * (D(100) - D('99.9')) / 100          # error budget = 100% minus the SLO
budget_b = four_weeks_min * (D(100) - D('99.95')) / 100
put('cto.slo', D('99.9')); put('cto.slo2', D('99.95')); put('cto.winDays', 28); put('cto.budgetMin', c(budget_a)); put('cto.budget2Min', c(budget_b)); put('cto.budget30', c(D(30) * 1440 * D('0.001'))); put('cto.budget4', c(four_weeks_min * (D(100) - D('99.99')) / 100))
put('cto.out1', 31); put('cto.out2', 14); put('cto.usedMin', 31 + 14); put('cto.overMin', c(31 + 14 - budget_a)); put('cto.out1Pct', c(100 * D(31) / budget_a))
put('cto.reqs', 3000000); put('cto.reqFail', c(D(3000000) * D('0.001')))
toil_fte = D(60) * 20 / 100; feat_b = 60 - toil_fte; streams = 60 - 6; feat_a = streams * (D(100) - 5) / 100
put('cto.eng', 60); put('cto.toilPct', 20); put('cto.toilFte', toil_fte); put('cto.featBefore', feat_b); put('cto.plat', 6); put('cto.toilAfterPct', 5)
put('cto.stream', streams); put('cto.featAfter', c(feat_a)); put('cto.gain', c(feat_a - feat_b)); put('cto.gainPct', c(100 * (feat_a - feat_b) / feat_b))
put('cto.platBig', 15); put('cto.featBig', c((60 - 15) * D('0.95')))
tp = [21, 18, 24, 19, 22, 16]; tp_mean = D(sum(tp)) / len(tp); n_spr = 12 // 2
put('cto.sprintsText', ', '.join(map(str, tp))); put('cto.backlog', 180); put('cto.weeks', 12); put('cto.sprintsN', n_spr)
put('cto.tpMean', c(tp_mean)); put('cto.tpMin', min(tp)); put('cto.needMean', c(180 / tp_mean)); put('cto.weeksMean', c(2 * 180 / tp_mean))
put('cto.needMin', c(D(180) / min(tp))); put('cto.weeksMin', c(D(2 * 180) / min(tp))); put('cto.fitMean', c(n_spr * tp_mean)); put('cto.fitMin', n_spr * min(tp))
put('cto.rest', 180 - n_spr * min(tp)); put('cto.addEng', 8); put('cto.needPer', c(D(180) / n_spr))
put('cto.withCruft', 10); put('cto.without', 6); put('cto.cleanup', 8); put('cto.breakEven', c(D(8) / (10 - 6))); put('cto.threeSave', 3 * (10 - 6) - 8); put('cto.saveEach', 4); put('cto.gross3', 12)
put('cto.changes', 140); put('cto.arbEvery', 14); put('cto.arbWait', 14 // 2); put('cto.leadBase', D('2.5')); put('cto.leadArb', D('2.5') + 7); put('cto.leadFull', D('2.5') + 14); put('cto.waitDays', 140 * 7)
put('cto.buildEng', 3); put('cto.loaded', 180000); put('cto.buildYear', 3 * 180000); put('cto.build3', 3 * 3 * 180000)
put('cto.saas', 150000); put('cto.integ', 60000); put('cto.buy3', 3 * 150000 + 60000); put('cto.gap3', 3 * 3 * 180000 - 3 * 150000 - 60000)

# ---- BRN-6: tech debt vs. features over eight quarters (rules as stated in the briefing)
def debt_path(pct):
    hot, cold, feats = D(400), D(1200), []
    for _ in range(8):
        usable = 720 * (1 - D('0.0006') * hot - D('0.00005') * cold)
        reserve = usable * pct / 100
        to_hot = reserve if reserve < hot else hot
        to_cold = min(reserve - to_hot, cold)
        built = usable - reserve
        hot = hot - to_hot + D('0.25') * built
        cold = cold - to_cold
        feats.append(built)
    return sum(feats), hot, cold, feats
scan = [(debt_path(p)[0], p) for p in range(101)]
best_share = max(scan, key=lambda t: (t[0], -t[1]))[1]
usable0 = 720 * (1 - D('0.0006') * 400 - D('0.00005') * 1200)
put('td.cap', 720); put('td.eng', 60); put('td.h0', 400); put('td.k0', 1200); put('td.rHpct', D('0.06')); put('td.rKpct', D('0.005')); put('td.rH100', 6); put('td.rK100', D('0.5')); put('td.acc', D('0.25')); put('td.v', D('0.5'))
put('td.lostPct', c(100 * (D('0.0006') * 400 + D('0.00005') * 1200))); put('td.eff0', c(usable0)); put('td.sBest', best_share)
paths = {p: debt_path(p) for p in (0, 10, best_share, 50)}
put('td.t0', c(paths[0][0])); put('td.t10', c(paths[10][0])); put('td.tBest', c(paths[best_share][0])); put('td.t50', c(paths[50][0]))
put('td.f0q1', c(paths[0][3][0])); put('td.f0q8', c(paths[0][3][7])); put('td.fBq1', c(paths[best_share][3][0])); put('td.fBq8', c(paths[best_share][3][7]))
put('td.h0end', c(paths[0][1])); put('td.hBend', c(paths[best_share][1])); put('td.h50end', c(paths[50][1])); put('td.k50end', c(paths[50][2])); put('td.kBend', c(paths[best_share][2]))
put('td.deploys', 46); put('td.fails', 9); put('td.qWeeks', 13); put('td.perWeek', c(D(46) / 13)); put('td.cfr', c(D(900) / 46)); put('td.leadDays', 6)
put('td.freezeQ', 4); put('td.freezeK', c(D('0.5') * 4 * usable0)); put('td.stTeam', 8); put('td.stQ', 2); put('td.stWeeks', 8 * 12 * 2); put('td.stK', c(D('0.5') * 192))
put('td.backlog', 180); put('td.weeks', 12); put('td.sprintsText', '21, 18, 24, 19, 22, 16'); put('td.tpMean', 20); put('td.tpMin', 16); put('td.weeksMean', 18); put('td.fitMin', 96); put('td.rest', 84); put('td.addEng', 8)
put('td.dealK', 600); put('td.phaseK', 450); put('td.lateK', 240); put('td.addK', 300)
put('td.budgetMin', c(budget_a)); put('td.out1', 31); put('td.out2', 14); put('td.overMin', c(45 - budget_a)); put('td.out1Pct', c(100 * D(31) / budget_a))
put('td.featBefore', feat_b); put('td.featAfter', c(feat_a)); put('td.gain', c(feat_a - feat_b)); put('td.featBig', c(45 * D('0.95'))); put('td.plat', 6); put('td.platBig', 15); put('td.toilAfterPct', 5); put('td.toilPct', 20)
put('td.platK', c(D('0.5') * (feat_a - feat_b) * 24)); put('td.bigPlanK', c(D('0.5') * toil_fte * 24)); put('td.bigActK', c(D('0.5') * (45 * D('0.95') - feat_b) * 24)); put('td.outPlanK', 72)
put('td.changes', 140); put('td.leadBase', D('2.5')); put('td.leadArb', D('9.5')); put('td.waitDays', 980); put('td.pointsUp', 40); put('td.startK', 200)
for tag, p in (('0', 0), ('10', 10), ('B', best_share), ('50', 50)):
    put('td.pv.p' + tag, c(D('0.5') * 8 * usable0 * (100 - p) / 100))
    put('td.pv.a' + tag, c(D('0.5') * paths[p][0]))
put('td.bestK', c(200 + c(D('0.5') * paths[best_share][0]) + 450 + c(D('0.5') * (feat_a - feat_b) * 24)))

# ---- BR-13: Halyard Software (data/br13.json)
B13 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br13.json')))
svc, inc = B13['services'], B13['incidents']
dep = fl = cost = idle_n = idle_cost = no_team = cust_nt = 0
for s in svc:
    dep += s['deploys']; fl += s['fails']; cost += s['cost']
    if s['team'] == '':
        no_team += 1
        if s['customer']: cust_nt += 1
    if s['req30'] == 0: idle_n += 1; idle_cost += s['cost']
    if s['name'] == 'Order service': od, of = s['deploys'], s['fails']
    if s['name'] == 'Payments gateway': pay_eos = s['eosDays']
    if s['name'] == 'Identity and login': id_eos = s['eosDays']
o_n = o_min = all_min = rb = pool = 0
for i in inc:
    all_min += i['minutes']
    if i['service'] == 'Order service': o_n += 1; o_min += i['minutes']
    if 'rolled back' in i['cause']: rb += 1
    if 'connection pool' in i['cause']: pool += 1
q_budget = D(B13['quarterDays']) * 1440 * (100 - D(str(B13['slo']))) / 100
spr = B13['sprints']; spr_mean = D(sum(spr)) / len(spr); half = B13['pellmarWeeks'] // 2
for kk, v in [('svc', len(svc)), ('noTeam', no_team), ('custNoTeam', cust_nt), ('deploys', dep), ('fails', fl), ('cfr', c(D(100 * fl) / dep)),
              ('ordDeploys', od), ('ordFails', of), ('ordCfr', c(D(100 * of) / od)), ('payEos', pay_eos), ('idEos', id_eos), ('costMonth', cost),
              ('idleN', idle_n), ('idleMonth', idle_cost), ('idleYear', 12 * idle_cost), ('p1', len(inc)), ('ordP1', o_n), ('p1Min', all_min), ('ordMin', o_min),
              ('ordShare', c(D(100 * o_n) / len(inc))), ('ordMinShare', c(D(100 * o_min) / all_min)), ('budget', c(q_budget)), ('ordOverPct', c(100 * o_min / q_budget)),
              ('rollbacks', rb), ('pool', pool), ('sprintsText', ', '.join(map(str, spr))), ('tpMean', c(spr_mean)), ('tpMin', min(spr)),
              ('items', B13['pellmarItems']), ('pWeeks', B13['pellmarWeeks']), ('fitMean', c(half * spr_mean)), ('fitMin', half * min(spr)),
              ('weeksMean', c(2 * B13['pellmarItems'] / spr_mean)), ('quarterDays', B13['quarterDays']), ('slo', D(str(B13['slo'])))]:
    put('b13.' + kk, v)

# ---- BR-14: Corrin Freight Systems (data/br14.json); rule order as the packet states it
B14 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br14.json')))
def bucket(s):
    if s['changes'] == 0 and s['critical'] == 'Low': return 'Retire'
    if not s['diff'] and s['market']: return 'Replace'
    if s['diff'] and s['seam']: return 'Strangle'
    return 'Retain'
rows14 = B14['systems']
groups = {g: [s['name'] for s in rows14 if bucket(s) == g] for g in ('Retire', 'Replace', 'Strangle', 'Retain')}
ranked = sorted([s for s in rows14 if bucket(s) != 'Retain'], key=lambda s: (D(s['effort']) / s['interest'], s['id']))
cap14 = B14['budgetQ'] * B14['quarters']; spent = 0; fund, skip = [], []
for s in ranked:
    if spent + s['effort'] <= cap14: fund.append(s); spent += s['effort']
    else: skip.append(s)
first = ranked[0]
put('b14.n', len(rows14)); put('b14.budgetQ', B14['budgetQ']); put('b14.quarters', B14['quarters']); put('b14.budget', cap14); put('b14.used', spent); put('b14.left', cap14 - spent)
for g, key in (('Retire', 'retire'), ('Replace', 'replace'), ('Strangle', 'strangle'), ('Retain', 'retain')):
    put('b14.' + key, ', '.join(groups[g])); put('b14.n' + g, len(groups[g]))
put('b14.order', ', '.join(s['name'] for s in ranked)); put('b14.funded', ', '.join(s['name'] for s in fund)); put('b14.skipped', ', '.join(s['name'] for s in skip)); put('b14.nFunded', len(fund))
put('b14.interestCut', sum(s['interest'] for s in fund)); put('b14.interestAll', sum(s['interest'] for s in rows14))
put('b14.topName', first['name']); put('b14.topEffort', first['effort']); put('b14.topInterest', first['interest']); put('b14.topPb', c(D(first['effort']) / first['interest'])); put('b14.topNet8', 8 * first['interest'] - first['effort'])
gl = [s for s in rows14 if s['id'] == 'A-04'][0]; dsp = [s for s in rows14 if s['id'] == 'A-01'][0]
put('b14.dispatchPb', c(D(dsp['effort']) / dsp['interest'])); put('b14.glPb', c(D(gl['effort']) / gl['interest'])); put('b14.glInterest', gl['interest']); put('b14.glEffort', gl['effort'])
for s in rows14:
    put('b14.pb_' + s['id'].replace('-', ''), c(D(s['effort']) / s['interest']))

# ---- Phase 4a: risk module and incident sims (business days skip Saturday and Sunday; examples avoid public holidays)
import datetime as _dt
def long_date(d): return d.strftime('%A, %B ') + str(d.day) + ', ' + str(d.year)
def plus_business_days(d, n):
    while n:
        d += _dt.timedelta(days=1)
        if d.weekday() < 5: n -= 1
    return d
_base_monday = _dt.datetime(2026, 11, 2, 0, 0)                     # any Monday: only the weekday name is used
def wall(start_weekday_offset, start_minute, plus_minutes):         # offset from Monday (Saturday = 5)
    t = _base_monday + _dt.timedelta(days=start_weekday_offset, minutes=start_minute + plus_minutes)
    return t.strftime('%A %H:%M')
def hhmm(m): return '%d:%02d' % (m // 60, m % 60)

# rk-1 register ($k): ransomware 10% x 4,000; ERP vendor outage 30% x 500; lost laptops 60% x 40
reg = {'rw': (10, 4000), 'vo': (30, 500), 'lp': (60, 40)}
for key, (lik, imp) in reg.items():
    put('rk.%sLik' % key, lik); put('rk.%sImp' % key, imp); put('rk.%sExp' % key, D(lik * imp) / 100)
put('rk.totExp', sum(D(l * i) / 100 for l, i in reg.values()))
put('rk.mitCost', 120); put('rk.rwImpAfter', 1500); put('rk.rwExpAfter', D(10 * 1500) / 100)
put('rk.mitCut', D(10 * 4000 - 10 * 1500) / 100); put('rk.mitNet', D(10 * 4000 - 10 * 1500) / 100 - 120)
put('rk.tol', 250); put('rk.prem', 90); put('rk.ret', 500); put('rk.insPays', 1500 - 500)
put('rk.insExp', D(10) * (1500 - 500) / 100); put('rk.insNet', D(10) * (1500 - 500) / 100 - 90)
sec_det = _dt.date(2026, 10, 15)
put('rk.secDet', long_date(sec_det)); put('rk.secDue', long_date(plus_business_days(sec_det, 4)))
put('rk.gdprAware', wall(5, 14 * 60, 0)); put('rk.gdprDue', wall(5, 14 * 60, 72 * 60)); put('rk.gdprHours', 72)
tiers = [(18, D(16), 1), (40, D(4), 2), (62, D('0.5'), 1)]           # vendors, hours per review, years between reviews
per_year_h = [n * h / every for n, h, every in tiers]
for i, (n, h, _) in enumerate(tiers, 1):
    put('rk.t%d' % i, n); put('rk.t%dh' % i, h); put('rk.t%dy' % i, per_year_h[i - 1])
put('rk.vend', sum(n for n, _, _ in tiers)); put('rk.tierY', sum(per_year_h)); put('rk.fullY', 120 * 16); put('rk.tierSave', 120 * 16 - sum(per_year_h))
put('rk.ctl', 85); put('rk.exc', 3); put('rk.excPct', c(D(300) / 85))

# BRN-7 Marrowgate ransomware: detected Monday 02:10; $1,200k shipped a day across four sites
mins = [20, 90, 240, 480, 1560, 2640, 3360, 20160]
put('inc.start', 2400); put('inc.day', 1200); put('inc.perHour', 50); put('inc.sites', 4); put('inc.site', 300)
put('inc.srv', 220); put('inc.enc', 14); put('inc.encPct', c(D(1400) / 220))
for i in range(7): put('inc.c%d' % (i + 1), hhmm(mins[i]))
put('inc.d8', 14)
put('inc.isoK', 900); put('inc.wipeK', 600); put('inc.watchK', 300)                    # three, two or one site still shipping
put('inc.prTB', 6); put('inc.allTB', 40); put('inc.rate', D('0.5')); put('inc.prH', 12); put('inc.allH', 80); put('inc.win', 48)
put('inc.prK', D(300) * (48 - 12) / 24); put('inc.siteTwo', 600)
put('inc.recs', 38000); put('inc.eu', 4200); put('inc.exfilH', 44); put('inc.gdprH', 116)
put('inc.exfilAt', wall(0, 130, 44 * 60)); put('inc.gdprDue', wall(0, 130, 116 * 60))
put('inc.detH', 56); put('inc.detAt', wall(0, 130, 56 * 60))
det_day = _dt.date(2026, 11, 2) + _dt.timedelta(days=(130 + 56 * 60) // 1440)
put('inc.detDate', long_date(det_day)); put('inc.secDue', long_date(plus_business_days(det_day, 4))); put('inc.secDueDay', plus_business_days(det_day, 4).strftime('%A'))
fee, retained = 420, 250
put('inc.retention', retained); put('inc.irFee', fee); put('inc.irCover', fee - retained); put('inc.demand', 1800)

# BRN-8 Pellwood shadow AI: licences at $30 a seat a month
staff, ai_users, waitlist = 4200, 1140, 110
put('sh.start', 120); put('sh.staff', staff); put('sh.users', ai_users); put('sh.usersPct', c(D(100 * ai_users) / staff)); put('sh.tools', 9); put('sh.trainTools', 3); put('sh.trainUsers', 610)
put('sh.wait', waitlist); put('sh.seats', ai_users + waitlist); put('sh.seatPrice', 30); put('sh.seatYear', 360)
put('sh.bestK', D((ai_users + waitlist) * 30 * 12) / 1000); put('sh.allK', D(staff * 30 * 12) / 1000)
put('sh.approved', ai_users + waitlist); put('sh.aiAll', 1380); put('sh.appPct', c(D(100 * (ai_users + waitlist)) / 1380)); put('sh.unapp', 1380 - ai_users - waitlist)
put('sh.pasted', 2); put('sh.botAns', 3)

# BRN-9 Tessaly cross-tenant leak: 200 affected customers at $20k ARR each
affected_arr = 200 * 20
put('ml.start', 600); put('ml.tenants', 9000); put('ml.days', 11); put('ml.cross', 1460); put('ml.cust', 200); put('ml.arr', 20); put('ml.all', affected_arr)
for name, pct in (('keep', 95), ('late', 60), ('gen', 80)):
    put('ml.%sK' % name, D(affected_arr) * pct / 100); put('ml.%sPct' % name, pct)
put('ml.untag', 6); put('ml.chunks', 2400000); put('ml.untagN', 2400000 * 6 // 100)
put('ml.tests', 5000); put('ml.oldLeak', 37); put('ml.oldPct', c(D(3700) / 5000)); put('ml.newLeak', 0)
put('ml.phasedK', 360); put('ml.allNowPlan', 480); put('ml.allNowAct', 120); put('ml.noRagAct', 160)
for i, m in enumerate([45, 180, 600, 1200, 1800, 2400, 4320], 1): put('ml.c%d' % i, hhmm(m))
put('ml.d8', 14)

# ---- Phase 4b: security program module and the CISO packets
from itertools import combinations as _comb
def best_within(items, budget):                     # items: (id, cost, cut); every subset; ties go to the lower cost
    best = ((), 0, 0)
    for r in range(1, len(items) + 1):
        for sub in _comb(items, r):
            cost = sum(i[1] for i in sub); cut = sum(i[2] for i in sub)
            if cost <= budget and (cut > best[2] or (cut == best[2] and cost < best[1])): best = (tuple(i[0] for i in sub), cost, cut)
    return best
def ranked_fill(items, budget):                     # take by cut per dollar while it fits
    cost = cut = 0; ids = []
    for i in sorted(items, key=lambda x: -D(x[2]) / x[1]):
        if cost + i[1] <= budget: cost += i[1]; cut += i[2]; ids.append(i[0])
    return tuple(sorted(ids)), cost, cut

sp_inv = [('A', 300, 520), ('B', 400, 450), ('C', 250, 380), ('D', 600, 300)]
for k, v in dict(scope=22, atTarget=9, gaps=13, kevDue=52, kevMet=46, adm=120, admPR=118, trained=1358, staff=1400,
                 open=4800, kev=37, kevNet=9, crit=610, mfaAdm=120, mfaPR=74, mfaNot=46, mfaPush=38, mfaNone=8, bud=900).items(): put('sp.' + k, v)
put('sp.kevPct', c(D(4600) / 52)); put('sp.admPct', c(D(11800) / 120)); put('sp.trainPct', c(D(135800) / 1400)); put('sp.kevShare', c(D(3700) / 4800))
put('sp.mfaNotPct', c(D(4600) / 120))
for name, cost, cut in sp_inv:
    put('sp.%sCost' % name.lower(), cost); put('sp.%sCut' % name.lower(), cut); put('sp.%sRatio' % name.lower(), c(D(cut) / cost))
bi, bc, bu = best_within(sp_inv, 900); gi, gc, gu = ranked_fill(sp_inv, 900)
put('sp.bestIds', ' and '.join(bi)); put('sp.bestCost', bc); put('sp.bestCut', bu)
put('sp.greedyIds', ' and '.join(gi)); put('sp.greedyCost', gc); put('sp.greedyCut', gu); put('sp.bestGain', bu - gu)

B15 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br15.json')))
fd, tl = B15['findings'], B15['tools']
kev = [f for f in fd if f['kev']]; kev_net = [f for f in kev if f['internet']]; kev_net_no = [f for f in kev_net if f['owner'] == '']
expired = [f for f in fd if f['exception'] is not None and f['exception'] < 0]; no_owner = [f for f in fd if f['owner'] == '']
edr = [t for t in tl if t['category'] == 'Endpoint detection']; tool_no = [t for t in tl if t['owner'] == '']
adm, ven = B15['admins'], B15['vendors']
for k, v in dict(n=len(fd), kev=len(kev), kevNet=len(kev_net), kevNetNo=len(kev_net_no), kevNetNoNames=', '.join(f['system'] for f in kev_net_no),
                 kevLate=sum(1 for f in kev if f['ageDays'] > B15['kevSlaDays']), sla=B15['kevSlaDays'], crit=sum(1 for f in fd if f['severity'] == 'Critical'),
                 noOwner=len(no_owner), noOwnerNames=', '.join(f['system'] for f in no_owner), expired=len(expired), expiredNames=', '.join(f['system'] for f in expired),
                 oldest=max(f['ageDays'] for f in fd), toolsN=len(tl), toolsK=sum(t['costK'] for t in tl), edrN=len(edr), edrK=sum(t['costK'] for t in edr),
                 edrCov=max(t['coverage'] for t in edr), dupK=min(t['costK'] for t in edr), toolNoOwner=len(tool_no), toolNoOwnerK=sum(t['costK'] for t in tool_no),
                 adm=adm['total'], admPR=adm['phishRes'], admNot=adm['total'] - adm['phishRes'], admNotPct=c(D(100 * (adm['total'] - adm['phishRes'])) / adm['total']),
                 admPush=adm['pushOnly'], admNone=adm['none'], vend=ven['total'], vCrit=ven['critical'], vRev=ven['criticalReviewed12m'],
                 vUnrev=ven['critical'] - ven['criticalReviewed12m'], vUnrevPct=c(D(100 * (ven['critical'] - ven['criticalReviewed12m'])) / ven['critical']), staff=B15['staff']).items():
    put('b15.' + k, v)

B16 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br16.json')))
qs, inv16 = B16['quarters'], [(i['id'], i['costK'], i['cutK']) for i in B16['investments']]
bi, bc, bu = best_within(inv16, B16['budgetK']); gi, gc, gu = ranked_fill(inv16, B16['budgetK'])
first, last = qs[0], qs[-1]
for k, v in dict(budget=B16['budgetK'], bestIds=', '.join(bi), bestCost=bc, bestCut=bu, bestLeft=B16['budgetK'] - bc, greedyIds=', '.join(gi), greedyCut=gu,
                 allCost=sum(i[1] for i in inv16), allCut=sum(i[2] for i in inv16), unfunded=', '.join(i[0] for i in inv16 if i[0] not in bi), unfundedCut=sum(i[2] for i in inv16 if i[0] not in bi), planY=sum(q['planK'] for q in qs), cut15=D(sum(q['planK'] for q in qs)) * 15 / 100, spentY=sum(q['spentK'] for q in qs),
                 spentPct=c(D(100 * sum(q['spentK'] for q in qs)) / sum(q['planK'] for q in qs)), sev1Y=sum(q['sev1'] for q in qs), sev2Y=sum(q['sev2'] for q in qs),
                 mttd1=first['mttdH'], mttd4=last['mttdH'], mttdCut=c(D(100 * (first['mttdH'] - last['mttdH'])) / first['mttdH']),
                 mttc1=first['mttcH'], mttc4=last['mttcH'], mttcCut=c(D(100 * (first['mttcH'] - last['mttcH'])) / first['mttcH'])).items():
    put('b16.' + k, v)
for n, q in enumerate(qs, 1):
    put('b16.kev%d' % n, c(D(100 * q['kevMet']) / q['kevDue'])); put('b16.pr%d' % n, c(D(100 * q['adminsPR']) / q['admins']))
    put('b16.vend%d' % n, c(D(100 * q['critReviewed']) / q['critVendors'])); put('b16.click%d' % n, c(D(100 * q['clicked']) / q['sent']))

# ---- Phase 5a: board, people and change, vendors, BRL-15, BR-17, BR-18 (written from the lesson and packet rules)
bud = D(40000); run = bud * 68 / 100; chg = bud - run; cut = bud * 20 / 100
for k_, v in dict(ytdPlan=22800, ytdSpend=23140, ytdPct=c(D(2314000) / 22800), bud=bud, runPct=68, run=run, chg=chg, cut=cut,
                  chgCutPct=c(100 * cut / chg), chgLeft=chg - cut, chgLeftPct=c(100 * (chg - cut) / chg)).items(): put('bd.' + k_, v)

eng = 180; offers = math.ceil(D(12) / D('0.75'))
for k_, v in dict(eng=eng, span8=8, mgr8=math.ceil(D(eng) / 8), span6=6, mgr6=math.ceil(D(eng) / 6), mgrMore=math.ceil(D(eng) / 6) - math.ceil(D(eng) / 8),
                  hires=12, accept=75, offers=offers, onsiteToOffer=25, onsites=offers * 4,
                  staff=3000, issued=2400, active=1320, idle=1080, activeIssuedPct=c(D(132000) / 2400), activeStaffPct=c(D(132000) / 3000),
                  price=30, idleYear=1080 * 30 * 12).items(): put('pc.' + k_, v)

b0 = D(500); g7, g3 = D('1.07'), D('1.03')
y2u, y3u, y2c, y3c = c(b0 * g7), c(b0 * g7 * g7), c(b0 * g3), c(b0 * g3 * g3)
cur = 400 * 120 + 250 * 150 + 150 * 90; nw = 800 * 105
for k_, v in dict(base=500, up=7, cap=3, y2u=y2u, y3u=y3u, totU=b0 + y2u + y3u, y2c=y2c, y3c=y3c, totC=b0 + y2c + y3c, capSave=y2u + y3u - y2c - y3c,
                  aU=400, aP=120, bU=250, bP=150, cU=150, cP=90, cur=cur, newUsers=800, newPrice=105, nw=nw, save=cur - nw, mig=30000,
                  payback=c(D(12 * 30000) / (cur - nw)), slaPct=D('99.9'), allowMin=c(D(30 * 1440) * D('0.001')), fee=20000, creditPct=10, credit=2000,
                  lossH=15000, hours=4, loss=60000, creditShare=c(D(100 * 2000) / 60000)).items(): put('bv.' + k_, v)

for k_, v in dict(lic=3000, price=30, annual=3000 * 30 * 12, active=1620, activePct=c(D(162000) / 3000), inactive=1380,
                  inactiveYear=1380 * 30 * 12, claimedH=6, measuredH=D('1.5')).items(): put('rp15.' + k_, v)

B17 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br17.json')))
tl17 = B17['tools']; dp = [x for x in tl17 if x['dupOf'] != '']
RANK17 = {'Public': 0, 'Internal': 1, 'Confidential': 2, 'Personal': 3}
uq = [dict(x, data=max([x['data']] + [d['data'] for d in dp if d['dupOf'] == x['id']], key=RANK17.get)) for x in tl17 if x['dupOf'] == '']
def tier17(x):
    if x['data'] == 'Personal':
        return 'High' if x['decides'] or x['trains'] in ('Yes', 'Unknown') else 'Medium'
    return 'Medium' if x['data'] == 'Confidential' else 'Low'
def ids_(L): return ', '.join(x['id'] for x in L)
hi17 = [x for x in uq if tier17(x) == 'High']; md17 = [x for x in uq if tier17(x) == 'Medium']; lo17 = [x for x in uq if tier17(x) == 'Low']
sens17 = [x for x in uq if x['data'] in ('Personal', 'Confidential')]
for k_, v in dict(rows=len(tl17), unique=len(uq), dup=len(dp), dupIds=ids_(dp), dupK=sum(x['costK'] for x in dp), dupOf=', '.join(x['dupOf'] for x in dp),
                  high=len(hi17), highIds=ids_(hi17), med=len(md17), medIds=ids_(md17), low=len(lo17), lowIds=ids_(lo17),
                  highUnapproved=sum(1 for x in hi17 if not x['approved']), unapproved=sum(1 for x in uq if not x['approved']), approved=sum(1 for x in uq if x['approved']),
                  noOwner=sum(1 for x in uq if x['owner'] == ''), noOwnerIds=ids_([x for x in uq if x['owner'] == '']),
                  trainsYes=sum(1 for x in sens17 if x['trains'] == 'Yes'), trainsYesIds=ids_([x for x in sens17 if x['trains'] == 'Yes']),
                  trainsUnk=sum(1 for x in sens17 if x['trains'] == 'Unknown'), trainsUnkIds=ids_([x for x in sens17 if x['trains'] == 'Unknown']),
                  decides=sum(1 for x in uq if x['decides']), decidesIds=ids_([x for x in uq if x['decides']]),
                  approvedUsers=sum(x['users'] for x in uq if x['approved']), totalK=sum(x['costK'] for x in tl17),
                  staff=B17['staff'], survey=B17['surveyUnapproved'], surveyPct=c(D(100 * B17['surveyUnapproved']) / B17['staff'])).items(): put('b17.' + k_, v)

B18 = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br18.json')))
q18, i18 = B18['quarters'], B18['investments']
inv18 = [(i['id'], i['costK'], i['valueK']) for i in i18]
bi, bc, bu = best_within(inv18, B18['budgetK']); gi, gc, gu = ranked_fill(inv18, B18['budgetK'])
forced = [i['id'] for i in i18 if i['forced']]
last = q18[-1]
for k_, v in dict(budget=B18['budgetK'], bestIds=', '.join(bi), bestCost=bc, bestValue=bu, bestLeft=B18['budgetK'] - bc,
                  greedyIds=', '.join(gi), greedyCost=gc, greedyValue=gu, gain=bu - gu, forcedIds=', '.join(forced),
                  greedyDropsForced=', '.join(f for f in forced if f not in gi) or 'none',
                  unfunded=', '.join(i[0] for i in inv18 if i[0] not in bi), unfundedValue=sum(i[2] for i in inv18 if i[0] not in bi),
                  planY=sum(q['planK'] for q in q18), spendY=sum(q['runK'] + q['changeK'] for q in q18),
                  spendPct=c(D(100 * sum(q['runK'] + q['changeK'] for q in q18)) / sum(q['planK'] for q in q18)),
                  majorsY=sum(q['majors'] for q in q18), fixesY=sum(q['boardFixes'] for q in q18), aiMeasuredY=last['aiMeasuredK'], aiClaimedY=last['aiClaimedK'],
                  aiGap4=last['aiClaimedK'] - last['aiMeasuredK']).items(): put('b18.' + k_, v)
for n, q in enumerate(q18, 1):
    put('b18.avail%d' % n, c(100 - D(100 * q['down']) / (q['days'] * 1440))); put('b18.track%d' % n, c(D(100 * q['onTrack']) / q['programs']))
    put('b18.chg%d' % n, c(D(100 * q['changeK']) / (q['runK'] + q['changeK']))); put('b18.cpo%d' % n, c(D(q['cloudK']) / q['ordersK']))
    put('b18.aiPct%d' % n, c(D(100 * q['aiMeasuredK']) / q['aiClaimedK'])); put('b18.down%d' % n, q['down']); put('b18.majors%d' % n, q['majors'])
    put('b18.fixes%d' % n, q['boardFixes']); put('b18.ai%d' % n, q['aiLive'])

# ---- Phase 5b: BRN-10 operating model under growth, BRN-11 AI portfolio (written from the briefings' stated models)
import itertools
og_n = [3, 4, 4, 5, 6, 6, 7, 8]
def og_cap(m, u): return 52 if m == 'C' else (20 + 7 * u if m == 'H' else 10 * u)
def og_q(m, u, sw):
    d = 10 * u; dl = min(d, og_cap(m, u)); g = D(20 * dl)
    v = g - (40 if m == 'H' else 0) - (25 * (u - 1) if m == 'F' else 0) - 10 * (d - dl)
    return v - g * D('0.3') if sw else v
def og_total(seq): return sum(og_q(m, og_n[i], i > 0 and m != seq[i - 1]) for i, m in enumerate(seq))
og_best, og_bv, og_cnt = None, None, 0
for seq in itertools.product('CHF', repeat=8):
    og_cnt += 1; v = og_total(seq)
    if og_bv is None or v > og_bv: og_bv, og_best = v, ''.join(seq)
og_dem = sum(200 * u for u in og_n)
for k_, v in dict(n1=3, n8=8, nList=', '.join(map(str, og_n)), req=10, val=20, demand=og_dem, seqCount=og_cnt, best=og_best, bestV=c(og_bv),
                  allC=c(og_total('C' * 8)), allH=c(og_total('H' * 8)), allF=c(og_total('F' * 8)), sw5=c(og_total('CCCCHHHH')),
                  capC=52, capH8=og_cap('H', 8), unmet8C=28, shadow8C=280, dup8F=175, gainH8=c(og_q('H', 8, False) - og_q('C', 8, False)), swPct=30,
                  q5C=c(og_q('C', 6, False)), q5H=c(og_q('H', 6, False)), q5Hsw=c(og_q('H', 6, True)), crmA=90, crmB=70, crmOne=120, crmSave=40, startK=600).items(): put('og.' + k_, v)
for k_, v in dict(best=c(og_bv), demand=og_dem, allC=c(og_total('C' * 8)), allH=c(og_total('H' * 8)), allF=c(og_total('F' * 8))).items(): put('og.pv.' + k_, v)

apU = [('U-1', 420, 600, 90, 250, True), ('U-2', 260, 500, 60, 150, True), ('U-3', 510, 700, 140, 400, True),
       ('U-4', 180, 650, 70, 300, False), ('U-5', 300, 450, 120, 100, True), ('U-6', 220, 300, 40, 200, True)]
apE = [(u[0], u[4], u[1] - u[3]) for u in apU if u[5]]
abi, abc, abn = best_within(apE, 700)
def ap_net(ids): return sum(u[1] - u[3] for u in apU if u[0] in ids)
def ap_cl(ids): return sum(u[2] - u[3] for u in apU if u[0] in ids)
def ap_cost(ids): return sum(u[4] for u in apU if u[0] in ids)
apC, apM, apA = ['U-3', 'U-4'], ['U-1', 'U-3'], [u[0] for u in apU if u[5]]
mT, cT = sum(u[1] for u in apU), sum(u[2] for u in apU)
for k_, v in dict(budget=700, bestIds=', '.join(abi), bestCost=abc, bestNet=abn, left=700 - abc, claimIds='U-3, U-4', claimCost=ap_cost(apC), claimPlan=ap_cl(apC), claimNet=ap_net(apC),
                  measIds='U-1, U-3', measCost=ap_cost(apM), measPlan=ap_cl(apM), measNet=ap_net(apM), allCost=ap_cost(apA), allIds=', '.join(apA), u4meas=180, u4claim=650,
                  claimTotal=cT, measTotal=mT, measPct=c(D(100 * mT) / cT), tasksQ=1500000, cNow=D('0.012'), cNew=D('0.004'), save=c(D(1500000 * 4) * D('0.008') / 1000),
                  startK=300, ideas=40, pilots=6).items(): put('ap.' + k_, v)
for u in apU:
    k = u[0][2:]; put('ap.net' + k, u[1] - u[3]); put('ap.meas' + k, u[1]); put('ap.claim' + k, u[2]); put('ap.run' + k, u[3]); put('ap.scale' + k, u[4])

# ---- Phase 5b case interviews
for k_, v in dict(bud=50000, runPct=70, run=35000, chg=15000, cut=10000, idle=2100, dup=1400, cloud=1800, found=5300, fromChg=4700, fromChgPct=c(D(470000) / 15000),
                  aiLive=3, aiMeas=1200, aiPilots=9, aiClaim=4000, aiPct=c(D(120000) / 4000), fin=D('412.6'), sal=D('431.0'), bi=D('418.2'),
                  salGap=c(D('431.0') - D('412.6')), biGap=c(D('418.2') - D('412.6')), salGapPct=c(100 * (D('431.0') - D('412.6')) / D('412.6')),
                  p1=9, budgetMin=D('21.6'), spentMin=D('64.8'), overX=c(D('64.8') / D('21.6')), roadmapPct=100, kevOpen=2, kevDays=14, adminMfaPct=88, admins=150, adminGap=18).items(): put('cs.' + k_, v)

# ---- TMAY: each beat's share of 60 and 75 seconds by word count, stressed beats (RealPage, IBM) weighted 1.5
words, stressed = [20, 19, 17, 26, 24], {2, 3}
w = [D(x) * (D('1.5') if i in stressed else 1) for i, x in enumerate(words)]
for i, x in enumerate(w):
    put('tm.lo.%d' % i, int((60 * x / sum(w)).quantize(D(1), rounding=ROUND_HALF_UP)))
    put('tm.hi.%d' % i, int((75 * x / sum(w)).quantize(D(1), rounding=ROUND_HALF_UP)))

# ---- TMAY lane versions (approved Nov 29): same words, different stressed beats
for lk, st in dict(data={0, 1}, ai={2, 4}, cto={2, 4}, ciso={3, 2}).items():
    lw = [D(x) * (D('1.5') if i in st else 1) for i, x in enumerate(words)]
    for i, x in enumerate(lw):
        put('tmL.%s.lo.%d' % (lk, i), int((60 * x / sum(lw)).quantize(D(1), rounding=ROUND_HALF_UP)))
        put('tmL.%s.hi.%d' % (lk, i), int((75 * x / sum(lw)).quantize(D(1), rounding=ROUND_HALF_UP)))

print(json.dumps(out, indent=1))
