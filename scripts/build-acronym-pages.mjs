// Acronym pages (owner plan #18), called from build-seo.mjs with its helpers.
// One indexable page per live test whose acronym list (js/data/acronyms/<slug>.js) has at least
// MIN usable entries:
//   <slug>/acronyms/index.html   every acronym with its meaning, grouped A to Z (digits first), a
//                                filter box, a "Hide meanings" self-test and the acronym match game
//                                (js/pages/acronyms/*, loaded only here), links to practice.
// Pages are written in the test's own language (cert.lang) from its dictionary. Template text is
// i18n keys (acro.*). Returns { urls: [{ loc, lastmod }], skipped: [slug] } for the sitemap and log.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { t } from '../js/i18n/t.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { ogLocale } from '../js/i18n/ogLocale.js';
import { certLocale } from '../js/i18n/certLocale.js';
import { ACRO_PAGE } from '../js/data/acronymPage.js';
import { acronymPageUrl } from '../js/utils/acronymPageUrl.js';

export const ACRO_SLUG = ACRO_PAGE.SLUG;
// A test needs at least this many acronyms for a page of its own (shorter lists stay on the cert page).
export const MIN = ACRO_PAGE.MIN;

// Vendors whose exam objectives carry their own acronym list (CompTIA ends every exam objectives
// document with one). Only these get the sentence that says so; every other test gets neutral wording.
const VENDOR_LISTS = new Set(['CompTIA']);

export async function loadAcronymList(ROOT, slug) {
  const p = path.join(ROOT, 'js', 'data', 'acronyms', `${slug}.js`);
  if (!fs.existsSync(p)) return [];
  const mod = await import(pathToFileURL(p).href);
  return (mod.acronyms || []).filter(x => x && x.a && x.d);
}

// First letter without accents, upper case; anything that is not A to Z (digits, symbols) is '#'.
const groupOf = s => {
  const c = String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().charAt(0);
  return /[A-Z]/.test(c) ? c : '#';
};
const groupId = g => (g === '#' ? 'acro-0' : `acro-${g.toLowerCase()}`);

function groupList(list, lang) {
  const sorted = [...list].sort((x, y) => x.a.localeCompare(y.a, lang, { sensitivity: 'base', numeric: true }));
  const groups = new Map();
  for (const x of sorted) {
    const g = groupOf(x.a);
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(x);
  }
  return [...groups.entries()].sort(([a], [b]) => (a === '#' ? -1 : b === '#' ? 1 : a.localeCompare(b)));
}

