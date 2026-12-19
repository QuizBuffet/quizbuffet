// Reports how many practice questions keep their written choice order (owner plan #10) and why:
// noShuffle flag, a choice that points at other choices, or a letter named in the stem or an
// explanation. Same rule as the browser (js/components/question/pinReason.js).
// Usage: node scripts/check-shuffle-pins.mjs [--list <reason>] [--cert <slug>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pinReason } from '../js/components/question/pinReason.js';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIR = path.join(ROOT, 'data', 'certifications');
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const list = arg('--list'), only = arg('--cert');
const total = { all: 0, flag: 0, combo: 0, letter: 0 };
const perCert = {};
for (const cert of fs.readdirSync(DIR).sort()) {
  if (only && cert !== only) continue;
  const dir = path.join(DIR, cert);
  if (!fs.statSync(dir).isDirectory()) continue;
  const row = perCert[cert] = { all: 0, flag: 0, combo: 0, letter: 0 };
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    const { questions = [] } = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const q of questions) {
      const r = pinReason(q);
      row.all++; total.all++;
      if (!r) continue;
      row[r]++; total[r]++;
      if (list === r) console.log(`${cert}/${f.replace('.json', '')}#${q.id}`);
    }
  }
}
if (!list) {
  for (const [c, r] of Object.entries(perCert)) {
    const pinned = r.flag + r.combo + r.letter;
    if (pinned) console.log(`${c}: ${pinned} of ${r.all} pinned (flag ${r.flag}, combo ${r.combo}, letter ${r.letter})`);
  }
  const pinned = total.flag + total.combo + total.letter;
  console.log(`\nTotal: ${total.all} questions, ${pinned} keep their order (${(pinned / total.all * 100).toFixed(1)}%): noShuffle flag ${total.flag}, all/none/both-style choice ${total.combo}, letter named in stem or explanation ${total.letter}. ${total.all - pinned} shuffle.`);
}
