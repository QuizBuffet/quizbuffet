// Career roads (beta), called from build-roadmaps.mjs with the same helpers:
//   roadmap/careers/index.html          hub: one card per career road
//   roadmap/careers/<road>/index.html   one road: job titles in order, a practice test at each
//                                       step, a "build a project" step, O*NET skills and software,
//                                       BLS pay and job growth, then the sources
// Roads and jobs come from data/careers.json. Every job's skills and software are copied from its
// O*NET OnLine summary page and its pay and growth from the BLS Occupational Outlook Handbook
// (checked December 2026, May 2025 pay, 2025-35 projections); never invent or round a figure.
// A test is linked when live, shown unlinked when coming soon, and skipped with a warning
// otherwise. Every visible string is an i18n key (career.*). Static HTML only, no page script.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';

const CONTACT = 'mailto:artivicolab@gmail.com?subject=QuizBuffet%20career%20roads';

export function loadCareers(ROOT) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'careers.json'), 'utf8'));
}

// Road name for display on its own (es/fr names are lowercase so they sit inside a sentence).
export function roadName(slug, lang = 'en') {
  const s = t(`career.road.${slug}.name`, {}, lang);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function betaHtml(esc) {
  return `<p class="cr-beta-line"><span class="cr-beta">${esc(t('career.beta'))}</span> ${esc(t('career.betaNote', { link: '\u0000' })).replace('\u0000', `<a href="${CONTACT}">${esc(t('career.contact'))}</a>`)}</p>`;
}

const skillKey = s => `career.skill.${s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}`;
const usd = n => `$${n.toLocaleString('en-US')}`;
const pct = n => `${n > 0 ? '+' : ''}${n}%`;
const fill = (esc, key, vars, link) => esc(t(key, { ...vars, link: '\u0000' })).replace('\u0000', link);

function testsHtml(tests, bySlug, soonBySlug, road, esc) {
  const items = [];
  for (const slug of tests) {
    const live = bySlug.get(slug);
    const soon = !live && soonBySlug.get(slug);
    if (!live && !soon) { console.warn(`  ! career road ${road}: ${slug} is neither live nor coming soon, skipped`); continue; }
    const c = live || soon;
    const lang = c.lang && c.lang !== 'en' ? ` lang="${c.lang}"` : '';
    items.push(live
      ? `<li><a href="/${slug}/"${lang}>${esc(c.name)}</a></li>`
      : `<li><span${lang}>${esc(c.name)}</span> <span class="cr-soon">(${esc(t('roadmap.soon'))})</span></li>`);
  }
  return items.length ? `
        <p class="cr-label">${esc(t('career.tests'))}</p>
        <ul class="cr-tests">${items.join('')}</ul>` : '';
}

function jobFactsHtml(job, data, esc) {
  const b = job.bls;
  const pay = b
    ? `<p class="cr-fact">${esc(t('career.pay', { pay: usd(b.pay), source: b.payName, year: data.payYear }))}${b.group ? ` ${esc(t('career.payGroup', { source: b.payName }))}` : ''}</p>
        <p class="cr-fact">${esc(t('career.outlook', { from: data.outlookFrom, to: data.outlookTo, pct: pct(b.outlook), source: b.outName }))}</p>`
    : `<p class="cr-fact">${esc(t('career.noPay'))}</p>`;
  return `
        ${pay}
        <p class="cr-fact"><span class="cr-label">${esc(t('career.skills'))}</span> ${job.skills.map(s => esc(t(skillKey(s)))).join(', ')}</p>${job.tech.length ? `
        <p class="cr-fact"><span class="cr-label">${esc(t('career.tools'))}</span> ${job.tech.map(esc).join(', ')}</p>` : ''}`;
}

function stepHtml(stop, n, road, data, bySlug, soonBySlug, esc) {
  if (stop.project) {
    const src = stop.source ? `
        <p class="cr-fact">${fill(esc, 'career.projectSource', {}, `<a href="${stop.source}" rel="noopener">${esc(t('career.fmcsa'))}</a>`)}</p>` : '';
    return `
      <li class="cr-step cr-project" id="step-${n}">
        <p class="cr-num">${esc(t('career.stop', { n }))} <span class="cr-tag">${esc(t('career.projectTag'))}</span></p>
        <h2 class="cr-title">${esc(t(`career.road.${road.slug}.projectTitle`))}</h2>
        <p class="cr-what">${esc(t(`career.road.${road.slug}.project`))}</p>${src}
      </li>`;
  }
  const job = data.jobs[stop.job];
  return `
      <li class="cr-step" id="step-${n}">
        <p class="cr-num">${esc(t('career.stop', { n }))}</p>
        <h2 class="cr-title">${esc(t(`career.job.${stop.job}`))}</h2>
        <p class="cr-what">${esc(t(`career.job.${stop.job}.what`))}</p>${testsHtml(stop.tests, bySlug, soonBySlug, road.slug, esc)}${jobFactsHtml(job, data, esc)}
      </li>`;
}

function sourcesHtml(road, data, esc) {
  const jobs = [...new Set(road.stops.filter(s => s.job).map(s => s.job))].map(id => data.jobs[id]);
  const onet = jobs.map(j => `<li><a href="https://www.onetonline.org/link/summary/${j.onet}" rel="noopener">${esc(t('career.onetSource', { title: j.onetTitle, code: j.onet }))}</a></li>`);
  const blsSeen = new Set();
  const bls = jobs.filter(j => j.bls && !blsSeen.has(j.bls.url) && blsSeen.add(j.bls.url))
    .map(j => `<li><a href="${j.bls.url}" rel="noopener">${esc(t('career.blsSource', { title: j.bls.page }))}</a></li>`);
  return `
    <section class="cr-sources">
      <h2>${esc(t('career.sourcesTitle'))}</h2>
      <ul class="cr-source-list">${[...onet, ...bls].join('')}</ul>
      <p class="rm-disclaimer">${esc(t('career.blsCredit', { year: data.payYear, from: data.outlookFrom, to: data.outlookTo }))}</p>
      <p class="rm-disclaimer">${esc(t('career.onetCredit', { license: '\u0000' })).replace('\u0000', `<a href="${data.onetLicense}" rel="noopener">${esc(t('career.license'))}</a>`)}</p>
    </section>`;
}

// "Majors that lead here": the College page's majors (data/college.json) that list this road.
function majorsLine(ROOT, road, esc) {
  const majors = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'college.json'), 'utf8')).majors.filter(m => m.roads.includes(road));
  return majors.length ? `
      <p>${esc(t('college.roadMajors'))} ${majors.map(m => `<a href="/college/#${m.slug}">${esc(t(`college.major.${m.slug}`))}</a>`).join(', ')}</p>` : '';
}

