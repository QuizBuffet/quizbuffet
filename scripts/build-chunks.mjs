// Quiz chunks: lets the practice quiz and the mixed quiz show the first question without
// downloading whole question banks (a big domain file is 300 to 500 KB gzipped).
//
// Writes, for every live cert (js/data/certifications/_manifest.js), GENERATED and minified:
//   data/chunks/<cert>/index.json            { v, k, d: { <domain>: { n, r, f, c? } } }
//       n  questions in the domain file
//       r  the question ids in file order as runs [[firstId, count], ...]
//       f  one difficulty digit per question in file order (0 easy, 1 medium, 2 medium-hard, 3 hard)
//       c  only on a chunked domain: true; question at file position p is in chunk floor(p / k)
//   data/chunks/<cert>/<domain>/<n>.json     { cert, domain, from, questions: [...] } (k questions each)
// A domain file up to MIN_BYTES is not chunked: the quiz reads the domain file itself.
//
// The domain files in data/certifications/ stay the only source of truth and every other reader
// (domain page, flashcards, daily, offline save, embed, ...) keeps reading them. data/chunks/ is
// gitignored: `npm run build:seo` writes it locally and .github/workflows/deploy.yml writes it
// before the upload. If it is missing the quiz falls back to the domain files (js/loader).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SRC = path.join(ROOT, 'data', 'certifications');
const OUT = path.join(ROOT, 'data', 'chunks');
// Fixed count per chunk, so editing one question rewrites one chunk, not every later one.
const K = 40;
const MIN_BYTES = 250000;
const DIFF = { easy: '0', medium: '1', 'medium-hard': '2', hard: '3' };

const runsOf = ids => {
  const r = [];
  for (const id of ids) {
    const last = r[r.length - 1];
    if (last && last[0] + last[1] === id) last[1]++;
    else r.push([id, 1]);
  }
  return r;
};

// Writes only when the bytes differ, so an unchanged build leaves file times alone.
const put = (file, text) => {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  return true;
};

export async function buildChunks(root = ROOT) {
  const { order } = await import(pathToFileURL(path.join(root, 'js', 'data', 'certifications', '_manifest.js')).href);
  const keepDirs = new Set();
  let files = 0, chunked = 0, written = 0;
  for (const cert of order) {
    const dir = path.join(SRC, cert);
    if (!fs.existsSync(dir)) continue;
    keepDirs.add(cert);
    const index = { v: 1, k: K, d: {} };
    const keep = new Set(['index.json']);
    for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.json')).sort()) {
      const domain = f.slice(0, -5);
      const raw = fs.readFileSync(path.join(dir, f), 'utf8');
      const qs = JSON.parse(raw).questions || [];
      if (!qs.every(q => Number.isInteger(q.id))) throw new Error(`build-chunks: non-integer id in ${cert}/${f}`);
      const entry = { n: qs.length, r: runsOf(qs.map(q => q.id)), f: qs.map(q => DIFF[q.difficulty] ?? '1').join('') };
      if (Buffer.byteLength(raw) > MIN_BYTES) {
        entry.c = true;
        chunked++;
        keep.add(domain);
        const keepN = new Set();
        for (let i = 0; i * K < qs.length; i++) {
          const text = JSON.stringify({ cert, domain, from: i * K, questions: qs.slice(i * K, (i + 1) * K) });
          if (put(path.join(OUT, cert, domain, `${i}.json`), text)) written++;
          keepN.add(`${i}.json`);
          files++;
        }
        for (const x of fs.readdirSync(path.join(OUT, cert, domain))) if (!keepN.has(x)) fs.rmSync(path.join(OUT, cert, domain, x), { recursive: true });
      }
      index.d[domain] = entry;
    }
    if (put(path.join(OUT, cert, 'index.json'), JSON.stringify(index))) written++;
    for (const x of fs.readdirSync(path.join(OUT, cert))) if (!keep.has(x)) fs.rmSync(path.join(OUT, cert, x), { recursive: true });
  }
  if (fs.existsSync(OUT)) for (const x of fs.readdirSync(OUT)) if (!keepDirs.has(x)) fs.rmSync(path.join(OUT, x), { recursive: true });
  console.log(`  ✓ data/chunks: ${keepDirs.size} indexes, ${chunked} big domains in ${files} chunks of ${K} (${written} files written)`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await buildChunks();
