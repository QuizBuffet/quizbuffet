// The Other Side hub, called from build-seo.mjs with its helpers (see "The Other Side" in CLAUDE.md).
// Writes other-side/index.html, an indexable static page: a "Newest" row of the latest live games,
// then one tile group per type (Numbers, Music, Words and codes, World, Body and science, Hands-on
// skills). Live games link to their page; the others say "Coming soon" and are not linked. Games
// and groups are data in js/data/otherSide.js; every visible string is an i18n key (os.*).
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtDate } from '../js/i18n/fmtDate.js';
import { OTHER_SIDE } from '../js/data/otherSide.js';

function tileHtml(g, esc) {
  const name = esc(t(`os.game.${g.id}`));
  const what = esc(t(`os.game.${g.id}.what`));
  const tag = g.href
    ? `<span class="os-tag os-tag-live">${esc(t('os.play'))}</span>`
    : `<span class="os-tag">${esc(t('os.soon'))}</span>`;
  const inner = `<h3 class="os-name">${name}</h3><p class="os-what">${what}</p>${tag}`;
  return g.href
    ? `
        <li class="os-tile os-live"><a href="${g.href}">${inner}</a></li>`
    : `
        <li class="os-tile">${inner}</li>`;
}

export function buildOtherSidePage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, certifications }) {
  if (certifications.some(c => c.slug === 'other-side')) throw new Error('a cert slug may never be "other-side" (it is the Other Side hub)');
  const url = `${SITE}${OTHER_SIDE.HUB}`;
  const games = OTHER_SIDE.GAMES;
  for (const g of games) if (!OTHER_SIDE.GROUPS.includes(g.group)) throw new Error(`otherSide.js: ${g.id} has unknown group ${g.group}`);
  const live = games.filter(g => g.href);
  const newest = [...live].sort((a, b) => b.added.localeCompare(a.added)).slice(0, OTHER_SIDE.NEWEST);
  const faq = [1, 2, 3].map(i => [t(`os.faq${i}q`), t(`os.faq${i}a`)]);
  const body = `
    <section class="os-page">
      <p class="os-intro">${esc(t('os.intro'))}</p>
      <h2 class="os-h">${esc(t('os.newestTitle'))}</h2>
      <ul class="os-grid os-newest">${newest.map(g => `
        <li class="os-tile os-live"><a href="${g.href}"><h3 class="os-name">${esc(t(`os.game.${g.id}`))}</h3><p class="os-what">${esc(t(`os.game.${g.id}.what`))}</p><span class="os-tag os-tag-live">${esc(t('os.added', { date: fmtDate(new Date(`${g.added}T00:00:00Z`), 'long', 'en', { timeZone: 'UTC' }) }))}</span></a></li>`).join('')}
      </ul>${OTHER_SIDE.GROUPS.map(gr => `
      <h2 class="os-h" id="${gr}">${esc(t(`os.group.${gr}`))}</h2>
      <ul class="os-grid">${games.filter(g => g.group === gr).map(g => tileHtml(g, esc)).join('')}
      </ul>`).join('')}
      <p class="os-note">${esc(t('os.note'))}</p>
    </section>
    <section class="cs-about">
      <h2>${esc(t('os.faqTitle'))}</h2>${faq.map(([q, a]) => `
      <h3>${esc(q)}</h3>
      <p>${esc(a)}</p>`).join('')}
    </section>
    <p class="cs-back"><a href="/" data-side-to="tests">${esc(t('os.backTests'))}</a></p>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('os.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('os.pageTitle'), 'description': t('os.pageDesc'), 'url': url, 'publisher': ORG,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'ItemList', 'name': t('os.newestTitle'), 'itemListElement': live.map((g, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': t(`os.game.${g.id}`), 'url': `${SITE}${g.href}` })) },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'other-side'), { recursive: true });
  writeClean(path.join(ROOT, 'other-side', 'index.html'), buildStaticPageHtml({
    url, title: t('os.pageTitle'), desc: t('os.pageDesc'), jsonLd,
    h1: t('os.h1'), tagline: t('os.tagline'), bodyHtml: body, containerClass: 'container-os',
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> ${esc(t('os.breadcrumb'))}</nav>`,
  }));
  return { url, live: live.length, soon: games.length - live.length };
}
