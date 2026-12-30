// The quote check for the Famous American words game, run by scripts/build-famous-words.mjs on
// every build. Reads data/famous-words/docs.json and lines.json and the saved official
// transcripts (data/famous-words/transcripts/<src>.txt, written by import-famous-words.mjs) and
// throws on the first problem:
// - every quoted line, with its missing words put back, is a literal substring of its document's
//   transcript (only whitespace and quote characters are normalized), never of a "Page note:" line;
// - each wrong choice put in the blank is NOT in the transcript, and the four choices differ;
// - a document's year and author are stated on its official page: every `facts` string is in the
//   file, one of them holds the year, and (for a person) one holds the author's last name;
// - no em or en dash and no double hyphen in anything the page shows.
// Returns the bank the browser loads: { docs, lines } with each line cut into a, b (the missing
// words), c and its three wrong choices x.
import fs from 'node:fs';
import path from 'node:path';
import { FW_SOURCES } from './famousWordsSources.mjs';

export const fwNorm = s => String(s).replace(/[\u2018\u2019\u201b\u2032]/g, "'").replace(/[\u201c\u201d\u201f\u2033]/g, '"')
  .replace(/\s+/g, ' ').replace(/ ([,.;:!?])/g, '$1').trim();
const DASH = /[\u2013\u2014]|--/;

export function checkFamousWords(ROOT) {
  const dir = path.join(ROOT, 'data/famous-words');
  const docs = JSON.parse(fs.readFileSync(path.join(dir, 'docs.json'), 'utf8'));
  const lines = JSON.parse(fs.readFileSync(path.join(dir, 'lines.json'), 'utf8'));
  const urls = Object.fromEntries(FW_SOURCES.map(s => [s.id, s.url]));
  const texts = {};
  const read = src => {
    if (!texts[src]) {
      const raw = fs.readFileSync(path.join(dir, 'transcripts', `${src}.txt`), 'utf8').split('\n');
      texts[src] = { body: fwNorm(raw.filter(l => !l.startsWith('Page note:')).join(' ')), all: fwNorm(raw.join(' ')) };
    }
    return texts[src];
  };
  const byId = {};
  for (const d of docs) {
    const fail = why => { throw new Error(`famous words doc ${d.id}: ${why}`); };
    if (byId[d.id]) fail('duplicate id');
    if (!urls[d.src]) fail(`no source ${d.src}`);
    if (!Number.isInteger(d.year) || !d.title || !d.who || !d.facts?.length) fail('missing title, year, who or facts');
    if ([d.title, d.who].some(s => DASH.test(s))) fail('dash in title or who');
    const { all } = read(d.src);
    for (const f of d.facts) if (!all.includes(fwNorm(f))) fail(`fact not on the page: ${f}`);
    if (!d.facts.some(f => f.includes(String(d.year)))) fail(`no fact gives the year ${d.year}`);
    const last = d.who.split(' ').pop().toLowerCase();
    if (!d.law && !d.facts.some(f => f.toLowerCase().includes(last))) fail(`no fact names ${d.who}`);
    byId[d.id] = { id: d.id, title: d.title, year: d.year, who: d.who, url: urls[d.src], ...(d.law ? { law: 1 } : {}) };
  }
  const count = {};
  const seen = new Set();
  const out = lines.map((l, i) => {
    const fail = why => { throw new Error(`famous words line #${i} (${l.d}): ${why}`); };
    const d = docs.find(x => x.id === l.d);
    if (!d) fail('unknown document');
    const m = /^([^[\]]*)\[([^[\]]+)\]([^[\]]*)$/.exec(l.q);
    if (!m) fail('needs exactly one [missing words] part');
    const [, a, b, c] = m;
    if (DASH.test(l.q) || l.x.some(x => DASH.test(x))) fail('dash');
    if (l.q.length > 320) fail('too long');
    const { body } = read(d.src);
    if (!body.includes(fwNorm(a + b + c))) fail(`not in the transcript: ${a + b + c}`);
    if (seen.has(fwNorm(a + b + c))) fail('repeated line');
    seen.add(fwNorm(a + b + c));
    if (!Array.isArray(l.x) || l.x.length !== 3) fail('needs three wrong choices');
    const all = [b, ...l.x].map(s => s.trim().toLowerCase());
    if (new Set(all).size !== 4 || l.x.some(x => !x.trim())) fail('choices must differ');
    for (const x of l.x) if (body.includes(fwNorm(a + x + c))) fail(`wrong choice "${x}" is also in the transcript`);
    count[l.d] = (count[l.d] || 0) + 1;
    return { id: `${l.d}-${count[l.d]}`, d: l.d, a, b, c, x: l.x };
  });
  const people = new Set(docs.filter(d => !d.law).map(d => d.who));
  if (people.size < 4) throw new Error('famous words: fewer than 4 speakers for Who said it');
  return { docs: Object.values(byId), lines: out };
}
