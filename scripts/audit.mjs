// Regression guard for the generated site. Run before build:seo so a broken template,
// a missing OG image, or a reintroduced TODAY-stamp doesn't ship silently.
// Hard failures (exit 1): things that are always a code bug, never a legitimate state.
// Warnings (reported, do not fail): non-blocking findings.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { buildDate, resolveDated, listDated, latestSwitch, allStrings } from './lib/resolveDated.mjs';
import { loadDatedScopes, bannedStrings, staleOutputs } from './lib/datedScopes.mjs';
import { loadTitleYears, certPages, markOf, titleOf, yearOf } from './lib/titleYear.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const TODAY = new Date().toISOString().slice(0, 10);
const DASH_RE = /[–—]|&mdash;|&ndash;|&#8212;|&#8211;/;

const failures = [];
const warnings = [];

function loadDomainQuestions(certSlug, domainSlug) {
  const p = path.join(ROOT, 'data', 'certifications', certSlug, `${domainSlug}.json`);
  try { return JSON.parse(fs.readFileSync(p, 'utf8')).questions || []; }
  catch { return null; } // null = file missing, distinct from an empty array
}

function gitDate(relPath) {
  try {
    const dirty = execSync(`git status --porcelain -- "${relPath}"`, { cwd: ROOT }).toString().trim();
    if (dirty) return TODAY; // uncommitted right now: today is honest
    const d = execSync(`git log -1 --format=%cs -- "${relPath}"`, { cwd: ROOT }).toString().trim();
    return d || TODAY; // no history yet: brand new, today is honest
  } catch { return TODAY; }
}

// SPA route shells (build-seo's buildSpaShellHtml): the quiz, mixed-quiz, progress and party routes
// get a real file so a shared link carries the parent page's card instead of a 404. Each must
// be noindex, canonical to its parent, use the parent's exact og:image, and stay unlisted.
const LISTINGS = ['sitemap.xml', 'feed.xml', 'llms.txt', 'llms-full.txt']
  .map(f => { try { return [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]; } catch { return [f, '']; } });
const metaOf = (html, re) => (html.match(re) || [])[1] || '';
const ogImageOf = html => metaOf(html, /property="og:image"\s+content="([^"]+)"/);
function auditShell(rel, canonical, parentHtml) {
  const file = path.join(ROOT, rel, 'index.html');
  if (!fs.existsSync(file)) { failures.push(`${rel}: no SPA route shell (a shared link to it would 404 with no card)`); return; }
  const html = fs.readFileSync(file, 'utf8');
  if (!/<html\b[^>]*\bdata-shell="1"/.test(html)) failures.push(`${rel}/index.html: not marked data-shell="1"`);
  if (!/name="robots" content="noindex,follow"/.test(html)) failures.push(`${rel}/index.html: shell is not noindex,follow`);
  if (metaOf(html, /rel="canonical" href="([^"]+)"/) !== canonical) failures.push(`${rel}/index.html: canonical is not ${canonical}`);
  const img = ogImageOf(html);
  if (!img || (parentHtml !== null && img !== ogImageOf(parentHtml))) failures.push(`${rel}/index.html: og:image differs from the parent page's card`);
  if (img !== metaOf(html, /name="twitter:image"\s+content="([^"]+)"/)) failures.push(`${rel}/index.html: twitter:image differs from og:image`);
  if (img && !fs.existsSync(path.join(ROOT, img.replace('https://quizbuffet.com/', '')))) failures.push(`${rel}/index.html: og:image file missing (${img})`);
  if (!/<div id="app"><\/div>/.test(html) || !/src="\/js\/app\.js"/.test(html)) failures.push(`${rel}/index.html: shell has no #app mount or app.js`);
  if (/id="seo-static"/.test(html)) failures.push(`${rel}/index.html: shell must not carry #seo-static`);
  if (DASH_RE.test(html)) failures.push(`${rel}/index.html: contains an em-dash or en-dash`);
  for (const [name, text] of LISTINGS) {
    if (text.includes(`quizbuffet.com/${rel}/`)) failures.push(`${name}: lists the noindex shell /${rel}/`);
  }
}
let shellsAudited = 0;

