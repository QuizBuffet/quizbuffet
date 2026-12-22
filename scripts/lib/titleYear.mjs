// Year in test page titles (owner plan section 9): "CompTIA Security+ Practice Test 2026 (SY0-701)".
// Shown only while the content is current: the cert's bank (data/certifications/<slug>/) was last
// committed within 365 days of the build date, and no versionNext of kind `retire` has passed.
// The year is the build date's UTC year (BUILD_DATE / QB_BUILD_DATE), so January 1 changes it.
// A cert with `titleYear: 'session'` (the DR Congo school tests) shows the school-year session year
// instead: the build year plus one from September 1 (2026-12-22 gives 2027), so it rolls on September 1.
// A page whose <title> carries the year is marked <html data-title-year="YYYY">; scripts/dated-due.mjs
// and scripts/audit.mjs read that mark to catch a page left on last year's title.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const CURRENT_DAYS = 365;
const DAY_MS = 86400000;

// The cert's bank date, the same rule as build-seo's lastCommitDate (uncommitted: today).
export function bankDate(ROOT, slug) {
  const rel = `data/certifications/${slug}`;
  const today = new Date().toISOString().slice(0, 10);
  try {
    if (execSync(`git status --porcelain -- "${rel}"`, { cwd: ROOT }).toString().trim()) return today;
    return execSync(`git log -1 --format=%cs -- "${rel}"`, { cwd: ROOT }).toString().trim() || today;
  } catch { return today; }
}

// The year a title would show on `date`, current or not.
export function yearOf(rawCert, date) {
  const y = Number(date.slice(0, 4));
  return String(rawCert && rawCert.titleYear === 'session' && Number(date.slice(5, 7)) >= 9 ? y + 1 : y);
}

// '2026' when the titles of this cert should carry the year on `date`, else ''.
// rawCert is the unresolved metadata (versionNext resolves to null once its date passes).
export function titleYear(rawCert, bank, date) {
  if (!bank || !date) return '';
  const age = (Date.parse(`${date}T00:00:00Z`) - Date.parse(`${bank}T00:00:00Z`)) / DAY_MS;
  if (!(age <= CURRENT_DAYS)) return '';
  const vn = rawCert && rawCert.versionNext;
  if (vn && vn.on && vn.now && vn.now.kind === 'retire' && date >= vn.on) return '';
  return yearOf(rawCert, date);
}

// A hand-written seoTitle opts in with "{year}": filled when current, dropped (with its space) when not.
// {yearPrev} is the year before (a school year "{yearPrev}-{year}"). A cert whose wording cannot drop the
// year cleanly sets seoTitleYear (used when current and 60 characters or less) beside a plain seoTitle.
export function fillSeoTitle(s, year) {
  return year
    ? s.replace(/\{yearPrev\}/g, String(Number(year) - 1)).replace(/\{year\}/g, year)
    : s.replace(/\s*\{yearPrev\}-?/g, '').replace(/\s*\{year\}/g, '');
}
export function pickSeoTitle(cert, year) {
  const withYear = year && cert.seoTitleYear ? fillSeoTitle(cert.seoTitleYear, year) : '';
  return withYear && withYear.length <= 60 ? withYear : fillSeoTitle(cert.seoTitle, year);
}

export const yearMark = year => (year ? ` data-title-year="${year}"` : '');
export const markOf = html => (String(html).match(/<html\b[^>]*\bdata-title-year="(\d{4})"/) || [])[1] || '';
export const titleOf = html => (String(html).match(/<title>([^<]*)<\/title>/) || [])[1] || '';

// slug -> year the build on `date` would give (''), for every live cert.
export async function loadTitleYears(ROOT, date) {
  const dir = path.join(ROOT, 'js', 'data', 'certifications');
  const { order } = await import(pathToFileURL(path.join(dir, '_manifest.js')).href);
  const out = new Map();
  for (const slug of order) {
    const { cert } = await import(pathToFileURL(path.join(dir, `${slug}.js`)).href);
    out.set(slug, { cert, year: titleYear(cert, bankDate(ROOT, slug), date) });
  }
  return out;
}

// Every generated cert and domain page of a live cert (not the noindex shells under them).
export function certPages(ROOT, slug) {
  const pages = [`${slug}/index.html`];
  const base = path.join(ROOT, slug);
  if (!fs.existsSync(base)) return pages;
  for (const e of fs.readdirSync(base, { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(path.join(base, e.name, 'index.html'))) pages.push(`${slug}/${e.name}/index.html`);
  }
  return pages.filter(rel => fs.existsSync(path.join(ROOT, rel)));
}

// Pages whose title year no longer matches what a build on `date` would write: a marked page from
// another year (January 1, or September 1 for a session-year cert), or a marked page whose cert stopped being current. A page with no mark
// that would now get one changes only with a bank commit, which already triggers a deploy build.
export function staleTitleYears(ROOT, years, date) {
  const stale = [];
  for (const [slug, { cert, year }] of years) for (const rel of certPages(ROOT, slug)) {
    const want = yearOf(cert, date);
    const mark = markOf(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
    if (!mark) continue;
    if (mark !== want) stale.push({ rel, why: `title year ${mark}, expected ${want}` });
    else if (!year) stale.push({ rel, why: `title year ${mark}, but the bank is no longer current` });
  }
  return stale;
}
