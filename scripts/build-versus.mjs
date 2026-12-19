// "Versus" pages (owner plan section 15), called from build-seo.mjs with its helpers.
// data/versus.json (minified) holds the facts per test and the pairs:
//   tests.<id>: { name, full, owner, certs: [live slugs], for, prereq, cost, questions, time, passing,
//                 delivery, validity, note?, sources: [{ name, url }] }   every fact checked on the
//                 owner's own pages on `checked`; a missing field shows "not stated" (or the row is
//                 skipped when both tests lack it)
//   pairs: [{ slug, group, a, b, names?, course?, intro, first, pickA, pickB, faq: [{ q, a }] }]
// Writes vs/index.html (hub) and vs/<pair slug>/index.html, indexable, through buildStaticPageHtml.
// Level and next step come from data/roadmaps.json. Template text is vs.* i18n keys; the page
// content is English (pairs are between English tests only). Returns [{ loc, lastmod }].
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { loadRoadmaps } from './build-roadmaps.mjs';
import { buildDate, resolveDated, latestSwitch } from './lib/resolveDated.mjs';

export const VS_DIR = 'vs';
const LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'];
const ROWS = [
  ['owner', 'vs.rowOwner'], ['for', 'vs.rowFor'], ['level', 'vs.rowLevel'], ['prereq', 'vs.rowPrereq'],
  ['cost', 'vs.rowCost'], ['questions', 'vs.rowQuestions'], ['time', 'vs.rowTime'], ['passing', 'vs.rowPassing'],
  ['delivery', 'vs.rowDelivery'], ['validity', 'vs.rowValidity'], ['next', 'vs.rowNext'],
];

// Raw file (dated { now, on, then } values unresolved), for the audit and the build log.
export function loadVersusRaw(ROOT) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'versus.json'), 'utf8'));
}

// Facts as of the build date (scripts/lib/resolveDated.mjs).
export function loadVersus(ROOT, date = buildDate()) {
  return resolveDated(loadVersusRaw(ROOT), date);
}

export function versusUrl(pair) { return `/${VS_DIR}/${pair.slug}/`; }

// Names for the title, heading and links: pair.names ([a, b]) shortens long ones, else each test's name.
function pairNames(vs, p) { return { a: p.names?.[0] || vs.tests[p.a].name, b: p.names?.[1] || vs.tests[p.b].name }; }

// Throws on a pair or test the site cannot honestly show.
function validate(vs, bySlug) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(vs.checked || '')) throw new Error('versus.json: checked must be an ISO date');
  const seen = new Set();
  for (const p of vs.pairs) {
    if (!/^[a-z0-9-]+-vs-[a-z0-9-]+$/.test(p.slug) || seen.has(p.slug)) throw new Error(`versus.json: bad or repeated pair slug ${p.slug}`);
    seen.add(p.slug);
    for (const id of [p.a, p.b]) if (!vs.tests[id]) throw new Error(`versus.json ${p.slug}: unknown test ${id}`);
    if (!p.faq?.length || !p.first || !p.intro) throw new Error(`versus.json ${p.slug}: intro, first and faq are required`);
  }
  for (const [id, test] of Object.entries(vs.tests)) {
    if (!test.sources?.length) throw new Error(`versus.json ${id}: sources is empty`);
    for (const slug of test.certs) {
      const cert = bySlug.get(slug);
      if (!cert) throw new Error(`versus.json ${id}: ${slug} is not a live cert (js/data/certifications/_manifest.js)`);
      if (String(cert.lang || 'en').toLowerCase() !== 'en') throw new Error(`versus.json ${id}: ${slug} is not an English test`);
    }
  }
}

// Earliest roadmap level of the test's first cert, and the tests its last cert leads to.
function roadmapFacts(test, roadmaps, nameOf) {
  const levels = [], next = [];
  for (const p of roadmaps) for (const n of p.nodes) {
    if (n.cert === test.certs[0]) levels.push(LEVELS.indexOf(n.level));
    if (n.cert === test.certs[test.certs.length - 1]) for (const s of n.next || []) if (!test.certs.includes(s) && nameOf(s) && !next.includes(s)) next.push(s);
  }
  const lv = levels.filter(i => i >= 0);
  return { level: lv.length ? LEVELS[Math.min(...lv)] : '', next };
}

