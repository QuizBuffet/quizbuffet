// College section (coming soon), called from build-seo.mjs with its helpers (see "College section"
// in CLAUDE.md). Writes college/index.html, an indexable static page: one card per major ("college
// flavor") with a typical degree path year by year, its school flavors and "Jobs this leads to"
// (career roads, study maps, practice tests), the planned college course subjects, the
// "which flavor first" vote (#college-vote, wired by js/pages/college/initCollege.js), and a visible
// FAQ that matches its FAQPage JSON-LD. Majors, years, schools and links are data in
// data/college.json; every visible string is an i18n key (college.*). A test is linked when live,
// shown unlinked with "coming soon" when in coming-soon.json, and skipped with a warning otherwise.
// No pay or job figures here: those live on the career roads with their BLS sources.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { roadName, loadCareers } from './build-careers.mjs';
import { loadRoadmaps } from './build-roadmaps.mjs';

const CONTACT = 'mailto:artivicolab@gmail.com?subject=QuizBuffet%20College';

export function loadCollege(ROOT) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'college.json'), 'utf8'));
}

function linksLine(label, items, esc) {
  return items.length ? `
        <p class="col-jobs"><span class="col-label">${esc(label)}</span> ${items.join(', ')}</p>` : '';
}

function majorHtml(m, bySlug, soonBySlug, roads, paths, esc) {
  const tests = [];
  for (const slug of m.tests) {
    const live = bySlug.get(slug);
    const soon = !live && soonBySlug.get(slug);
    if (!live && !soon) { console.warn(`  ! college ${m.slug}: ${slug} is neither live nor coming soon, skipped`); continue; }
    tests.push(live ? `<a href="/${slug}/">${esc(live.name)}</a>`
      : `<span class="col-soon-test">${esc(soon.name)} (${esc(t('college.testSoon'))})</span>`);
  }
  for (const r of [...m.roads, ...m.paths]) {
    if (![...roads, ...paths].includes(r)) throw new Error(`data/college.json: ${m.slug} links unknown road or path ${r}`);
  }
  const name = t(`college.major.${m.slug}`);
  return `
      <li class="col-card" id="${m.slug}">
        <h3 class="col-name">${esc(name)}</h3>
        <p class="col-what">${esc(t(`college.major.${m.slug}.what`))}</p>
        <p class="col-label">${esc(t('college.pathLabel'))}</p>
        <ol class="col-years">${m.years.map((y, i) => `
          <li><span class="col-year">${esc(t('college.year', { n: i + 1 }))}</span> ${y.map(c => esc(t(`college.course.${c}`))).join(', ')}</li>`).join('')}
        </ol>
        <p class="col-label">${esc(t('college.schoolsLabel'))}</p>
        <ul class="col-schools">${m.schools.map(s => `<li>${esc(t(`college.school.${s}`))}</li>`).join('')}</ul>
        <p class="col-label">${esc(t('college.jobsLabel'))}</p>${linksLine(t('college.roadsLabel'), m.roads.map(r => `<a href="/roadmap/careers/${r}/">${esc(roadName(r))}</a>`), esc)}${linksLine(t('college.mapsLabel'), m.paths.map(p => `<a href="/roadmap/${p}/">${esc(t(`roadmap.path.${p}.name`))}</a>`), esc)}${linksLine(t('college.testsLabel'), tests, esc)}
      </li>`;
}

export function buildCollegePage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, certifications, comingSoon }) {
  const roadSlugs = loadCareers(ROOT).roads.map(r => r.slug);
  const pathSlugs = loadRoadmaps(ROOT).map(p => p.slug);
  if (certifications.some(c => c.slug === 'college')) throw new Error('a cert slug may never be "college" (it is the College page)');
  const data = loadCollege(ROOT);
  const bySlug = new Map(certifications.map(c => [c.slug, c]));
  const soonBySlug = new Map(comingSoon.map(c => [c.slug, c]));
  const url = `${SITE}/college/`;
  const faq = [1, 2, 3, 4, 5].map(i => [t(`college.faq${i}q`), t(`college.faq${i}a`)]);
  const fill = (key, link) => esc(t(key, { link: '\u0000' })).replace('\u0000', link);
  const body = `
    <p class="cr-beta-line"><span class="cr-beta">${esc(t('college.soon'))}</span> ${esc(t('college.soonNote'))}</p>
    <section class="rm-intro">
      <p>${esc(t('college.intro'))}</p>
      <p><strong>${esc(t('college.pitch'))}</strong></p>
      <p>${fill('college.twoWays', `<a href="/roadmap/careers/">${esc(t('college.careerRoads'))}</a>`)}</p>
    </section>
    <h2>${esc(t('college.flavorsTitle'))}</h2>
    <p class="rm-disclaimer">${esc(t('college.flavorsNote'))}</p>
    <ul class="col-grid">${data.majors.map(m => majorHtml(m, bySlug, soonBySlug, roadSlugs, pathSlugs, esc)).join('')}
    </ul>
    <h2 id="subjects">${esc(t('college.subjectsTitle'))}</h2>
    <p>${esc(t('college.subjectsIntro'))}</p>
    <ul class="col-subjects">${data.subjects.map(s => `<li>${esc(t(`college.course.${s}`))}</li>`).join('')}</ul>
    <section class="col-vote-wrap" aria-labelledby="vote-title">
      <h2 id="vote-title">${esc(t('college.voteTitle'))}</h2>
      <p>${esc(t('college.voteIntro'))}</p>
      <div id="college-vote" data-thanks="${esc(t('college.voteThanks'))}" data-change="${esc(t('college.voteChange'))}" hidden>${data.majors.map(m => `
        <button type="button" class="col-flavor" data-flavor="${m.slug}">${esc(t(`college.major.${m.slug}`))}</button>`).join('')}
      </div>
      <p>${fill('college.voteOther', `<a href="${CONTACT}">${esc(t('college.contact'))}</a>`)}</p>
    </section>
    <p class="rm-disclaimer">${esc(t('college.honest'))}</p>
    <section class="cs-about">
      <h2>${esc(t('college.faqTitle'))}</h2>${faq.map(([q, a]) => `
      <h3>${esc(q)}</h3>
      <p>${esc(a)}</p>`).join('')}
    </section>
    <p class="cs-back"><a href="/">${esc(t('college.backHome'))}</a></p>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('college.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('college.pageTitle'), 'description': t('college.pageDesc'), 'url': url, 'publisher': ORG,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'college'), { recursive: true });
  writeClean(path.join(ROOT, 'college', 'index.html'), buildStaticPageHtml({
    url, title: t('college.pageTitle'), desc: t('college.pageDesc'), jsonLd,
    h1: t('college.h1'), tagline: t('college.tagline'), bodyHtml: body, containerClass: 'container-rm container-col',
    afterScripts: '<script type="module" src="/js/pages/college/initCollege.js"></script>',
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> ${esc(t('college.breadcrumb'))}</nav>`,
  }));
  return url;
}

