#!/usr/bin/env node
// Audit <link rel="canonical"> tags across every generated cert landing page
// (<slug>/index.html) and domain quiz page (<slug>/<domain-slug>/index.html)
// produced by scripts/build-seo.mjs.
//
// Checks, per CLAUDE.md SEO requirements:
//   1. Exactly one canonical tag per page.
//   2. The canonical is self-referential: it resolves to
//      https://quizbuffet.com/<path-of-this-file>/, not a different page,
//      not the homepage, and not missing/adding a trailing slash.
//   3. No two different pages declare the same canonical URL (a collision
//      tells Google to consolidate/deindex one of them).
//   4. Protocol/host/trailing-slash form matches robots.txt / sitemap.xml
//      (https://quizbuffet.com/..., no http, no www).
//
// Pages are discovered by walking the filesystem directly (not by reading
// cert metadata), so the audit catches orphaned or stale generated files
// too, not just the pages the data layer currently expects.
//
// SPA route shells (<slug>/<domain>/quiz/, <slug>/mix/, progress/: build-seo's
// buildSpaShellHtml, marked <html data-shell="1">) are the one deliberate exception to
// rule 2. They are checked by their own rule instead, not skipped: a shell must be
// noindex, carry exactly one canonical, and that canonical must be its parent page
// (quiz -> the domain page, mix -> the cert page; progress -> itself; party, the Make it social
// join page -> the home page; class, the teacher link student page -> /teachers/), which must exist
// and must not be a shell. A page without the marker never gets this treatment, and a
// shell that loses its noindex is reported, so the rule for real pages is not weakened.
//
// Usage: node scripts/check-canonicals.mjs
// Exit code 0 if clean, 1 if any finding was reported.

import { readFileSync, readdirSync, statSync } from 'fs';
import { join, dirname, relative, sep } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://quizbuffet.com';

// Top-level directories that exist alongside cert directories but are not
// cert pages: build infrastructure, plus hand-built single pages that are
// documented exceptions in CLAUDE.md (privacy policy, CPA hub).
const EXCLUDED_TOP_LEVEL = new Set([
  'assets', 'css', 'data', 'docs', 'icons', 'js', 'scripts',
  'node_modules', '.git', '.github', '.claude',
  'privacy', 'cpa',
]);

function listDirs(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter(e => e.isDirectory())
    .map(e => e.name);
}

function hasIndexHtml(dir) {
  try {
    return statSync(join(dir, 'index.html')).isFile();
  } catch {
    return false;
  }
}

// --- 1. Discover every candidate page -------------------------------------

const pages = []; // { relPath: 'slug/index.html' or 'slug/domain/index.html', type }

for (const top of listDirs(ROOT)) {
  if (EXCLUDED_TOP_LEVEL.has(top) || top.startsWith('.')) continue;
  const topDir = join(ROOT, top);
  if (!hasIndexHtml(topDir)) continue; // not a cert-shaped directory

  pages.push({ relPath: join(top, 'index.html'), type: 'cert' });

  for (const sub of listDirs(topDir)) {
    const subDir = join(topDir, sub);
    if (!hasIndexHtml(subDir)) continue;
    pages.push({ relPath: join(top, sub, 'index.html'), type: 'domain' });
    // One level deeper only the quiz route shell exists.
    if (hasIndexHtml(join(subDir, 'quiz'))) pages.push({ relPath: join(top, sub, 'quiz', 'index.html'), type: 'domain' });
  }
}

// Embed widget pages (embed/<slug>/, scripts/build-embed.mjs): /embed/ itself has no page, so they
// are listed here. Marked data-shell="1" and checked by the shell rule: noindex, canonical to the
// cert page /<slug>/.
if (listDirs(ROOT).includes('embed')) {
  for (const slug of listDirs(join(ROOT, 'embed'))) {
    if (hasIndexHtml(join(ROOT, 'embed', slug))) pages.push({ relPath: join('embed', slug, 'index.html'), type: 'domain' });
  }
}