function crumbs(items) {
  return { '@type': 'BreadcrumbList', 'itemListElement': items.map(([name, item], i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': name, 'item': item })) };
}

export function buildCareerPages({ ROOT, SITE, ORG, esc, buildStaticPageHtml, writeClean, bySlug, soonBySlug, pathSlugs }) {
  const data = loadCareers(ROOT);
  if (pathSlugs.includes('careers')) throw new Error('data/roadmaps.json: a path slug may never be "careers" (it is the career roads hub)');
  const hubUrl = `${SITE}/roadmap/careers/`;
  const crumbBase = `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/roadmap/">${t('roadmap.breadcrumb')}</a> <span aria-hidden="true">›</span> `;
  const urls = [];

  for (const road of data.roads) {
    const url = `${hubUrl}${road.slug}/`;
    const name = roadName(road.slug);
    const jobStops = road.stops.filter(s => s.job);
    const others = data.roads.filter(o => o.slug !== road.slug);
    const jsonLd = { '@context': 'https://schema.org', '@graph': [
      crumbs([[t('common.home'), `${SITE}/`], [t('roadmap.breadcrumb'), `${SITE}/roadmap/`], [t('career.breadcrumb'), hubUrl], [name, url]]),
      { '@type': 'ItemList', 'name': t('career.h1', { name }), 'numberOfItems': jobStops.length,
        'itemListElement': jobStops.map((s, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': t(`career.job.${s.job}`) })) },
      ORG,
    ] };
    const body = `
    ${betaHtml(esc)}
    <section class="rm-intro">
      <p>${esc(t(`career.road.${road.slug}.intro`))}</p>
    </section>
    <section class="cr-ladder-wrap">
      <h2>${esc(t('career.ladderTitle'))}</h2>
      <ol class="cr-ladder">${road.stops.map((s, i) => (s.job ? `<li><a href="#step-${i + 1}">${esc(t(`career.job.${s.job}`))}</a></li>` : '')).join('')}</ol>
    </section>
    <ol class="cr-steps">${road.stops.map((s, i) => stepHtml(s, i + 1, road, data, bySlug, soonBySlug, esc)).join('')}
    </ol>
    <section class="cr-notes">
      <p class="rm-disclaimer">${esc(t('career.honest'))}</p>
      <p class="rm-disclaimer">${esc(t('career.usData'))}</p>
      <p>${fill(esc, 'career.pathLink', {}, `<a href="/roadmap/${road.path}/">${esc(t('roadmap.pathH1', { name: t(`roadmap.path.${road.path}.name`) }))}</a>`)}</p>${majorsLine(ROOT, road.slug, esc)}
    </section>${sourcesHtml(road, data, esc)}
    <section class="rm-others">
      <h2>${esc(t('career.otherRoads'))}</h2>
      <ul class="rm-other-list">${others.map(o => `<li><a href="/roadmap/careers/${o.slug}/">${esc(roadName(o.slug))}</a></li>`).join('')}</ul>
      <p class="cs-back"><a href="/roadmap/careers/">${esc(t('career.allRoads'))}</a> · <a href="/roadmap/">${esc(t('career.studyMaps'))}</a></p>
    </section>`;
    const dir = path.join(ROOT, 'roadmap', 'careers', road.slug);
    fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), buildStaticPageHtml({ url,
      title: t('career.title', { name }), desc: t(`career.road.${road.slug}.desc`), jsonLd,
      h1: t('career.h1', { name }), tagline: '', bodyHtml: body, containerClass: 'container-rm container-cr',
      breadcrumbHtml: `${crumbBase}<a href="/roadmap/careers/">${t('career.breadcrumb')}</a> <span aria-hidden="true">›</span> ${esc(name)}</nav>` }));
    urls.push(url);
  }

  const hubLd = { '@context': 'https://schema.org', '@graph': [
    crumbs([[t('common.home'), `${SITE}/`], [t('roadmap.breadcrumb'), `${SITE}/roadmap/`], [t('career.breadcrumb'), hubUrl]]),
    { '@type': 'ItemList', 'name': t('career.hubH1'), 'numberOfItems': data.roads.length,
      'itemListElement': data.roads.map((r, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': roadName(r.slug), 'url': `${hubUrl}${r.slug}/` })) },
    ORG,
  ] };
  const hubBody = `
    ${betaHtml(esc)}
    <section class="rm-intro"><p>${esc(t('career.hubIntro'))}</p></section>
    <ul class="rm-hub-grid">${data.roads.map(r => `
      <li class="rm-hub-item">
        <a class="rm-hub-card" href="/roadmap/careers/${r.slug}/">
          <span class="rm-hub-name">${esc(roadName(r.slug))}</span>
          <span class="cr-hub-ladder">${r.stops.filter(s => s.job).map(s => esc(t(`career.job.${s.job}`))).join(' › ')}</span>
          <span class="rm-hub-meta">${esc(t('career.stops', { count: r.stops.filter(s => s.job).length }))}</span>
        </a>
      </li>`).join('')}
    </ul>
    <p class="rm-disclaimer">${esc(t('career.honest'))}</p>
    <p class="cs-back"><a href="/roadmap/">${esc(t('career.studyMaps'))}</a></p>`;
  fs.mkdirSync(path.join(ROOT, 'roadmap', 'careers'), { recursive: true });
  writeClean(path.join(ROOT, 'roadmap', 'careers', 'index.html'), buildStaticPageHtml({ url: hubUrl,
    title: t('career.hubTitle'), desc: t('career.hubDesc', { count: data.roads.length }), jsonLd: hubLd,
    h1: t('career.hubH1'), tagline: t('career.hubTagline', { count: data.roads.length }),
    bodyHtml: hubBody, containerClass: 'container-rm container-cr',
    breadcrumbHtml: `${crumbBase}${t('career.breadcrumb')}</nav>` }));
  urls.unshift(hubUrl);
  return { urls, roads: data.roads };
}