const CERTS_DIR = path.join(ROOT, 'js', 'data', 'certifications');
const { order } = await import(pathToFileURL(path.join(CERTS_DIR, '_manifest.js')).href);
const certifications = await Promise.all(
  order.map(async slug => (await import(pathToFileURL(path.join(CERTS_DIR, `${slug}.js`)).href)).cert)
);

for (const cert of certifications) {
  (cert.officialSources || []).forEach((s, i) => {
    if (!s || !s.label || !s.url) failures.push(`${cert.slug}: officialSources[${i}] needs label and url (the exam box shows label)`);
  });
  const certDir = path.join(ROOT, cert.slug);
  const certHtmlPath = path.join(certDir, 'index.html');
  if (!fs.existsSync(certHtmlPath)) { failures.push(`${cert.slug}: no generated index.html`); continue; }
  const certHtml = fs.readFileSync(certHtmlPath, 'utf8');

  // 1. Every declared domain must have its JSON file (a missing file breaks the build).
  // Question counts are deliberately NOT audited: the question banks are final and out of
  // scope for this visibility work (owner decision 2026-09-06, see TODO.md and CLAUDE.md).
  for (const dom of cert.domains) {
    const qs = loadDomainQuestions(cert.slug, dom.slug);
    if (qs === null) failures.push(`${cert.slug}/${dom.slug}: domain JSON file missing`);
  }

  // 3. Cert page title must contain the cert's own name/seoName or code, not a stale/generic one.
  const titleMatch = certHtml.match(/<title>([^<]*)<\/title>/);
  const title = titleMatch ? titleMatch[1] : '';
  const nameForTitle = cert.seoName || cert.name;
  const titleHasIdentity = title.includes(nameForTitle) || title.includes(cert.code) ||
    nameForTitle.split(' ').some(w => w.length > 3 && title.includes(w));
  if (!title) failures.push(`${cert.slug}: generated page has no <title>`);
  else if (!titleHasIdentity) failures.push(`${cert.slug}: <title> "${title}" doesn't reference "${nameForTitle}" or "${cert.code}"`);

  // 4. Missing OG PNG.
  const certPng = path.join(ROOT, 'icons', 'og', `${cert.slug}.png`);
  if (!fs.existsSync(certPng)) failures.push(`${cert.slug}: missing icons/og/${cert.slug}.png`);

  // 5. Em-dash in generated HTML (cert page).
  if (DASH_RE.test(certHtml)) failures.push(`${cert.slug}/index.html: contains an em-dash or en-dash`);

  auditShell(`${cert.slug}/mix`, `https://quizbuffet.com/${cert.slug}/`, certHtml); shellsAudited++;

  // 6. dateModified === TODAY when the underlying source is actually older (stale-freshness regression).
  // Same source as build-seo's cert dateModified: the later of the question data and the metadata.
  const certJsPath = `js/data/certifications/${cert.slug}.js`;
  const certDataPath = `data/certifications/${cert.slug}`;
  // A dated change that switched today (scripts/lib/resolveDated.mjs) honestly changed the page today.
  const realCertDate = [gitDate(certJsPath), gitDate(certDataPath), latestSwitch(cert, TODAY)].sort().pop();
  const dateModMatches = [...certHtml.matchAll(/"dateModified":\s*"(\d{4}-\d{2}-\d{2})"/g)].map(m => m[1]);
  if (dateModMatches.some(d => d === TODAY) && realCertDate !== TODAY) {
    failures.push(`${cert.slug}/index.html: dateModified is TODAY (${TODAY}) but ${certJsPath} and ${certDataPath} last changed ${realCertDate}`);
  }

  for (const dom of cert.domains) {
    const domDir = path.join(certDir, dom.slug);
    const domHtmlPath = path.join(domDir, 'index.html');
    if (!fs.existsSync(domHtmlPath)) { failures.push(`${cert.slug}/${dom.slug}: no generated index.html`); continue; }
    const domHtml = fs.readFileSync(domHtmlPath, 'utf8');

    const domPng = path.join(ROOT, 'icons', 'og', `${cert.slug}-${dom.slug}.png`);
    if (!fs.existsSync(domPng)) failures.push(`${cert.slug}/${dom.slug}: missing icons/og/${cert.slug}-${dom.slug}.png`);

    if (DASH_RE.test(domHtml)) failures.push(`${cert.slug}/${dom.slug}/index.html: contains an em-dash or en-dash`);

    auditShell(`${cert.slug}/${dom.slug}/quiz`, `https://quizbuffet.com/${cert.slug}/${dom.slug}/`, domHtml); shellsAudited++;

    const domJsonPath = `data/certifications/${cert.slug}/${dom.slug}.json`;
    const realDomDate = gitDate(domJsonPath);
    const domDateMods = [...domHtml.matchAll(/"dateModified":\s*"(\d{4}-\d{2}-\d{2})"/g)].map(m => m[1]);
    if (domDateMods.some(d => d === TODAY) && realDomDate !== TODAY) {
      failures.push(`${cert.slug}/${dom.slug}/index.html: dateModified is TODAY (${TODAY}) but ${domJsonPath} last changed ${realDomDate}`);
    }
  }
}