const SHELL_RE = /<html\b[^>]*\bdata-shell="1"/i;
const NOINDEX_RE = /<meta\b[^>]*\bname=["']robots["'][^>]*\bcontent=["'][^"']*noindex/i;

// Where a shell's canonical must point: the page one level up, except progress (itself) and
// the top-level shells listed here with their parent (typing: the redirect left at the old
// /typing/ address, canonical to /skills/typing/).
const TOP_SHELL_PARENT = { party: `${SITE}/`, class: `${SITE}/teachers/`, typing: `${SITE}/skills/typing/` };
function shellParentUrl(relPath) {
  const segments = relPath.split(sep);
  if (segments.length === 2 && TOP_SHELL_PARENT[segments[0]]) return TOP_SHELL_PARENT[segments[0]];
  if (segments.length === 3 && segments[0] === 'embed') return `${SITE}/${segments[1]}/`;
  segments.pop();
  if (segments.length > 1) segments.pop();
  return `${SITE}/${segments.join('/')}/`;
}

pages.sort((a, b) => a.relPath.localeCompare(b.relPath));

// --- 2. Extract canonical tag(s) from each page ----------------------------

const CANONICAL_TAG_RE = /<link\b[^>]*\brel=["']canonical["'][^>]*>/gi;
const HREF_RE = /\bhref=["']([^"']*)["']/i;

function expectedUrl(relPath) {
  // relPath is like "slug/index.html" or "slug/domain/index.html".
  const segments = relPath.split(sep);
  segments.pop(); // drop "index.html"
  return `${SITE}/${segments.join('/')}/`;
}

const findings = [];
const canonicalOwners = new Map(); // canonical URL -> [relPath, ...]

function addFinding(severity, relPath, message, value) {
  findings.push({ severity, file: relPath, message, value });
}

for (const page of pages) {
  const absPath = join(ROOT, page.relPath);
  const html = readFileSync(absPath, 'utf8');
  const tags = html.match(CANONICAL_TAG_RE) || [];
  const isShell = SHELL_RE.test(html);
  if (isShell) page.type = 'shell';
  const expected = isShell ? shellParentUrl(page.relPath) : expectedUrl(page.relPath);
  if (isShell) {
    if (!NOINDEX_RE.test(html)) {
      addFinding('critical', page.relPath, 'SPA route shell is not noindex (a shell with a canonical to another page must stay out of the index)', null);
    }
    const parentRel = join(...expected.slice(SITE.length + 1).split('/').filter(Boolean), 'index.html');
    if (expected !== expectedUrl(page.relPath)) {
      let parentHtml = null;
      try { parentHtml = readFileSync(join(ROOT, parentRel), 'utf8'); } catch {}
      if (parentHtml === null) addFinding('critical', page.relPath, `SPA route shell has no parent page at ${parentRel}`, null);
      else if (SHELL_RE.test(parentHtml)) addFinding('critical', page.relPath, `SPA route shell's parent ${parentRel} is itself a shell`, null);
    }
  } else if (page.relPath.split(sep).length > 3) {
    addFinding('high', page.relPath, 'Page at quiz-route depth is not a SPA route shell (missing data-shell="1")', null);
  }

  if (tags.length === 0) {
    addFinding('critical', page.relPath, 'No <link rel="canonical"> tag found (expected exactly one)', null);
    continue;
  }
  if (tags.length > 1) {
    const hrefs = tags.map(t => (t.match(HREF_RE) || [])[1] || '(no href)');
    addFinding('high', page.relPath, `Found ${tags.length} canonical tags, expected exactly one: ${hrefs.join(' | ')}`, hrefs);
  }

  // Evaluate every tag found (in case of duplicates with different hrefs,
  // every value needs checking, not just the first).
  const seenOnPage = new Set();
  for (const tag of tags) {
    const m = tag.match(HREF_RE);
    const href = m ? m[1] : '';
    if (seenOnPage.has(href)) continue;
    seenOnPage.add(href);

    if (!href) {
      addFinding('critical', page.relPath, 'Canonical tag has no href attribute', tag);
      continue;
    }

    // Protocol / host form checks, independent of exact-match, so the
    // report names *why* it's wrong (helps triage at scale).
    if (href.startsWith('http://')) {
      addFinding('high', page.relPath, `Canonical uses http:// instead of https://: ${href}`, href);
    } else if (/^https?:\/\/www\./i.test(href)) {
      addFinding('high', page.relPath, `Canonical uses www subdomain (sitemap/robots.txt use non-www): ${href}`, href);
    } else if (!href.startsWith(SITE + '/')) {
      addFinding('high', page.relPath, `Canonical points to an unexpected host/origin: ${href}`, href);
    }

    if (href.startsWith(SITE) && !href.endsWith('/') && !href.includes('?') && !href.includes('#')) {
      addFinding('medium', page.relPath, `Canonical is missing a trailing slash: ${href}`, href);
    }

    // Self-referential exact-match check.
    if (href !== expected) {
      addFinding('high', page.relPath, isShell
        ? `SPA route shell canonical must be its parent page, expected "${expected}" but found "${href}"`
        : `Canonical is not self-referential, expected "${expected}" but found "${href}"`, href);
    }

    // A shell pointing at its parent is not a second owner of that URL.
    if (isShell && href !== expectedUrl(page.relPath)) continue;
    // Track for cross-page collision detection.
    if (!canonicalOwners.has(href)) canonicalOwners.set(href, []);
    canonicalOwners.get(href).push(page.relPath);
  }
}

// --- 3. Cross-page collisions -----------------------------------------------

for (const [url, owners] of canonicalOwners) {
  if (owners.length > 1) {
    addFinding('critical', owners.join(', '), `${owners.length} different pages declare the same canonical URL "${url}", tells Google to consolidate/deindex all but one`, url);
  }
}

// --- 4. Report ---------------------------------------------------------------

const severityRank = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };
findings.sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);

console.log(`Checked ${pages.length} generated pages (${pages.filter(p => p.type === 'cert').length} cert landing + ${pages.filter(p => p.type === 'domain').length} domain quiz pages + ${pages.filter(p => p.type === 'shell').length} noindex SPA route shells).`);
console.log(`Distinct canonical URLs declared: ${canonicalOwners.size}`);

if (findings.length === 0) {
  console.log(`\nAll ${pages.length} pages: exactly one canonical tag, self-referential (shells: noindex, canonical to their parent page), unique, and consistent with https://quizbuffet.com/ (matches robots.txt / sitemap.xml). No issues found.`);
  process.exit(0);
}

console.log(`\n${findings.length} finding(s):\n`);
for (const f of findings) {
  console.log(`[${f.severity.toUpperCase()}] ${f.file}`);
  console.log(`  ${f.message}`);
}

const bySeverity = findings.reduce((acc, f) => {
  acc[f.severity] = (acc[f.severity] || 0) + 1;
  return acc;
}, {});
console.log(`\nSummary: ${Object.entries(bySeverity).map(([k, v]) => `${v} ${k}`).join(', ')}`);

process.exit(1);
