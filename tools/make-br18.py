"""Writes data/br18.json: Corbel Distribution's technology, data and AI figures for the last four quarters and next year's
candidate investments, all fictional, for packet BR-18 (Quarterly board technology, data and AI briefing from raw data).
Fixed values. Corbel is the company of BR-7 (First 90 days as CIO), a year later.

Quarter fields: q, days (days in the quarter), down (minutes the order portal was unavailable), majors (major incidents),
programs and onTrack (change programs, and those on time and budget), runK and changeK (spend on running systems and on
change, $k), planK (budget, $k), ordersK (orders, thousands), cloudK (cloud cost, $k), boardFixes (board-pack figures
corrected after publication), aiLive (AI use cases in production), aiMeasuredK and aiClaimedK (value a year, $k: measured
by Finance, and claimed by the sponsoring teams).
Investment fields: id, name, costK (first-year cost, $k), valueK (value a year, $k: risk reduced or saving, from the
business cases), forced (true if a deadline outside the company's control forces it: support ends).
The best set within the budget is found by checking every combination, in math/numbers.js and again in math/numbers.py."""
import json, os

Q = [
 # q, days, down, majors, programs, onTrack, runK, changeK, planK, ordersK, cloudK, boardFixes, aiLive, aiMeasuredK, aiClaimedK
 ('Q1', 90, 410, 4, 12, 6, 5200, 2300, 7600, 820, 410, 5, 2, 120, 400),
 ('Q2', 91, 260, 3, 12, 7, 5150, 2450, 7600, 860, 420, 4, 3, 260, 650),
 ('Q3', 92, 180, 2, 12, 9, 5100, 2600, 7600, 900, 432, 2, 5, 540, 900),
 ('Q4', 92, 95, 1, 12, 10, 5050, 2800, 7600, 980, 445, 1, 6, 700, 1100),
]
INV = [
 ('J-1', 'Second-region failover for the order portal', 450, 600, False),
 ('J-2', 'Warehouse system upgrade (vendor support ends next September)', 700, 650, True),
 ('J-3', 'Automated data quality checks on the board pack', 150, 260, False),
 ('J-4', 'Route optimization model into production', 300, 420, False),
 ('J-5', 'Replace the HR system', 600, 300, False),
 ('J-6', 'Self-service developer platform', 400, 380, False),
]
OUT = {
 'note': 'Fictional. Written by tools/make-br18.py for packet BR-18; do not edit by hand.',
 'quarters': [dict(zip(['q', 'days', 'down', 'majors', 'programs', 'onTrack', 'runK', 'changeK', 'planK', 'ordersK', 'cloudK', 'boardFixes', 'aiLive', 'aiMeasuredK', 'aiClaimedK'], q)) for q in Q],
 'investments': [dict(zip(['id', 'name', 'costK', 'valueK', 'forced'], i)) for i in INV],
 'budgetK': 1500,
}
path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br18.json')
with open(path, 'w') as f: json.dump(OUT, f, indent=1); f.write('\n')
print('wrote', path)