auditShell('progress', 'https://quizbuffet.com/progress/', null); shellsAudited++;
auditShell('party', 'https://quizbuffet.com/', fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')); shellsAudited++;
// Teacher links: /class/ (student page) is a shell whose parent is the indexable /teachers/ page.
auditShell('class', 'https://quizbuffet.com/teachers/', fs.existsSync(path.join(ROOT, 'teachers', 'index.html')) ? fs.readFileSync(path.join(ROOT, 'teachers', 'index.html'), 'utf8') : ''); shellsAudited++;

// Embed widget (scripts/build-embed.mjs): every live cert with questions has /embed/<slug>/ and its
// pool; each page is noindex,follow, canonical to the cert page, loads js/embed (never the SPA)
// and is listed nowhere. No og card: nobody shares an embed URL.
let embedsAudited = 0;
for (const cert of certifications) {
  const pool = path.join(ROOT, 'data', 'embed', `${cert.slug}.json`);
  const file = path.join(ROOT, 'embed', cert.slug, 'index.html');
  const hasQs = cert.domains.some(d => (loadDomainQuestions(cert.slug, d.slug) || []).length);
  if (!hasQs) continue;
  if (!fs.existsSync(file) || !fs.existsSync(pool)) { failures.push(`embed/${cert.slug}: page or data/embed pool missing`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  if (!/name="robots" content="noindex,follow"/.test(html)) failures.push(`embed/${cert.slug}/index.html: not noindex,follow`);
  if (metaOf(html, /rel="canonical" href="([^"]+)"/) !== `https://quizbuffet.com/${cert.slug}/`) failures.push(`embed/${cert.slug}/index.html: canonical is not the cert page`);
  if (!/src="\/js\/embed\/initEmbed\.js"/.test(html) || /js\/app\.js/.test(html)) failures.push(`embed/${cert.slug}/index.html: must load js/embed/initEmbed.js and not the SPA`);
  if (DASH_RE.test(html)) failures.push(`embed/${cert.slug}/index.html: contains an em-dash or en-dash`);
  for (const [name, text] of LISTINGS) if (text.includes(`quizbuffet.com/embed/`)) failures.push(`${name}: lists an embed page`);
  embedsAudited++;
}

// Roadmaps (data/roadmaps.json, scripts/build-roadmaps.mjs): every live cert sits in at least one
// path, and the hub, every path page and every career road page (data/careers.json) were generated.
{
  const roadmaps = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'roadmaps.json'), 'utf8'));
  const inPath = new Set(roadmaps.flatMap(p => p.nodes.map(n => n.cert)));
  for (const cert of certifications) if (!inPath.has(cert.slug)) failures.push(`${cert.slug}: live cert is in no roadmap path (add it to data/roadmaps.json)`);
  const careers = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'careers.json'), 'utf8'));
  for (const rel of ['roadmap', ...roadmaps.map(p => `roadmap/${p.slug}`), 'roadmap/careers', ...careers.roads.map(r => `roadmap/careers/${r.slug}`)]) {
    const f = path.join(ROOT, rel, 'index.html');
    if (!fs.existsSync(f)) failures.push(`${rel}/index.html: not generated`);
    else if (DASH_RE.test(fs.readFileSync(f, 'utf8'))) failures.push(`${rel}/index.html: contains an em-dash or en-dash`);
  }
}