export function buildVersusPages({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, certifications, comingSoon, lastCommitDate, firstPublishDate, bylineHtml, displayDate }) {
  const vs = loadVersus(ROOT);
  const bySlug = new Map(certifications.map(c => [c.slug, c]));
  validate(vs, bySlug);
  const csName = new Map(comingSoon.map(c => [c.slug, c.name]));
  const nameOf = s => bySlug.get(s)?.name || csName.get(s) || '';
  const roadmaps = loadRoadmaps(ROOT);
  const T = (k, v) => t(k, v, 'en');
  const checked = displayDate(vs.checked);
  const modified = [lastCommitDate('data/versus.json'), lastCommitDate('scripts/build-versus.mjs'), latestSwitch(loadVersusRaw(ROOT))].sort().pop();
  const label = p => T('vs.pairName', pairNames(vs, p));
  const out = [];

  const cell = (test, field, facts) => {
    if (field === 'level') return facts.level ? esc(T(`roadmap.level.${facts.level}`)) : '';
    if (field === 'next') return facts.next.map(s => bySlug.has(s) ? `<a href="/${s}/">${esc(nameOf(s))}</a>` : esc(nameOf(s))).join(', ');
    return test[field] ? esc(test[field]) : '';
  };

  for (const p of vs.pairs) {
    const A = vs.tests[p.a], B = vs.tests[p.b];
    const fa = roadmapFacts(A, roadmaps, nameOf), fb = roadmapFacts(B, roadmaps, nameOf);
    const vars = { ...pairNames(vs, p), owner: A.owner, date: checked };
    const titleKey = p.course ? 'vs.titleCourse' : A.owner === B.owner ? 'vs.titleSame' : 'vs.titleDiff';
    const title = T(titleKey, vars);
    const desc = T('vs.desc', vars);
    const h1 = label(p);
    const url = `${SITE}${versusUrl(p)}`;
    const published = firstPublishDate(`${VS_DIR}/${p.slug}`, 'data/versus.json');
    const rows = ROWS.map(([f, k]) => [k, cell(A, f, fa), cell(B, f, fb), f]).filter(([, a, b]) => a || b).map(([k, a, b, f]) => {
      const empty = f === 'next' ? T('vs.nextNone') : T('vs.notStated');
      return `<tr><th scope="row">${esc(T(k))}</th><td data-label="${esc(A.name)}">${a || esc(empty)}</td><td data-label="${esc(B.name)}">${b || esc(empty)}</td></tr>`;
    }).join('\n          ');
    const notes = [A, B].filter(x => x.note).map(x => `<li>${esc(x.note)}</li>`).join('');
    const links = [A, B].map(x => {
      const certs = x.certs.map(s => bySlug.get(s));
      const practice = certs.map(c => `<a href="/${c.slug}/">${esc(T('vs.practiceLink', { name: c.name }))}</a>`).join(' · ');
      const book = certs.filter(c => c.booking).map(c => `<a href="/${c.slug}/how-to-book/">${esc(T('vs.bookLink', { name: c.booking.name || c.code }))}</a>`).join(' · ');
      return `<li>${practice}${book ? ` · ${book}` : ''}</li>`;
    }).join('\n        ');
    const faqHtml = p.faq.map(f => `
        <div class="cert-faq-item">
          <h3>${esc(f.q)}</h3>
          <p>${esc(f.a)}</p>
        </div>`).join('');
    const srcSeen = new Set();
    const sources = [A, B].flatMap(x => x.sources).filter(s => !srcSeen.has(s.url) && srcSeen.add(s.url))
      .map(s => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.name)}</a></li>`).join('\n        ');
    const related = vs.pairs.filter(q => q !== p && [q.a, q.b].some(id => id === p.a || id === p.b))
      .map(q => `<li><a href="${versusUrl(q)}">${esc(label(q))}</a></li>`).join('\n        ');
    const body = `
    <section class="cs-about vs-page">
      <p class="cert-byline">${bylineHtml(modified, published)}</p>
      <p class="book-checked"><time datetime="${vs.checked}">${T('vs.checked', { date: checked })}</time></p>
      <p>${esc(p.intro)}</p>
      <h2>${T('vs.firstTitle', vars)}</h2>
      <p>${esc(p.first)}</p>
      <ul class="vs-picks">
        <li>${esc(p.pickA)}</li>
        <li>${esc(p.pickB)}</li>
      </ul>
      <h2>${T('vs.tableTitle')}</h2>
      <div class="vs-table-wrap">
      <table class="vs-table">
        <thead><tr><td></td><th scope="col">${esc(A.full)}</th><th scope="col">${esc(B.full)}</th></tr></thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
      </div>
      <p class="vs-level-note">${T('vs.levelNote')}</p>
      ${notes ? `<h2>${T('vs.notesTitle')}</h2>
      <ul>${notes}</ul>` : ''}
      <h2>${T('vs.practiceTitle')}</h2>
      <ul class="vs-links">
        ${links}
      </ul>
      <section class="cert-faq">
        <h2 class="cert-section-title">${T('vs.faqTitle', vars)}</h2>
        <div class="cert-faq-list">${faqHtml}
        </div>
      </section>
      <h2>${T('vs.sourcesTitle')}</h2>
      <p>${T('vs.sourcesIntro', { date: checked })}</p>
      <ul class="book-sources">
        ${sources}
      </ul>
      <p class="book-note">${T('vs.note')}</p>
      <h2>${T('vs.moreTitle')}</h2>
      <ul>
        ${related}
        <li><a href="/${VS_DIR}/">${T('vs.hubLink')}</a></li>
      </ul>
    </section>`;
    const crumbs = [
      { '@type': 'ListItem', 'position': 1, 'name': T('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': T('vs.breadcrumb'), 'item': `${SITE}/${VS_DIR}/` },
      { '@type': 'ListItem', 'position': 3, 'name': h1, 'item': url },
    ];
    const jsonLd = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', 'itemListElement': crumbs },
      { '@type': 'WebPage', 'name': title, 'headline': h1, 'description': desc, 'url': url, 'inLanguage': 'en-US',
        'datePublished': published, 'dateModified': modified, 'lastReviewed': vs.checked,
        'about': [A, B].map(x => ({ '@type': 'EducationalOccupationalCredential', 'name': x.full })),
        'citation': [...srcSeen], 'publisher': ORG },
      { '@type': 'FAQPage', 'mainEntity': p.faq.map(f => ({ '@type': 'Question', 'name': f.q, 'acceptedAnswer': { '@type': 'Answer', 'text': f.a } })) },
    ] };
    const dir = path.join(ROOT, VS_DIR, p.slug);
    fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), buildStaticPageHtml({ url, title, desc, jsonLd, h1, tagline: T('vs.tagline', vars), bodyHtml: body,
      breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${T('common.home')}</a> <span aria-hidden="true">›</span> <a href="/${VS_DIR}/">${T('vs.breadcrumb')}</a> <span aria-hidden="true">›</span> ${esc(h1)}</nav>` }));
    out.push({ loc: url, lastmod: modified });
  }

  // Hub: every pair, grouped.
  const groups = [...new Set(vs.pairs.map(p => p.group))];
  const hubUrl = `${SITE}/${VS_DIR}/`;
  const hubBody = `
    <section class="cs-about vs-page">
      <p class="cert-byline">${bylineHtml(modified, firstPublishDate(VS_DIR, 'data/versus.json'))}</p>
      <p>${T('vs.hubIntro', { date: checked })}</p>
      ${groups.map(g => `<h2>${T(`vs.group.${g}`)}</h2>
      <ul class="vs-hub-list">
        ${vs.pairs.filter(p => p.group === g).map(p => `<li><a href="${versusUrl(p)}">${esc(label(p))}</a></li>`).join('\n        ')}
      </ul>`).join('\n      ')}
      <p class="book-note">${T('vs.note')}</p>
    </section>`;
  const hubTitle = T('vs.hubTitle'), hubDesc = T('vs.hubDesc', { count: vs.pairs.length });
  const hubLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': T('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': T('vs.breadcrumb'), 'item': hubUrl },
    ] },
    { '@type': 'ItemList', 'name': hubTitle, 'itemListElement': vs.pairs.map((p, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': label(p), 'url': `${SITE}${versusUrl(p)}` })) },
  ] };
  fs.mkdirSync(path.join(ROOT, VS_DIR), { recursive: true });
  writeClean(path.join(ROOT, VS_DIR, 'index.html'), buildStaticPageHtml({ url: hubUrl, title: hubTitle, desc: hubDesc, jsonLd: hubLd, h1: T('vs.hubH1'), tagline: T('vs.hubTagline'), bodyHtml: hubBody,
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${T('common.home')}</a> <span aria-hidden="true">›</span> ${T('vs.breadcrumb')}</nav>` }));
  out.unshift({ loc: hubUrl, lastmod: modified });
  return out;
}

// "Compare with" line on a cert page: every pair that holds this cert ('' when none).
export function versusLinksHtml(cert, vs, htmlEscape) {
  const ids = Object.entries(vs.tests).filter(([, x]) => x.certs.includes(cert.slug)).map(([id]) => id);
  const pairs = vs.pairs.filter(p => ids.includes(p.a) || ids.includes(p.b));
  if (!pairs.length) return '';
  const links = pairs.map(p => `<a href="${versusUrl(p)}">${htmlEscape(t('vs.pairName', pairNames(vs, p), 'en'))}</a>`).join(', ');
  return `<p class="cert-vs">${t('vs.certLine', {}, 'en')} ${links}</p>`;
}
