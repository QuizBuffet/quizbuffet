#!/usr/bin/env node
// Validate data/salaries.json: every cert (live + coming-soon) has an entry,
// flag entries with missing salary numbers, and warn on stale lastUpdated dates.

import { readFileSync, readdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STALE_MONTHS = 12;

const salaries = JSON.parse(readFileSync(join(ROOT, 'data/salaries.json'), 'utf8'));
const comingSoon = JSON.parse(readFileSync(join(ROOT, 'data/coming-soon.json'), 'utf8'));

// Live certs are the ones in _manifest.js (same source as build-seo). Other files in the folder are
// scaffolds not yet live, or generated/helper modules with no `cert` export: those only count as
// known slugs, so a salary entry written ahead of launch is not reported as orphaned.
const CERTS_DIR = join(ROOT, 'js/data/certifications');
const { order: liveSlugs } = await import(pathToFileURL(join(CERTS_DIR, '_manifest.js')).href);
const knownSlugs = new Set(liveSlugs);
// Certs that declare a country are national school exams: US salary and price figures do not apply.
const countrySlugs = new Set();
for (const file of readdirSync(CERTS_DIR).filter(f => f.endsWith('.js') && !f.startsWith('_'))) {
  const mod = await import(pathToFileURL(join(CERTS_DIR, file)).href);
  if (mod.cert?.slug) knownSlugs.add(mod.cert.slug);
  if (mod.cert?.slug && mod.cert.country) countrySlugs.add(mod.cert.slug);
}

comingSoon.forEach(c => { if (c.country) countrySlugs.add(c.slug); });
const csSlugs = comingSoon.map(c => c.slug);
const expectedSlugs = new Set([...liveSlugs, ...csSlugs].filter(s => !countrySlugs.has(s)));
const haveSlugs = new Set(Object.keys(salaries).filter(k => !k.startsWith('_')));

const missing = [...expectedSlugs].filter(s => !haveSlugs.has(s));
const orphaned = [...haveSlugs].filter(s => !expectedSlugs.has(s) && !knownSlugs.has(s));

// Live certs with no usable data/pricing.json entry (same test as getPricingEntry): the savings line is hidden for them.
const pricing = JSON.parse(readFileSync(join(ROOT, 'data/pricing.json'), 'utf8'));
const noPricing = liveSlugs.filter(s => !countrySlugs.has(s) && typeof pricing[s]?.practice_usd !== 'number');
const liveNoSalary = liveSlugs.filter(s => !countrySlugs.has(s) && !salaries[s]?.salary);

const now = new Date();
const staleMs = STALE_MONTHS * 30 * 24 * 60 * 60 * 1000;

const noSalary = [];
const noUpdate = [];
const stale = [];
const noCollar = [];

for (const [slug, entry] of Object.entries(salaries)) {
  if (slug.startsWith('_')) continue;
  if (!entry.collar) noCollar.push(slug);
  if (!entry.salary) noSalary.push(slug);
  if (!entry.lastUpdated) {
    noUpdate.push(slug);
  } else {
    const updated = new Date(entry.lastUpdated);
    if (now - updated > staleMs) stale.push({ slug, age: Math.floor((now - updated) / (30 * 24 * 60 * 60 * 1000)) });
  }
}

let fail = false;
const log = (label, items, isError = false) => {
  if (!items.length) return;
  fail = fail || isError;
  console.log(`\n${isError ? '✗' : '⚠'} ${label} (${items.length}):`);
  for (const item of items) {
    if (typeof item === 'string') console.log(`    ${item}`);
    else console.log(`    ${item.slug}  (${item.age} months old)`);
  }
};

console.log(`Salary check, ${liveSlugs.length} live + ${csSlugs.length} coming-soon = ${expectedSlugs.size} certs expected (${countrySlugs.size} national exams with a country exempt)\n`);
console.log(`  Coverage:       ${haveSlugs.size}/${expectedSlugs.size} certs in salaries.json`);
console.log(`  Has salary:     ${haveSlugs.size - noSalary.length}/${haveSlugs.size}`);
console.log(`  Has collar:     ${haveSlugs.size - noCollar.length}/${haveSlugs.size}`);
console.log(`  Recently updated (<${STALE_MONTHS}mo): ${haveSlugs.size - noUpdate.length - stale.length}/${haveSlugs.size}`);

log('Missing entries (cert exists but not in salaries.json)', missing, true);
log('Orphaned entries (in salaries.json but cert no longer exists)', orphaned, true);
log('Missing collar classification', noCollar, true);
log('Salary not yet curated', noSalary);
log('Never updated (lastUpdated is null)', noUpdate);
log('Live certs with no salary numbers (missing entry or salary not curated)', liveNoSalary);
log('Live certs with no pricing entry (data/pricing.json)', noPricing);
log(`Stale (>${STALE_MONTHS} months old, refresh from Payscale/Glassdoor/BLS)`, stale);

if (!noSalary.length && !noUpdate.length && !stale.length && !missing.length && !orphaned.length && !noCollar.length) {
  console.log('\n✓ All salary entries are complete and fresh.');
}

process.exit(fail ? 1 : 0);