// Acronym pages (scripts/build-acronym-pages.mjs): every live cert with enough acronyms has its page,
// indexable, self-canonical, in the sitemap, no dash, with a DefinedTermSet of every acronym; its cert
// page links it; a cert with too few has no page.
{
  const { acronymPageUrl } = await import(pathToFileURL(path.join(ROOT, 'js', 'utils', 'acronymPageUrl.js')).href);
  const sitemap = LISTINGS.find(([n]) => n === 'sitemap.xml')[1];
  for (const cert of certifications) {
    const src = path.join(ROOT, 'js', 'data', 'acronyms', `${cert.slug}.js`);
    const list = fs.existsSync(src) ? ((await import(pathToFileURL(src).href)).acronyms || []) : [];
    const rel = `${cert.slug}/acronyms`;
    const f = path.join(ROOT, rel, 'index.html');
    const href = acronymPageUrl(cert.slug, list);
    if (!href) { if (fs.existsSync(f)) failures.push(`${rel}/index.html: generated for a cert under the acronym minimum`); continue; }
    if (!fs.existsSync(f)) { failures.push(`${rel}/index.html: not generated`); continue; }
    const html = fs.readFileSync(f, 'utf8');
    const url = `https://quizbuffet.com${href}`;
    if (DASH_RE.test(html)) failures.push(`${rel}/index.html: contains an em-dash or en-dash`);
    if (/name="robots" content="[^"]*noindex/.test(html)) failures.push(`${rel}/index.html: is noindex`);
    if (metaOf(html, /rel="canonical" href="([^"]+)"/) !== url) failures.push(`${rel}/index.html: canonical is not self`);
    if (!sitemap.includes(`<loc>${url}</loc>`)) failures.push(`${rel}/index.html: missing from sitemap.xml`);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]);
    const set = (ld['@graph'] || []).find(n => n['@type'] === 'DefinedTermSet');
    const n = list.filter(x => x && x.a && x.d).length;
    if (!set || set.hasDefinedTerm.length !== n) failures.push(`${rel}/index.html: DefinedTermSet does not list all ${n} acronyms`);
    if ((html.match(/<dt translate="no">/g) || []).length !== n) failures.push(`${rel}/index.html: the visible list does not show all ${n} acronyms`);
    const certHtml = fs.readFileSync(path.join(ROOT, cert.slug, 'index.html'), 'utf8');
    if (!certHtml.includes(`href="${href}"`)) failures.push(`${cert.slug}/index.html: no link to its acronym page`);
  }
}

// Versus pages (data/versus.json, scripts/build-versus.mjs): hub and every pair generated, indexable,
// self-canonical, in the sitemap, no dash; a pair page's FAQPage JSON-LD matches its visible FAQ; every
// cert in a pair links its comparisons from its own page.
{
  const versus = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'versus.json'), 'utf8'));
  const sitemap = LISTINGS.find(([n]) => n === 'sitemap.xml')[1];
  for (const rel of ['vs', ...versus.pairs.map(p => `vs/${p.slug}`)]) {
    const f = path.join(ROOT, rel, 'index.html');
    if (!fs.existsSync(f)) { failures.push(`${rel}/index.html: not generated`); continue; }
    const html = fs.readFileSync(f, 'utf8');
    const url = `https://quizbuffet.com/${rel}/`;
    if (DASH_RE.test(html)) failures.push(`${rel}/index.html: contains an em-dash or en-dash`);
    if (/name="robots" content="[^"]*noindex/.test(html)) failures.push(`${rel}/index.html: is noindex`);
    if (metaOf(html, /rel="canonical" href="([^"]+)"/) !== url) failures.push(`${rel}/index.html: canonical is not self`);
    if (!sitemap.includes(`<loc>${url}</loc>`)) failures.push(`${rel}/index.html: missing from sitemap.xml`);
    if (rel === 'vs') continue;
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]);
    const faq = (ld['@graph'] || []).find(n => n['@type'] === 'FAQPage');
    const visible = [...html.matchAll(/<div class="cert-faq-item">\s*<h3>([^<]*)<\/h3>/g)].map(m => m[1].replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
    if (!faq || JSON.stringify(faq.mainEntity.map(q => q.name)) !== JSON.stringify(visible)) failures.push(`${rel}/index.html: FAQPage JSON-LD does not match the visible FAQ`);
  }
  for (const test of Object.values(versus.tests)) for (const slug of test.certs) {
    const f = path.join(ROOT, slug, 'index.html');
    if (!fs.existsSync(f) || !fs.readFileSync(f, 'utf8').includes('class="cert-vs"')) failures.push(`${slug}/index.html: no "Compare with" line for its versus pages`);
  }
}

