// Imports the flag quiz drawings (see "Flag quiz" in CLAUDE.md). Run by hand, never by build:seo:
//   node scripts/import-world-flags.mjs <empty folder for the raw downloads>
// For every row of scripts/lib/worldFlagSources.mjs it asks the Wikimedia Commons API for the
// file's licence (extmetadata LicenseShortName / License), keeps it only when it says public
// domain or CC0 (anything else is skipped and reported), downloads the SVG into the raw folder,
// refuses a file with script, event handlers, foreignObject or outside links, optimizes it with
// svgo (npx svgo@3) into icons/world-flags/<iso2>.svg, and writes:
//   data/world-flags/sources.json  [{ c, file, url, lic }] the per-flag record the page lists
//   js/data/worldFlags.js           GENERATED [[iso2, region, English name], ...] for the browser
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { FLAG_SOURCES, FLAG_SKIP } from './lib/worldFlagSources.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = { 'User-Agent': 'flag-importer/1.0 (static site build script)' };
const OUT = path.join(ROOT, 'icons/world-flags');
const PD = /public domain|^pd|cc0/i;
const UNSAFE = /<script|<foreignObject|\son[a-z]+\s*=|javascript:|(?:xlink:)?href\s*=\s*["'](?:https?:|\/\/|data:text)/i;

async function lookUp(rows) {
  const info = {};
  for (let i = 0; i < rows.length; i += 50) {
    const titles = rows.slice(i, i + 50).map(r => `File:${r[2]}`);
    const q = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', redirects: '1', prop: 'imageinfo',
      iiprop: 'url|size|extmetadata', iiextmetadatafilter: 'LicenseShortName|License', titles: titles.join('|') });
    const j = await (await fetch(`${API}?${q}`, { headers: UA })).json();
    const norm = Object.fromEntries((j.query.normalized || []).map(r => [r.from, r.to]));
    const red = Object.fromEntries((j.query.redirects || []).map(r => [r.from, r.to]));
    for (const t of titles) {
      const k = red[norm[t] || t] || norm[t] || t;
      const p = j.query.pages.find(x => x.title === k);
      const ii = p?.imageinfo?.[0];
      info[t] = ii ? { file: k.replace(/^File:/, ''), url: ii.descriptionurl, src: ii.url,
        lic: ii.extmetadata?.LicenseShortName?.value || '', code: ii.extmetadata?.License?.value || '' } : null;
    }
  }
  return info;
}

const wait = ms => new Promise(r => setTimeout(r, ms));

// One file at a time, a second apart; a 429 (too many requests) waits and tries again.
async function download(url) {
  for (let tries = 0; ; tries++) {
    await wait(1000);
    const res = await fetch(url, { headers: UA });
    if (res.status !== 429 || tries >= 6) return res;
    await wait(1000 * Math.max(Number(res.headers.get('retry-after')) || 0, 10 * (tries + 1)));
  }
}

async function main() {
  const raw = process.argv[2];
  if (!raw) throw new Error('usage: node scripts/import-world-flags.mjs <folder for raw downloads>');
  fs.mkdirSync(raw, { recursive: true });
  const info = await lookUp(FLAG_SOURCES);
  const kept = [], skipped = [];
  for (const row of FLAG_SOURCES) {
    const [c, , title] = row;
    if (FLAG_SKIP[c]) { skipped.push(`${c}: left out, ${FLAG_SKIP[c]}`); continue; }
    const f = info[`File:${title}`];
    if (!f) { skipped.push(`${c}: no file "${title}"`); continue; }
    if (!PD.test(f.lic) && !PD.test(f.code)) { skipped.push(`${c}: ${f.file} is "${f.lic || f.code}", not public domain`); continue; }
    const dest = path.join(raw, `${c}.svg`);
    if (!fs.existsSync(dest)) {
      const res = await download(f.src);
      if (!res.ok) { skipped.push(`${c}: download ${res.status}`); continue; }
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    }
    const svg = fs.readFileSync(dest, 'utf8');
    if (!/<svg[\s>]/.test(svg) || UNSAFE.test(svg)) { skipped.push(`${c}: unsafe or not an SVG`); continue; }
    kept.push({ row, f });
  }
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  for (const { row } of kept) fs.copyFileSync(path.join(raw, `${row[0]}.svg`), path.join(OUT, `${row[0]}.svg`));
  execFileSync('npx', ['-y', 'svgo@3', '-q', '-r', '-f', OUT, '--multipass'], { stdio: 'inherit' });
  let bytes = 0;
  for (const { row } of kept) {
    const p = path.join(OUT, `${row[0]}.svg`);
    const svg = fs.readFileSync(p, 'utf8');
    if (UNSAFE.test(svg)) throw new Error(`${row[0]}: unsafe after svgo`);
    bytes += fs.statSync(p).size;
  }
  fs.mkdirSync(path.join(ROOT, 'data/world-flags'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'data/world-flags/sources.json'),
    // a file name's en dash ("2023–present") is written as a hyphen: no dashes in rendered text
    JSON.stringify(kept.map(({ row, f }) => ({ c: row[0], file: f.file.replace(/[\u2013\u2014]/g, '-'), url: f.url, lic: f.lic }))));
  fs.writeFileSync(path.join(ROOT, 'js/data/worldFlags.js'),
    `// GENERATED by scripts/import-world-flags.mjs. [ISO 3166 alpha-2, UN M49 region, English name] for every\n// flag in icons/world-flags/ (public domain drawings from Wikimedia Commons).\nexport const WORLD_FLAGS = ${JSON.stringify(kept.map(({ row }) => [row[0], row[1], row[3]]))};\n`);
  console.log(`kept ${kept.length} of ${FLAG_SOURCES.length}, ${(bytes / 1024).toFixed(0)} KB after svgo`);
  for (const s of skipped) console.log(`  skipped ${s}`);
}

main().catch(e => { console.error(e); process.exit(1); });
