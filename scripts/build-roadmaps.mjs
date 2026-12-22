// Generates the Roadmaps section, called from build-seo.mjs with its helpers:
//   roadmap/index.html          hub: every path as a card with its test count and a mini preview
//   roadmap/<path>/index.html   one path: the flowchart (levels as rows, tests as cards) and
//                               the same steps as a plain ordered list below it
//   js/data/roadmapPaths.js     GENERATED slug + test count per path, for the left side tab
// Paths come from data/roadmaps.json. Each node is a live cert (linked, with its question count)
// or a coming-soon cert (unlinked). A node whose slug is neither is skipped with a warning, so a
// cert being scaffolded (removed from coming-soon.json, not yet live) never breaks the build.
// Every visible string is an i18n key (roadmap.*). The chart is real HTML inside #seo-static, so
// it reads with JS off; js/pages/roadmap/initRoadmap.js adds connectors, motion and progress.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { buildCareerPages, roadName } from './build-careers.mjs';

export const LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'];

export function loadRoadmaps(ROOT) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'roadmaps.json'), 'utf8'));
}

// Path name for display in a list (es/fr names are written to sit inside a sentence, lowercase).
export function pathName(slug, lang = 'en') {
  const s = t(`roadmap.path.${slug}.name`, {}, lang);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// cert slug -> [path slug, ...], for the "Roadmaps with this test" line on cert pages.
export function pathsByCert(roadmaps) {
  const map = new Map();
  for (const p of roadmaps) for (const n of p.nodes) map.set(n.cert, [...(map.get(n.cert) || []), p.slug]);
  return map;
}

function resolvePath(p, bySlug, soonBySlug, perCert) {
  const nodes = [];
  for (const n of p.nodes) {
    const live = bySlug.get(n.cert);
    const soon = !live && soonBySlug.get(n.cert);
    if (!live && !soon) { console.warn(`  ! roadmap ${p.slug}: ${n.cert} is neither live nor coming soon, skipped`); continue; }
    const c = live || soon;
    nodes.push({ ...n, live: !!live, name: c.name, code: c.code, lang: c.lang || 'en',
      count: live ? (perCert[n.cert] || 0) : 0, domains: live ? live.domains.map(d => d.slug) : [] });
  }
  const kept = new Set(nodes.map(n => n.cert));
  for (const n of nodes) n.next = (n.next || []).filter(s => kept.has(s));
  const start = nodes.find(n => n.cert === p.start && n.live) ? p.start : '';
  return { slug: p.slug, start, nodes };
}

const langAttr = n => (n.lang && n.lang !== 'en' ? ` lang="${n.lang}"` : '');

function nodeHtml(n, i, start, esc) {
  const isStart = n.cert === start;
  const cls = `rm-node${n.live ? '' : ' rm-soon'}${isStart ? ' rm-start' : ''}`;
  const data = ` data-slug="${n.cert}"${n.next.length ? ` data-next="${n.next.join(' ')}"` : ''}${n.live ? ` data-domains="${n.domains.join(' ')}" data-total="${n.count}"` : ''}`;
  const inner = `${isStart ? `<span class="rm-badge">${t('roadmap.startHere')}</span>` : ''}
          <span class="rm-name"${langAttr(n)}>${esc(n.name)}</span>
          <span class="rm-code" translate="no">${esc(n.code)}</span>
          <span class="rm-count">${n.live ? t('roadmap.questions', { count: n.count.toLocaleString('en-US') }) : t('roadmap.soon')}</span>`;
  const card = n.live
    ? `<a class="rm-card" href="/${n.cert}/">${inner}</a>`
    : `<div class="rm-card">${inner}</div>`;
  return `
        <li class="${cls}"${data} style="--i:${i}">
          ${card}
        </li>`;
}

function chartHtml(rp, esc) {
  const rows = LEVELS.map(level => [level, rp.nodes.filter(n => n.level === level)]).filter(([, ns]) => ns.length);
  return `
    <div class="rm-chart" data-rm-chart role="group" aria-label="${esc(t('roadmap.chartLabel', { name: t(`roadmap.path.${rp.slug}.name`) }))}">
      <svg class="rm-lines" aria-hidden="true" focusable="false"></svg>${rows.map(([level, ns], r) => `
      <section class="rm-level" data-level="${level}" style="--r:${r}">
        <h2 class="rm-level-title">${t(`roadmap.level.${level}`)}</h2>
        <ul class="rm-row">${ns.map((n, i) => nodeHtml(n, i, rp.start, esc)).join('')}
        </ul>
      </section>`).join('')}
    </div>`;
}

function stepsHtml(rp, esc) {
  const names = new Map(rp.nodes.map(n => [n.cert, n]));
  const ordered = LEVELS.flatMap(level => rp.nodes.filter(n => n.level === level));
  const hasNotes = ordered.some(n => n.note);
  return `
    <section class="rm-steps">
      <h2>${t('roadmap.stepsTitle')}</h2>
      <ol class="rm-step-list">${ordered.map(n => `
        <li class="rm-step">
          <p class="rm-step-head">${n.live ? `<a href="/${n.cert}/"${langAttr(n)}>${esc(n.name)}</a>` : `<span${langAttr(n)}>${esc(n.name)}</span>`} <span class="rm-step-meta">(<span translate="no">${esc(n.code)}</span>) · ${t(`roadmap.level.${n.level}`)} · ${n.live ? t('roadmap.questions', { count: n.count.toLocaleString('en-US') }) : t('roadmap.soon')}</span></p>${n.note ? `
          <p class="rm-step-note">${esc(t(`roadmap.note.${n.note}`))}</p>` : ''}${n.next.length ? `
          <p class="rm-step-next">${t('roadmap.leadsTo', { list: n.next.map(s => `<span${langAttr(names.get(s))}>${esc(names.get(s).name)}</span>`).join(', ') })}</p>` : ''}
        </li>`).join('')}
      </ol>
      <p class="rm-disclaimer">${esc(t('roadmap.disclaimer'))}</p>${hasNotes ? `
      <p class="rm-disclaimer">${esc(t('roadmap.notesChecked'))}</p>` : ''}
    </section>`;
}

// Small static picture of a path: one column of dots per level, joined by a line.
function miniSvg(rp) {
  const cols = LEVELS.map(level => rp.nodes.filter(n => n.level === level)).filter(ns => ns.length);
  const W = 132, H = 52, step = cols.length > 1 ? (W - 24) / (cols.length - 1) : 0;
  const xs = cols.map((_, i) => (cols.length > 1 ? 12 + i * step : W / 2));
  const dots = cols.map((ns, i) => {
    const shown = ns.slice(0, 5);
    const top = H / 2 - ((shown.length - 1) * 9) / 2;
    return shown.map((n, j) => `<circle class="rm-mini-dot${n.live ? '' : ' rm-mini-soon'}" cx="${xs[i].toFixed(1)}" cy="${(top + j * 9).toFixed(1)}" r="3.4" style="--i:${i}"/>`).join('');
  }).join('');
  const line = xs.length > 1 ? `<path class="rm-mini-line" pathLength="1" d="M${xs.map(x => `${x.toFixed(1)} ${H / 2}`).join(' L')}"/>` : '';
  return `<svg class="rm-mini" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">${line}${dots}</svg>`;
}

function crumbs(SITE, items) {
  return { '@type': 'BreadcrumbList', 'itemListElement': items.map(([name, item], i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': name, 'item': item })) };
}

export function buildRoadmapPages({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, certifications, comingSoon, perCert }) {
  const roadmaps = loadRoadmaps(ROOT);
  const bySlug = new Map(certifications.map(c => [c.slug, c]));
  const soonBySlug = new Map(comingSoon.map(c => [c.slug, c]));
  const resolved = roadmaps.map(p => resolvePath(p, bySlug, soonBySlug, perCert));
  const missing = certifications.filter(c => !resolved.some(rp => rp.nodes.some(n => n.cert === c.slug)));
  if (missing.length) console.warn(`  ! live certs in no roadmap path: ${missing.map(c => c.slug).join(', ')}`);
  const hubUrl = `${SITE}/roadmap/`;
  const crumbHub = `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> `;
  const script = '<script type="module" src="/js/pages/roadmap/initRoadmap.js"></script>';
  const urls = [];
  // Career roads (beta): roadmap/careers/, see build-careers.mjs.
  const careers = buildCareerPages({ ROOT, SITE, ORG, esc, buildStaticPageHtml, writeClean, bySlug, soonBySlug, pathSlugs: roadmaps.map(p => p.slug) });
  const roadByPath = new Map(careers.roads.map(r => [r.path, r.slug]));

  for (const rp of resolved) {
    const url = `${hubUrl}${rp.slug}/`;
    const name = t(`roadmap.path.${rp.slug}.name`);
    const live = rp.nodes.filter(n => n.live);
    const others = resolved.filter(o => o.slug !== rp.slug);
    const jsonLd = { '@context': 'https://schema.org', '@graph': [
      crumbs(SITE, [[t('common.home'), `${SITE}/`], [t('roadmap.breadcrumb'), hubUrl], [name, url]]),
      { '@type': 'ItemList', 'name': t('roadmap.pathH1', { name }), 'numberOfItems': live.length,
        'itemListElement': live.map((n, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': n.name, 'url': `${SITE}/${n.cert}/` })) },
      ORG,
    ] };
    const body = `
    <section class="rm-intro">
      <p>${esc(t(`roadmap.path.${rp.slug}.intro`))}</p>
      <p class="rm-meta">${t('roadmap.pathCount', { count: rp.nodes.length })} · ${t('roadmap.pathLive', { count: live.length })}</p>${roadByPath.has(rp.slug) ? `
      <p class="cr-see">${esc(t('career.seeRoad', { link: '\u0000' })).replace('\u0000', `<a href="/roadmap/careers/${roadByPath.get(rp.slug)}/">${esc(t('career.h1', { name: roadName(roadByPath.get(rp.slug)) }))}</a>`)} <span class="cr-beta">${esc(t('career.beta'))}</span></p>` : ''}${rp.slug === 'it-support-and-networking' ? `
      <p class="cert-subnet">${t('snt.certLine')} <a href="/subnetting/">${t('snt.certLink')}</a></p>` : ''}
    </section>${chartHtml(rp, esc)}${stepsHtml(rp, esc)}
    <section class="rm-others">
      <h2>${t('roadmap.otherPaths')}</h2>
      <ul class="rm-other-list">${others.map(o => `<li><a href="/roadmap/${o.slug}/">${esc(t(`roadmap.path.${o.slug}.name`))}</a></li>`).join('')}</ul>
      <p class="cs-back"><a href="/roadmap/">${t('roadmap.allPaths')}</a></p>
    </section>`;
    const dir = path.join(ROOT, 'roadmap', rp.slug);
    fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), buildStaticPageHtml({ url,
      title: t('roadmap.pathTitle', { name }), desc: t(`roadmap.path.${rp.slug}.desc`), jsonLd,
      h1: t('roadmap.pathH1', { name }), tagline: '', bodyHtml: body, afterScripts: script, containerClass: 'container-rm',
      breadcrumbHtml: `${crumbHub}<a href="/roadmap/">${t('roadmap.breadcrumb')}</a> <span aria-hidden="true">›</span> ${esc(name)}</nav>` }));
    urls.push(url);
  }

  const total = new Set(resolved.flatMap(rp => rp.nodes.map(n => n.cert))).size;
  const hubLd = { '@context': 'https://schema.org', '@graph': [
    crumbs(SITE, [[t('common.home'), `${SITE}/`], [t('roadmap.breadcrumb'), hubUrl]]),
    { '@type': 'ItemList', 'name': t('roadmap.hubH1'), 'numberOfItems': resolved.length,
      'itemListElement': resolved.map((rp, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': t(`roadmap.path.${rp.slug}.name`), 'url': `${hubUrl}${rp.slug}/` })) },
    ORG,
  ] };
  const hubBody = `
    <section class="rm-intro"><p>${esc(t('roadmap.hubIntro'))}</p></section>
    <ul class="rm-hub-grid" data-rm-hub>${resolved.map((rp, i) => `
      <li class="rm-hub-item" style="--i:${i}">
        <a class="rm-hub-card" href="/roadmap/${rp.slug}/">
          <span class="rm-hub-name">${esc(t(`roadmap.path.${rp.slug}.name`))}</span>
          ${miniSvg(rp)}
          <span class="rm-hub-desc">${esc(t(`roadmap.path.${rp.slug}.desc`))}</span>
          <span class="rm-hub-meta">${t('roadmap.pathCount', { count: rp.nodes.length })} · ${t('roadmap.pathLive', { count: rp.nodes.filter(n => n.live).length })}</span>
        </a>
      </li>`).join('')}
    </ul>
    <section class="cr-hub-section">
      <h2>${esc(t('career.hubSection'))} <span class="cr-beta">${esc(t('career.beta'))}</span></h2>
      <p>${esc(t('career.hubSectionIntro'))}</p>
      <ul class="rm-other-list">${careers.roads.map(r => `<li><a href="/roadmap/careers/${r.slug}/">${esc(roadName(r.slug))}</a></li>`).join('')}</ul>
      <p><a href="/roadmap/careers/">${esc(t('career.allRoads'))}</a></p>
    </section>
    <p class="cs-back"><a href="/">${t('common.backToAllCerts')}</a></p>`;
  fs.mkdirSync(path.join(ROOT, 'roadmap'), { recursive: true });
  writeClean(path.join(ROOT, 'roadmap', 'index.html'), buildStaticPageHtml({ url: hubUrl,
    title: t('roadmap.hubTitle'), desc: t('roadmap.hubDesc', { paths: resolved.length }), jsonLd: hubLd,
    h1: t('roadmap.hubH1'), tagline: t('roadmap.hubTagline', { paths: resolved.length, tests: total }),
    bodyHtml: hubBody, afterScripts: script, containerClass: 'container-rm',
    breadcrumbHtml: `${crumbHub}${t('roadmap.breadcrumb')}</nav>` }));
  urls.unshift(hubUrl);
  urls.push(...careers.urls);

  fs.writeFileSync(path.join(ROOT, 'js', 'data', 'roadmapPaths.js'),
    `// GENERATED by scripts/build-roadmaps.mjs from data/roadmaps.json: path slug and test count, for the left side tab.\nexport const ROADMAP_PATHS = ${JSON.stringify(resolved.map(rp => ({ slug: rp.slug, count: rp.nodes.length })))};\n`);
  return urls;
}