// Dated changes (scripts/lib/resolveDated.mjs): every { now, on, then } value is well formed; once its
// date is reached nothing else in the same cert (or in data/versus.json) still says the old value (the
// `now` text and its `old` tokens), so every mention goes through the resolver; and once the date has
// passed the generated pages no longer show it (else the site needs a rebuild). Upcoming ones are listed.
{
  const AUDIT_DATE = buildDate();
  const scopes = await loadDatedScopes(ROOT);
  const upcoming = [];
  for (const sc of scopes) for (const d of listDated(sc.raw)) {
    const where = `${sc.name} ${d.path}`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.on) || isNaN(Date.parse(d.on))) { failures.push(`${where}: dated change "on" is not a real YYYY-MM-DD date`); continue; }
    if (JSON.stringify(d.now) === JSON.stringify(d.then)) failures.push(`${where}: dated change has the same now and then`);
    if (!Array.isArray(d.old) || d.old.some(o => typeof o !== 'string' || !o)) failures.push(`${where}: dated change "old" must be a list of strings`);
    const banned = bannedStrings(d);
    for (const [at, v] of allStrings(resolveDated(sc.raw, d.on))) {
      const hit = banned.find(b => v.includes(b));
      if (hit) failures.push(`${sc.name} ${at}: still says "${hit.slice(0, 60)}" from ${d.on} on; write it as a dated value too (${where})`);
    }
    if (d.on > AUDIT_DATE) upcoming.push(`${d.on}  ${where}`);
  }
  for (const st of staleOutputs(ROOT, scopes, AUDIT_DATE)) failures.push(`${st.rel}: still shows "${st.hit.slice(0, 60)}", but ${st.where} switched on ${st.on}: run npm run build:seo`);
  console.log(`Dated changes upcoming (audit date ${AUDIT_DATE}): ${upcoming.length ? '' : 'none'}`);
  for (const u of upcoming.sort()) console.log(`  ${u}`);
  console.log();
}

// Dark mode before first paint: the inline <head> script paints <html> with the colour theme's dark
// --bg (the stylesheet loads async). Its colour map must match css/style.css, in every source of it.
{
  const css = fs.readFileSync(path.join(ROOT, 'css', 'style.css'), 'utf8');
  const want = {};
  for (const m of css.matchAll(/^\[data-color="(\w+)"\]\[data-theme="dark"\] \{([^}]*)\}/gm)) {
    const bg = (m[2].match(/--bg:\s*(#[0-9a-f]{3,6})/i) || [])[1];
    if (bg) want[m[1]] = bg.toLowerCase();
  }
  const norm = c => { c = c.toLowerCase(); return c.length === 4 ? `#${c[1]}${c[1]}${c[2]}${c[2]}${c[3]}${c[3]}` : c; };
  for (const rel of ['scripts/build-seo.mjs', 'scripts/build-offline.mjs', 'index.html', 'about/index.html', 'cpa/index.html', 'privacy/index.html', '404.html', 'comptia-security-plus/index.html']) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const lit = (text.match(/backgroundColor=\{([^}]*)\}/) || [])[1];
    if (!lit) { failures.push(`${rel}: no dark-mode pre-paint script (prefers-color-scheme) in <head>`); continue; }
    const got = Object.fromEntries([...lit.matchAll(/(\w+):'(#[0-9a-f]+)'/gi)].map(([, k, v]) => [k, norm(v)]));
    for (const [k, v] of Object.entries(want)) if (got[k] !== norm(v)) failures.push(`${rel}: dark pre-paint colour for ${k} is ${got[k] || 'missing'}, css/style.css has ${v}`);
  }
}

