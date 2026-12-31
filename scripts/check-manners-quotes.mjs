// Checks every 1922 quote in data/manners/scenarios.json against the book's plain text (see
// "Is this rude?" in CLAUDE.md). Run by hand: node scripts/check-manners-quotes.mjs <etiquette.txt>
// (the Etiquette, 1922, plain-text ebook #14314; not committed). A quote must appear word for word,
// whitespace and italic underscores aside, inside the chapter it is credited to; " ... " splits a
// quote into parts that must appear in that order. Exits 1 on any miss.
import fs from 'node:fs';
import path from 'node:path';
import { MN } from '../js/data/manners.js';

const file = process.argv[2];
if (!file) { console.error('usage: node scripts/check-manners-quotes.mjs <etiquette.txt>'); process.exit(2); }
const norm = s => s.replace(/_/g, '').replace(/\s+/g, ' ').trim();
const lines = fs.readFileSync(file, 'utf8').replace(/\r/g, '').split('\n');
const chapters = {};
let cur = null;
for (const line of lines) {
  const m = /^CHAPTER ([IVXL]+)$/.exec(line.trim());
  if (m) { cur = m[1]; chapters[cur] = []; continue; }
  if (cur) chapters[cur].push(line);
}
for (const k of Object.keys(chapters)) chapters[k] = norm(chapters[k].join('\n'));
const list = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '../data/manners/scenarios.json'), 'utf8'));
let bad = 0, n = 0;
for (const s of list) {
  if (!s.q) continue;
  n += 1;
  if (!MN.CHAPTERS[s.ch]) { console.log(`${s.id}: chapter ${s.ch} is not in MN.CHAPTERS`); bad += 1; continue; }
  const text = chapters[s.ch] || '';
  let at = 0;
  for (const part of s.q.split(' ... ').map(norm)) {
    const i = text.indexOf(part, at);
    if (i < 0) { console.log(`${s.id}: not found in chapter ${s.ch}: ${part}`); bad += 1; break; }
    at = i + part.length;
  }
}
console.log(`${n} quotes checked, ${bad} not found`);
process.exit(bad ? 1 : 0);
