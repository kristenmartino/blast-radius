// Writes the Phase 5b blind-check packet: BRN-10 and BRN-11 (briefing, steps and options, no key) and the five case
// interviews (packet sections and checklists). Usage: node tools/export-blind-5b.js <dir>. The key goes to <dir>-key.json.
'use strict';
const fs = require('fs'), path = require('path');
const B = require('../build/bank.json'), dir = process.argv[2]; if (!dir) throw new Error('usage: export-blind-5b.js <dir>');
fs.mkdirSync(dir, { recursive: true });
const L = 'ABCD'; let out = '', key = {};
for (const id of ['BRN-10', 'BRN-11']) { const r = B.runs.find(x => x.id === id);
  out += '# ' + id + ' ' + r.title + '\n\n' + r.briefing + '\n\n';
  for (const s of r.steps) { out += '## ' + s.id + ' (' + s.phase + ')\n' + s.stem + '\n' + s.options.map((o, j) => L[j] + '. ' + o).join('\n') + '\n\n'; key[s.id] = L[s.answer]; } }
fs.writeFileSync(path.join(dir, 'runs.md'), out);
for (const id of ['BR-19', 'BR-20', 'BR-21', 'BR-22', 'BR-23']) { const p = B.craft.find(x => x.id === id);
  fs.writeFileSync(path.join(dir, id.toLowerCase() + '.json'), JSON.stringify({ id, title: p.title, sections: p.sections, checklist: p.stages[0].checklist }, null, 1)); }
fs.writeFileSync(dir.replace(/\/$/, '') + '-key.json', JSON.stringify(key, null, 1));
console.log('wrote', dir);
