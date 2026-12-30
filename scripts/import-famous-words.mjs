// One-time importer for the Famous American words game (run by hand, NOT part of build:seo):
//   node scripts/import-famous-words.mjs <folder of downloaded pages>
// For every document in scripts/lib/famousWordsSources.mjs it reads the saved page (HTML, or the
// Senate PDF through pdftotext), turns it into plain text, keeps only the transcript between
// `start` and `end`, puts the `notes` lines (date and author, copied whole) on top as "Page note:"
// lines, and writes data/famous-words/transcripts/<id>.txt. The build checks every
// quoted line against these files (scripts/lib/checkFamousWords.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { FW_SOURCES } from './lib/famousWordsSources.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '\u2019', lsquo: '\u2018', rdquo: '\u201d', ldquo: '\u201c', mdash: '\u2014', ndash: '\u2013', hellip: '\u2026', sect: '\u00a7', ntilde: '\u00f1', times: '\u00d7' };

function htmlText(h) {
  h = h.replace(/<(script|style|noscript|svg|head)[\s\S]*?<\/\1>/gi, ' ');
  h = h.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|h[1-6]|li|tr|blockquote)>/gi, '\n').replace(/<[^>]+>/g, ' ');
  return h.replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCodePoint(parseInt(x, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
}

const dir = process.argv[2];
if (!dir) { console.error('usage: node scripts/import-famous-words.mjs <folder>'); process.exit(1); }
const out = path.join(ROOT, 'data/famous-words/transcripts');
fs.mkdirSync(out, { recursive: true });
function pageLines(name) {
  const file = path.join(dir, name);
  const raw = name.endsWith('.pdf') ? execFileSync('pdftotext', [file, '-'], { encoding: 'utf8' }) : htmlText(fs.readFileSync(file, 'utf8'));
  return raw.split('\n').map(l => l.replace(/[ \t\u00a0]+/g, ' ').trim()).filter(Boolean);
}

for (const s of FW_SOURCES) {
  const lines = pageLines(s.raw);
  const notes = (s.notes || []).map(n => {
    const line = pageLines(n.raw).find(l => l.includes(n.has));
    if (!line) throw new Error(`${s.id}: note "${n.has}" not found in ${n.raw}`);
    return `Page note: ${line}`;
  });
  const a = lines.findIndex(l => l.startsWith(s.start));
  const b = lines.findIndex((l, i) => i > a && l.startsWith(s.end));
  if (a < 0 || b < 0) throw new Error(`${s.id}: start or end line not found`);
  fs.writeFileSync(path.join(out, `${s.id}.txt`), [...notes, ...lines.slice(a, b)].join('\n') + '\n');
  console.log(`  ${s.id}: ${b - a} lines`);
}
