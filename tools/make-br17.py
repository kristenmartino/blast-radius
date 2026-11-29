"""Writes data/br17.json: Fenwick & Sloane's AI tool and model inventory, all fictional, for packet BR-17 (AI acceptable-use
policy and model inventory from a messy starting state). Fixed values.

Inventory fields: id, name, use, owner ('' = none found), source, data (most sensitive data the tool touches: Public,
Internal, Confidential or Personal), decides (the output decides, or ranks people for a decision, about clients, staff or
candidates), trains (the vendor may train on our data: Yes, No or Unknown), approved (on IT's approved list), users,
costK (annual cost, $k; 0 = free or in house), dupOf (id of the tool this entry duplicates, '' if none).
The tier rule is stated in the packet; math/numbers.js and math/numbers.py apply it independently."""
import json, os

ROWS = [
 # id, name, use, owner, source, data, decides, trains, approved, users, costK, dupOf
 ('A-01', 'Drafting assistant (enterprise licence)', 'Writing and summarizing', 'IT', 'Vendor service', 'Internal', False, 'No', True, 900, 162, ''),
 ('A-02', 'Free chatbot on personal accounts', 'Writing and summarizing', '', 'Consumer app', 'Confidential', False, 'Yes', False, 410, 0, ''),
 ('A-03', 'Meeting transcription bot', 'Meeting notes', '', 'Vendor service', 'Confidential', False, 'Unknown', False, 230, 18, ''),
 ('A-04', 'Code assistant', 'Coding', 'Engineering', 'Vendor service', 'Confidential', False, 'No', True, 140, 34, ''),
 ('A-05', 'Resume screening add-on', 'Ranking job candidates', 'HR', 'Vendor service', 'Personal', True, 'Unknown', False, 12, 22, ''),
 ('A-06', 'Client document Q&A', 'Answering client questions from their contracts', 'Client Services', 'Built in house on a model API', 'Personal', False, 'No', False, 60, 48, ''),
 ('A-07', 'Invoice extraction', 'Reading supplier invoices', 'Finance', 'Vendor service', 'Confidential', False, 'No', True, 25, 30, ''),
 ('A-08', 'Translation browser extension', 'Translating client emails', '', 'Browser extension', 'Personal', False, 'Yes', False, 95, 0, ''),
 ('A-09', 'Marketing image generator', 'Campaign images', 'Marketing', 'Vendor service', 'Public', False, 'Yes', False, 18, 6, ''),
 ('A-10', 'Client churn model', 'Flagging clients likely to leave', 'Data and Analytics', 'Built in house', 'Personal', False, 'No', True, 8, 0, ''),
 ('A-11', 'Drafting assistant (team licences on a card)', 'Writing and summarizing', 'Sales', 'Vendor service', 'Confidential', False, 'No', False, 70, 25, 'A-01'),
 ('A-12', 'Credit limit scoring', 'Setting client credit limits', 'Finance', 'Vendor model', 'Personal', True, 'No', False, 6, 40, ''),
 ('A-13', 'Meeting transcription (second vendor)', 'Meeting notes', '', 'Vendor service', 'Confidential', False, 'Unknown', False, 55, 7, 'A-03'),
 ('A-14', 'Support reply suggestions', 'Drafting replies to client tickets', 'Client Services', 'Vendor service', 'Personal', False, 'Yes', False, 40, 15, ''),
 ('A-15', 'Performance review summaries (pilot)', 'Summarizing staff reviews for managers', 'HR', 'Built in house on a model API', 'Personal', True, 'No', False, 15, 0, ''),
 ('A-16', 'Contract clause checker', 'Flagging risky contract clauses', 'Legal', 'Vendor service', 'Confidential', False, 'No', True, 20, 28, ''),
 ('A-17', 'Slide generator', 'Presentations', '', 'Vendor service', 'Internal', False, 'Unknown', False, 120, 9, ''),
 ('A-18', 'Revenue forecast model', 'Quarterly revenue forecast', 'Finance', 'Built in house', 'Confidential', False, 'No', True, 4, 0, ''),
]
KEYS = ['id', 'name', 'use', 'owner', 'source', 'data', 'decides', 'trains', 'approved', 'users', 'costK', 'dupOf']
OUT = {
 'note': 'Fictional. Written by tools/make-br17.py for packet BR-17; do not edit by hand.',
 'staff': 1800,
 'surveyUnapproved': 640,   # staff who said in the survey that they use an AI tool not on the approved list
 'tools': [dict(zip(KEYS, r)) for r in ROWS],
}
path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'br17.json')
with open(path, 'w') as f: json.dump(OUT, f, indent=1); f.write('\n')
print('wrote', path)
