// One-time importer for the typing library (see "Typing practice" in CLAUDE.md). Not part of
// build:seo: run it by hand when a book is added, then commit data/books/.
//   node scripts/import-books.mjs <folder with <id>.txt files>
// A missing <id>.txt is downloaded into that folder. For each book in scripts/lib/bookSources.mjs
// it cuts the ebook header, licence and front matter, turns the text into characters a US keyboard
// types (straight quotes, hyphens for dashes, no accents; a book with lang 'fr' keeps the French
// lower-case accents, see cleanBookText.mjs), and cuts it into pages of about
// TYPING.PAGE characters that end on a sentence. Writes data/books/index.json and
// data/books/<slug>/<n>.json (TYPING.CHUNK pages each), minified. Throws on any character left
// outside printable ASCII, so a new book cannot bring in something that cannot be typed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOOK_SOURCES } from './lib/bookSources.mjs';
import { TYPING } from '../js/data/typing.js';
import { cleanBookText, BOOK_ACCENTS } from './lib/cleanBookText.mjs';
import { cutPages } from './lib/cutPages.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = process.argv[2];
if (!rawDir) throw new Error('usage: node scripts/import-books.mjs <folder with <id>.txt files>');
const norm = s => s.trim().replace(/\s+/g, ' ');

async function rawText(id) {
  const file = path.join(rawDir, `${id}.txt`);
  if (!fs.existsSync(file)) {
    const res = await fetch(`https://www.gutenberg.org/cache/epub/${id}/pg${id}.txt`, { headers: { 'user-agent': 'Mozilla/5.0 book-import' } });
    if (!res.ok) throw new Error(`book ${id}: HTTP ${res.status}`);
    fs.writeFileSync(file, await res.text());
  }
  return fs.readFileSync(file, 'utf8').replace(/\r/g, '');
}

function body(src, text) {
  let lines = text.split('\n');
  const a = lines.findIndex(l => l.startsWith('*** START OF'));
  const b = lines.findIndex(l => l.startsWith('*** END OF'));
  if (a < 0 || b < 0) throw new Error(`${src.slug}: ebook markers not found`);
  lines = lines.slice(a + 1, b);
  const prefix = src.start.endsWith('...') ? src.start.slice(0, -3) : null;
  let seen = 0;
  const from = lines.findIndex(l => (prefix ? norm(l).startsWith(prefix) : norm(l) === src.start) && ++seen === (src.nth || 1));
  if (from < 0) throw new Error(`${src.slug}: start line not found`);
  lines = lines.slice(from);
  if (src.drop) lines = lines.filter(l => !src.drop.includes(norm(l)));
  if (src.end) {
    const stop = src.end.endsWith('...') ? src.end.slice(0, -3) : null;
    const to = lines.findIndex(l => (stop ? norm(l).startsWith(stop) : norm(l) === src.end));
    if (to < 0) throw new Error(`${src.slug}: end line not found`);
    lines = lines.slice(0, to);
  }
  return src.notes ? lines.join('\n').replace(/\s*\[[^\]]*\]/g, '') : lines.join('\n');
}

const index = [];
const outDir = path.join(ROOT, 'data', 'books');
fs.rmSync(outDir, { recursive: true, force: true });
for (const src of BOOK_SOURCES) {
  const paras = cleanBookText(body(src, await rawText(src.id)), src.lang);
  const bad = [...paras.join('\n')].find(c => !/[\x20-\x7e\n]/.test(c) && !(src.lang === 'fr' && BOOK_ACCENTS.includes(c)));
  if (bad) throw new Error(`${src.slug}: cannot be typed on its keyboard: ${JSON.stringify(bad[0])} (U+${bad[0].codePointAt(0).toString(16)})`);
  const pages = cutPages(paras, TYPING.PAGE, TYPING.PAGE_MAX);
  fs.mkdirSync(path.join(outDir, src.slug), { recursive: true });
  for (let i = 0; i * TYPING.CHUNK < pages.length; i++) {
    fs.writeFileSync(path.join(outDir, src.slug, `${i}.json`), JSON.stringify({ book: src.slug, from: i * TYPING.CHUNK, pages: pages.slice(i * TYPING.CHUNK, (i + 1) * TYPING.CHUNK) }));
  }
  const chars = pages.reduce((n, p) => n + p.length, 0);
  index.push({ slug: src.slug, title: src.title, author: src.author, year: src.year, ...(src.lang ? { lang: src.lang } : {}), pages: pages.length, chars });
  console.log(`${src.slug}: ${pages.length} pages, ${chars} characters`);
}
index.sort((x, y) => x.pages - y.pages);
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index));
console.log(`${index.length} books, ${index.reduce((n, b) => n + b.pages, 0)} pages`);