export async function buildAcronymPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, clipText, certifications, lastCommitDate, firstPublishDate, bylineHtml, scrambleShort = [] }) {
  const urls = [];
  const skipped = [];
  for (const cert of certifications) {
    if (cert.slug === ACRO_SLUG) throw new Error(`${cert.slug}: a cert slug "${ACRO_SLUG}" collides with the acronym pages`);
    if (cert.domains.some(d => d.slug === ACRO_SLUG)) throw new Error(`${cert.slug}: a domain slug "${ACRO_SLUG}" collides with the acronym page`);
    const list = await loadAcronymList(ROOT, cert.slug);
    if (!acronymPageUrl(cert.slug, list)) { skipped.push(`${cert.slug} (${list.length})`); continue; }
    const lang = String(cert.lang || 'en').toLowerCase();
    const en = lang === 'en';
    const locale = en ? 'en' : certLocale(cert);
    const T = (k, v) => t(k, v, lang);
    const N = n => (en ? String(n) : fmtNum(n, locale));
    const esc = htmlEscape;
    const count = list.length;
    const vars = { name: cert.name, code: cert.code, count, n: N(count) };
    const rel = `js/data/acronyms/${cert.slug}.js`;
    const pageRel = `${cert.slug}/${ACRO_SLUG}/index.html`;
    // datePublished: the day this page first shipped (its generated file has no git history yet, so
    // today on the first build, then kept in data/published.json). dateModified: the acronym list's
    // own git date, never before the page existed.
    const published = firstPublishDate(`${cert.slug}/${ACRO_SLUG}`, pageRel);
    const modified = [lastCommitDate(rel), published].sort().pop();
    const url = `${SITE}${acronymPageUrl(cert.slug, list)}`;
    // Title tiers: the test name reads as people search ("Security+ acronyms list"), the exam code
    // when the name is too long for 60 characters.
    const titleTiers = [cert.name, cert.code].flatMap(label => [T('acro.title', { ...vars, code: label }), T('acro.titleShort', { ...vars, code: label })]);
    const title = clipText(titleTiers.find(s => s.length <= 60) || titleTiers[titleTiers.length - 1], 60, lang);
    const desc = clipText(T('acro.desc', vars), 155, lang);
    const h1 = T('acro.h1', vars);
    const intro = VENDOR_LISTS.has(cert.vendor) ? T('acro.introVendor', { ...vars, vendor: cert.vendor }) : T('acro.intro', vars);
    const links = [
      `<li><a href="/${cert.slug}/">${esc(T('acro.startLink', vars))}</a></li>`,
      `<li><a href="/${cert.slug}/mix/?mode=flashcards">${esc(T('acro.flashLink', vars))}</a></li>`,
      ...(scrambleShort.includes(cert.slug) ? [] : [`<li><a href="/${cert.slug}/mix/?mode=word-scramble">${esc(T('acro.scrambleLink', vars))}</a></li>`]),
    ].join('\n        ');
    const groups = groupList(list, lang);
    const jump = groups.map(([g]) => `<a href="#${groupId(g)}">${g === '#' ? esc(T('acro.digits')) : g}</a>`).join('');
    const body = groups.map(([g, items]) => `<section class="acro-group" id="${groupId(g)}" aria-labelledby="${groupId(g)}-h">
        <h2 id="${groupId(g)}-h">${g === '#' ? esc(T('acro.digits')) : g}</h2>
        <dl>
          ${items.map(x => `<div><dt translate="no">${esc(x.a)}</dt><dd>${esc(x.d)}</dd></div>`).join('\n          ')}
        </dl>
      </section>`).join('\n      ');
    const html = `
    <section class="cs-about acro-page" data-lang="${lang}">
      <p class="cert-byline">${bylineHtml(modified, published, cert)}</p>
      <p>${esc(intro)}</p>
      <ul class="acro-links">
        ${links}
      </ul>
      <details class="acro-game" id="acro-game">
        <summary>${esc(T('acro.gameTitle'))}</summary>
        <p class="acro-game-note">${esc(T('acro.gameNote'))}</p>
        <div class="cp-match acro-drill" id="acro-drill"></div>
      </details>
      <div class="acro-tools" id="acro-tools">
        <label for="acro-q">${esc(T('acro.filterLabel'))}</label>
        <div class="acro-tools-row">
          <input id="acro-q" type="search" disabled autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(T('acro.filterPlaceholder'))}">
          <button type="button" id="acro-hide" aria-pressed="false" disabled>${esc(T('acro.hide'))}</button>
        </div>
        <p class="acro-count" id="acro-count" aria-live="polite">${esc(T('acro.count', { shown: N(count), total: N(count) }))}</p>
        <p class="acro-hint" id="acro-hint" hidden>${esc(T('acro.hideHint'))}</p>
      </div>
      <nav class="acro-jump" aria-label="${esc(T('acro.jumpAria'))}">${jump}</nav>
      <div class="acro-list" id="acro-list">
      ${body}
      </div>
      <p class="acro-none" id="acro-none" hidden>${esc(T('acro.none'))}</p>
    </section>`;
    const inLanguage = en ? 'en-US' : certLocale(cert);
    const crumbs = [
      { '@type': 'ListItem', 'position': 1, 'name': T('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': cert.name, 'item': `${SITE}/${cert.slug}/` },
      { '@type': 'ListItem', 'position': 3, 'name': T('acro.breadcrumb'), 'item': url },
    ];
    const jsonLd = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', 'itemListElement': crumbs },
      { '@type': 'WebPage', 'name': title, 'headline': h1, 'description': desc, 'url': url, 'inLanguage': inLanguage,
        'datePublished': published, 'dateModified': modified, 'publisher': ORG,
        'about': { '@type': 'EducationalOccupationalCredential', 'name': cert.name },
        'mainEntity': { '@id': `${url}#acronyms` } },
      { '@type': 'DefinedTermSet', '@id': `${url}#acronyms`, 'name': h1, 'description': desc, 'url': url, 'inLanguage': inLanguage,
        'hasDefinedTerm': list.map(x => ({ '@type': 'DefinedTerm', 'name': x.a, 'description': x.d })) },
    ] };
    const dir = path.join(ROOT, cert.slug, ACRO_SLUG);
    fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), buildStaticPageHtml({ url, title, desc, jsonLd, h1, tagline: T('acro.tagline'), bodyHtml: html,
      ogImage: `${SITE}/icons/og/${cert.slug}.png`, ogImageAlt: cert.name, containerClass: 'container-acro',
      htmlLang: en ? 'en' : certLocale(cert), skipText: T('seo.skip'), navAria: T('seo.navAria'),
      headExtra: en ? '' : `\n  <meta property="og:locale"      content="${ogLocale(lang, cert.country)}">`,
      afterScripts: '<script type="module" src="/js/pages/acronyms/initAcronymPage.js"></script>',
      breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="${esc(T('seo.breadcrumbAria'))}"><a href="/">${esc(T('common.home'))}</a> <span aria-hidden="true">›</span> <a href="/${cert.slug}/">${esc(cert.name)}</a> <span aria-hidden="true">›</span> ${esc(T('acro.breadcrumb'))}</nav>` }));
    urls.push({ loc: url, lastmod: modified });
  }
  return { urls, skipped };
}

// "All N <code> acronyms" link from the cert page to its acronym page ('' when it has none).
export function acronymLinkHtml(cert, list, htmlEscape, className = 'cert-acro-more') {
  const href = acronymPageUrl(cert.slug, list);
  if (!href) return '';
  const lang = String(cert.lang || 'en').toLowerCase();
  const n = list.filter(x => x && x.a && x.d).length;
  const shown = lang === 'en' ? String(n) : fmtNum(n, certLocale(cert));
  return `<p class="${className}"><a href="${href}">${htmlEscape(t('acro.certLink', { count: n, n: shown, code: cert.code, name: cert.name }, lang))}</a></p>`;
}
