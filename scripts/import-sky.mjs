// Run by hand (NOT part of build:seo): node scripts/import-sky.mjs <heasarc_bsc5p.tdat or .gz> <IAU-CSN.txt>
// Reads our own stick figures (data/sky/src/figures.json, pairs of HR numbers) and writes
// data/sky/src/stars.json with ONLY the stars the game draws: every figure star plus the stars
// brighter than SKY.BG_MAG that fall inside a figure's frame. From the Bright Star Catalogue it
// keeps only HR number, RA, Dec (J2000, degrees), V magnitude and the Bayer/Flamsteed designation;
// from the IAU Catalog of Star Names only the name of each figure star that has one. Nothing else
// (no notes, no remarks) is copied. It prints every figure with its stars, for checking by eye.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { SKY } from '../js/data/sky.js';
import { layoutFigure } from './lib/projectSky.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [bscPath, csnPath] = process.argv.slice(2);
if (!bscPath || !csnPath) throw new Error('usage: node scripts/import-sky.mjs <bsc5p.tdat[.gz]> <IAU-CSN.txt>');

const raw = fs.readFileSync(bscPath);
const txt = (bscPath.endsWith('.gz') ? zlib.gunzipSync(raw) : raw).toString('utf8');
const fields = [...txt.matchAll(/^field\[(\w+)\]/gm)].map(m => m[1]);
const at = name => fields.indexOf(name);
const iHr = at('hr'), iRa = at('ra'), iDec = at('dec'), iV = at('vmag'), iDes = at('alt_name');
const all = [];
for (const line of txt.split('<DATA>')[1].split('\n')) {
  if (!line.includes('|')) continue;
  const p = line.split('|');
  const hr = Number(p[iHr]), ra = Number(p[iRa]), dec = Number(p[iDec]), v = Number(p[iV]);
  if (!hr || p[iRa] === '' || p[iV] === '' || !Number.isFinite(ra + dec + v)) continue;
  all.push({ hr, ra: Math.round(ra * 1e4) / 1e4, dec: Math.round(dec * 1e4) / 1e4, v, des: p[iDes].trim().replace(/\s+/g, ' ') });
}
const byHr = new Map(all.map(s => [s.hr, s]));

// WGSN names, by HR number (the Designation column), ASCII column kept for plain text.
const names = new Map();
for (const line of fs.readFileSync(csnPath, 'utf8').split('\n')) {
  if (line.startsWith('#') || line.startsWith('$')) continue;
  const m = line.match(/^(\S(?:.*?\S)?)\s{2,}(\S(?:.*?\S)?)\s{2,}HR (\d+)\s/);
  if (m) names.set(Number(m[3]), m[2]);
}

const figs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/sky/src/figures.json'), 'utf8'));
const keep = new Map();
for (const f of figs) {
  const hrs = [...new Set(f.lines.flat())];
  const st = hrs.map(hr => { const s = byHr.get(hr); if (!s) throw new Error(`${f.id}: HR ${hr} not in the catalogue`); return s; });
  const lay = layoutFigure(st, all, SKY);
  for (const s of st) keep.set(s.hr, s);
  for (const b of lay.bg) keep.set(b[3], byHr.get(b[3]));
  console.log(`${f.id} (${f.kind}): ${f.lines.map(([a, b]) => `${byHr.get(a).des} - ${byHr.get(b).des}`).join(', ')}`);
  console.log(`   named: ${hrs.filter(h => names.has(h)).map(h => `${names.get(h)} (${byHr.get(h).des}, ${byHr.get(h).v})`).join(', ')}; background ${lay.bg.length}`);
}
const figStars = new Set(figs.flatMap(f => f.lines.flat()));
const stars = [...keep.values()].sort((a, b) => a.hr - b.hr).map(s => [s.hr, s.ra, s.dec, s.v, s.des]);
const nm = Object.fromEntries([...figStars].filter(h => names.has(h)).sort((a, b) => a - b).map(h => [h, names.get(h)]));
fs.writeFileSync(path.join(ROOT, 'data/sky/src/stars.json'), JSON.stringify({ stars, names: nm }));
console.log(`wrote data/sky/src/stars.json: ${stars.length} stars, ${Object.keys(nm).length} names`);
