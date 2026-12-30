// One-time importer (run by hand, not part of build:seo) of the mental math lessons: merges the
// problem files written from Ray's New Intellectual Arithmetic (1877, public domain in the US,
// https://archive.org/details/raysnewintellect00rayjrich) into data/mental-math/ray.json.
// Usage: node scripts/import-ray.mjs <part1.json> [<part2.json> ...]
// Each input is a list of { l lesson, n book number, q question, x expression, u unit }. The
// answer is never stored: the site computes it from x (evalExpr). A problem is refused when x is
// not a whole number of 0 or more, or uses a number its question does not show.
import fs from 'node:fs';
import { MM } from '../js/data/mentalMath.js';
import { checkProblem } from './lib/checkRayProblem.mjs';

const SKIP = new Set(['2.15']); // asks "how many eggs" but the book answers in dozens
const SKIP_TEXT = /opium|shilling/i; // left out on purpose: a price of opium is no problem for a game, and shillings are old British money nobody here counts in
const all = process.argv.slice(2).flatMap(f => JSON.parse(fs.readFileSync(f, 'utf8')));
const byLesson = new Map();
let bad = 0;
for (const p of all) {
  if (SKIP.has(`${p.l}.${p.n}`) || SKIP_TEXT.test(p.q)) continue;
  const err = checkProblem(p.q, p.x);
  if (err) { bad += 1; console.error(`${p.l}.${p.n} ${err}: ${p.q} [${p.x}]`); continue; }
  if (!byLesson.has(p.l)) byLesson.set(p.l, new Map());
  const seen = byLesson.get(p.l);
  if (!seen.has(p.q)) seen.set(p.q, [p.q, p.x.replace(/\s+/g, ''), p.u || '']);
}
if (bad) { console.error(`${bad} problems refused, nothing written`); process.exit(1); }
const topicOf = l => (MM.TOPICS.find(([, a, b]) => l >= a && l <= b) || [])[0];
const lessons = [...byLesson.keys()].sort((a, b) => a - b).map(l => ({ l, topic: topicOf(l), p: [...byLesson.get(l).values()] }));
for (const ls of lessons) if (!ls.topic) throw new Error(`lesson ${ls.l} has no topic in MM.TOPICS`);
fs.mkdirSync('data/mental-math', { recursive: true });
fs.writeFileSync('data/mental-math/ray.json', JSON.stringify({ source: MM.SOURCE, lessons }));
console.log(lessons.map(ls => `${ls.l}:${ls.p.length}`).join(' '), '=', lessons.reduce((n, ls) => n + ls.p.length, 0), 'problems');
