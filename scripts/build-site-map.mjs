// /site-map/: one plain page listing every live test by category, every coming-soon test, and
// the main site pages. The footer links here instead of listing every test (owner 2026-12-19).
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { EXTRA_EXAMS } from '../js/data/certifications/extraExams.js';

export function buildSiteMapPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, certifications, comingSoon, perCert, categoryOf }) {
  if (certifications.some(c => c.slug === 'site-map')) throw new Error('a cert slug may never be "site-map"');
  const live = [...certifications.filter(c => (perCert[c.slug] || 0) > 0), ...EXTRA_EXAMS];
  const group = (list, cat) => {
    const m = new Map();
    for (const c of list) { const k = cat(c); if (!m.has(k)) m.set(k, []); m.get(k).push(c); }
    return [...m.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  };
  const link = c => `<li><a href="${c.href || `/${c.slug}/`}">${esc(c.name)}</a></li>`;
  const section = ([cat, list]) => `
      <h3>${esc(cat)} <span class="sm-count">(${list.length})</span></h3>
      <ul class="sm-list">${list.sort((a, b) => a.name.localeCompare(b.name)).map(link).join('')}</ul>`;
  const pages = [
    ['/practice-tests/', t('footer.linkCategories')], ['/roadmap/', t('footer.linkRoadmaps')], ['/roadmap/careers/', t('sitemap.careers')],
    ['/vs/', t('sitemap.versus')], ['/guides/', t('footer.linkGuides')], ['/daily/', t('footer.linkDaily')],
    ['/teachers/', t('footer.linkTeachers')], ['/college/', t('sitemap.college')], ['/progress/', t('sitemap.progress')],
    ['/about/', t('footer.linkAbout')], ['/privacy/', t('footer.linkPrivacy')], ['/feed.xml', t('footer.rss')],
  ];
  const url = `${SITE}/site-map/`;
  const body = `
    <p>${esc(t('sitemap.intro', { live: live.length, soon: comingSoon.length }))}</p>
    <h2>${esc(t('sitemap.pagesTitle'))}</h2>
    <ul class="sm-list">${pages.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
    <h2>${esc(t('sitemap.liveTitle', { count: live.length }))}</h2>${group(live, categoryOf).map(section).join('')}
    <h2>${esc(t('sitemap.soonTitle', { count: comingSoon.length }))}</h2>
    <p>${esc(t('sitemap.soonNote'))}</p>${group(comingSoon, c => c.category || 'Other').map(section).join('')}`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('sitemap.h1'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('sitemap.title'), 'description': t('sitemap.desc', { live: live.length }), 'url': url, 'publisher': ORG },
  ] };
  fs.mkdirSync(path.join(ROOT, 'site-map'), { recursive: true });
  writeClean(path.join(ROOT, 'site-map', 'index.html'), buildStaticPageHtml({
    url, title: t('sitemap.title'), desc: t('sitemap.desc', { live: live.length }), jsonLd,
    h1: t('sitemap.h1'), tagline: '', bodyHtml: body, containerClass: 'container-cs container-sm',
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> ${esc(t('sitemap.h1'))}</nav>`,
  }));
  return url;
}