// Year in titles (scripts/lib/titleYear.mjs): a title may show only the build year (or the session year), only on a page
// marked data-title-year, and only while the cert's bank is current. A year that is part of the
// test's own name or code (Civics 2025) is not a title year.
{
  const date = buildDate();
  let marked = 0;
  for (const [slug, { cert, year }] of await loadTitleYears(ROOT, date)) {
    const want = yearOf(cert, date); // calendar year, or the school-year session year (titleYear: 'session')
    const own = [cert.code, cert.name, cert.seoName, ...(cert.domains || []).map(d => d.name)].join(' ');
    for (const rel of certPages(ROOT, slug)) {
      const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      const mark = markOf(html);
      const title = titleOf(html);
      if (mark) {
        marked++;
        if (mark !== want) failures.push(`${rel}: title year ${mark}, expected ${want} (run build:seo)`);
        else if (!year) failures.push(`${rel}: title shows ${mark} but the ${slug} bank is not current (run build:seo)`);
        if (!title.includes(mark)) failures.push(`${rel}: marked data-title-year="${mark}" but the title has no year`);
      }
      for (const y of title.match(/\b20\d\d\b/g) || []) {
        if (own.includes(y)) continue;
        if (mark && y === String(Number(mark) - 1) && title.includes(`${y}-${mark}`)) continue; // school year, {yearPrev}-{year}
        if (y !== mark) failures.push(`${rel}: title shows the year ${y} by hand or from another build ("${title}"); write {year} in seoTitle`);
      }
    }
  }
  console.log(`Title year (build ${date}): ${marked} cert and domain pages carry it.`);
}

// Home banner slides that quote a bank's numbers (js/data/homeSlides.js: questions, signs, tests) must
// match the bank: questions = the test's count in data/counts.json, signs = distinct `sign` ids,
// tests = { slug: count } for slides that name several tests (codes, citizenship; each against data/counts.json).
{
  const { HOME_SLIDES } = await import(pathToFileURL(path.join(ROOT, 'js', 'data', 'homeSlides.js')).href);
  let perCert = {};
  try { perCert = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'counts.json'), 'utf8')).perCert || {}; } catch {}
  for (const s of HOME_SLIDES) {
    for (const [slug, n] of Object.entries(s.tests || {})) {
      if (n !== perCert[slug]) failures.push(`js/data/homeSlides.js: ${s.look} says ${n} questions for ${slug}, data/counts.json has ${perCert[slug]}`);
    }
    if (s.questions == null && s.signs == null) continue;
    const slug = String(s.href || '').split('/').filter(Boolean)[0];
    const dir = path.join(ROOT, 'data', 'certifications', slug);
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json')) : [];
    const signs = new Set();
    for (const f of files) for (const q of loadDomainQuestions(slug, f.slice(0, -5)) || []) if (q.sign) signs.add(q.sign);
    if (s.questions != null && s.questions !== perCert[slug]) failures.push(`js/data/homeSlides.js: ${s.look} says ${s.questions} questions, data/counts.json has ${perCert[slug]} for ${slug}`);
    if (s.signs != null && s.signs !== signs.size) failures.push(`js/data/homeSlides.js: ${s.look} says ${s.signs} signs, the ${slug} bank uses ${signs.size}`);
  }
}

console.log(`Audited ${certifications.length} live certs, ${shellsAudited} noindex SPA route shells and ${embedsAudited} embed pages.\n`);

if (warnings.length) {
  console.log(`=== ${warnings.length} warning(s) (known content gaps, out of scope per TODO.md; not build-blocking) ===`);
  warnings.forEach(w => console.log('  -', w));
  console.log();
}

if (failures.length) {
  console.log(`=== ${failures.length} FAILURE(s) ===`);
  failures.forEach(f => console.log('  x', f));
  console.log();
  console.log('FAIL: fix the above before shipping.');
  process.exit(1);
}

console.log('PASS: no regressions found.');
