// Downloads the Gray's Anatomy plates of the anatomy game and makes our cleaned copies. Run by
// hand, not part of build:seo (see "Anatomy" in CLAUDE.md):
//   node scripts/import-anatomy.mjs <new empty folder for the downloads>
// For each plate in js/data/anatomy.js it asks the Wikimedia Commons API for the ORIGINAL upload
// (never a thumbnail), checks the licence template on its file page and the size, downloads it,
// checks its sha1 against Commons, checks that "Fig. <n>.- <caption>" is printed in the archive.org
// text of the 1918 edition (anatomyofhumanbo00grayrich; the scan, not Commons descriptions), and
// runs scripts/lib/clean-anatomy-plate.py (python3 -I, Pillow), which paints out the printed
// label words listed in data/anatomy/labels.json, to write icons/anatomy/<id>.webp. Look at every
// cleaned picture afterwards: a label left behind or a line painted away needs a box edit.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { ANATOMY } from '../js/data/anatomy.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const UA = { 'User-Agent': 'QuizBuffetBuild/1.0' };
const SCAN = 'https://archive.org/download/anatomyofhumanbo00grayrich/anatomyofhumanbo00grayrich_djvu.txt';

const flat = s => s.replace(/\s+/g, ' ');
const wait = ms => new Promise(r => setTimeout(r, ms));

// Wikimedia answers 429 when asked too fast: wait and try again
async function get(url) {
  for (let i = 0; ; i++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) return res;
    if (i === 4) throw new Error(`${url}: HTTP ${res.status}`);
    await wait(5000 * (i + 1));
  }
}

async function fileInfo(file) {
  const q = new URLSearchParams({ action: 'query', format: 'json', titles: `File:${file}`, prop: 'imageinfo|revisions', iiprop: 'url|sha1|size', rvprop: 'content', rvslots: 'main' });
  const res = await get(`https://commons.wikimedia.org/w/api.php?${q}`);
  const page = Object.values((await res.json()).query.pages)[0];
  if (!page.imageinfo) throw new Error(`${file}: not on Wikimedia Commons`);
  return { ...page.imageinfo[0], text: page.revisions[0].slots.main['*'] };
}

async function main() {
  const dir = process.argv[2];
  if (!dir) throw new Error('usage: node scripts/import-anatomy.mjs <empty download folder>');
  fs.mkdirSync(dir, { recursive: true });
  const scan = flat(await (await get(SCAN)).text());
  for (const p of ANATOMY.PLATES) {
    const info = await fileInfo(p.file);
    if (!info.text.includes(`{{${p.licence}}}`)) throw new Error(`${p.file}: licence {{${p.licence}}} not on its file page`);
    if (info.width !== p.w || info.height !== p.h) throw new Error(`${p.file}: size ${info.width}x${info.height}, data says ${p.w}x${p.h}`);
    // the 1918 OCR prints "FIG. 188. Side view..." with varying dashes and spaces
    const cap = new RegExp(`F[Ii][GgOo]\\.? ?${p.fig}\\.?[^A-Za-z]{0,6}${flat(p.caption).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
    if (!cap.test(scan)) throw new Error(`${p.id}: caption of figure ${p.fig} not found in the 1918 scan`);
    const raw = path.join(dir, p.file);
    const buf = Buffer.from(await (await get(info.url)).arrayBuffer());
    if (crypto.createHash('sha1').update(buf).digest('hex') !== info.sha1) throw new Error(`${p.file}: sha1 does not match Commons`);
    fs.writeFileSync(raw, buf);
    const out = path.join(ROOT, 'icons/anatomy', `${p.id}.webp`);
    execFileSync('python3', ['-I', path.join(ROOT, 'scripts/lib/clean-anatomy-plate.py'), raw, path.join(ROOT, 'data/anatomy/labels.json'), p.id, out], { stdio: 'inherit' });
    await wait(1500);
    console.log(`${p.id}: Fig. ${p.fig} "${p.caption}", https://commons.wikimedia.org/wiki/File:${p.file} (${p.licence}), ${fs.statSync(out).size} bytes`);
  }
}

main().catch(e => { console.error(e.message); process.exit(1); });
