// The map game page, called from build-seo.mjs (see "Map games" in CLAUDE.md). Checks the map data
// written by scripts/import-maps.mjs (50 states and DC; the 195 countries of
// scripts/lib/mapCountries.mjs, each on its region's map, the per-region counts the browser shows
// in MAPS.PER_REGION) and writes skills/maps/index.html: an indexable static page in the hub's navy
// and gold with the game box (#mp-app, drawn by the same homeHtml the browser uses, buttons disabled
// until js/pages/maps/initMaps.js runs), the Natural Earth credit and the border note, how it works,
// three sample shapes with their answers, the countries asked per region, a FAQ matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { MAPS } from '../js/data/maps.js';
import { homeHtml } from '../js/pages/maps/homeHtml.js';
import { seededRandom } from '../js/pages/daily/seededRandom.js';
import { UN_MEMBERS, UN_OBSERVERS } from './lib/mapCountries.mjs';
import { FONTS } from './build-other-side.mjs';

function loadData(ROOT) {
  const read = name => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/maps', `${name}.json`), 'utf8'));
  const us = read('us'), world = read('world');
  const fail = why => { throw new Error(`map game data: ${why}`); };
  const states = us.shapes.filter(s => s.id !== 'DC');
  if (us.shapes.length !== 51 || states.length !== MAPS.STATES || states.some(s => !s.n || !/^[A-Z]{2}$/.test(s.id))) fail('the US map must hold 50 named states and DC');
  const ids = Object.keys(world.countries).sort();
  const want = [...UN_MEMBERS, ...UN_OBSERVERS].sort();
  if (ids.length !== MAPS.COUNTRIES || ids.join() !== want.join()) fail('the asked countries differ from scripts/lib/mapCountries.mjs');
  for (const reg of MAPS.REGIONS) {
    const n = ids.filter(id => world.countries[id].r === reg).length;
    if (n !== MAPS.PER_REGION[reg]) fail(`${reg} has ${n} countries, MAPS.PER_REGION says ${MAPS.PER_REGION[reg]}`);
  }
  for (const id of ids) {
    const c = world.countries[id];
    if (!/^[A-Z]{2}$/.test(c.iso) || !c.n) fail(`${id} needs an ISO code and an English name`);
    if (!world.regions[c.r]?.shapes.some(s => s.id === id)) fail(`${id} is not on the ${c.r} map`);
  }
  for (const m of [us, ...Object.values(world.regions)]) for (const s of m.shapes) if (!s.c || s.b.length !== 4 || !s.d.startsWith('M')) fail(`shape ${s.id} is incomplete`);
  return { us, world };
}

// A shape alone, cropped to its box with a margin, for the static samples.
function shapeSvg(shape, label) {
  const [x0, y0, x1, y1] = shape.b;
  const pad = Math.max(x1 - x0, y1 - y0) * 0.08;
  return `<svg class="mp-sample-svg" role="img" aria-label="${label}" viewBox="${(x0 - pad).toFixed(1)} ${(y0 - pad).toFixed(1)} ${(x1 - x0 + 2 * pad).toFixed(1)} ${(y1 - y0 + 2 * pad).toFixed(1)}"><path d="${shape.d}"/></svg>`;
}

export function buildMapsPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'maps')) throw new Error('a cert slug may never be "maps"');
  const { us, world } = loadData(ROOT);
  const url = `${SITE}${MAPS.PATH}`;
  const modified = [lastCommitDate('scripts/build-maps.mjs'), lastCommitDate('data/maps'), lastCommitDate('js/data/maps.js')].sort().pop();
  const published = firstPublishDate('skills/maps', 'scripts/build-maps.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`mp.faq${i}q`), t(`mp.faq${i}a`)]);
  // Three samples, the same on every build until the data changes: a state, then two countries.
  const rand = seededRandom('maps-samples');
  const states = us.shapes.filter(s => s.id !== 'DC' && s.b[2] - s.b[0] > 60);
  const st = states[Math.floor(rand() * states.length)];
  const big = id => { const s = world.regions[world.countries[id].r].shapes.find(x => x.id === id); return s.b[2] - s.b[0] > 40; };
  const cids = Object.keys(world.countries).filter(big);
  const c1 = cids[Math.floor(rand() * cids.length)];
  let c2 = c1;
  while (world.countries[c2].r === world.countries[c1].r) c2 = cids[Math.floor(rand() * cids.length)];
  const samples = [
    { q: t('mp.sampleState'), a: st.n, svg: shapeSvg(st, esc(t('mp.sampleState'))) },
    ...[c1, c2].map(id => ({ q: t('mp.sampleCountry'), a: world.countries[id].n, svg: shapeSvg(world.regions[world.countries[id].r].shapes.find(s => s.id === id), esc(t('mp.sampleCountry'))) })),
  ];
  const lists = MAPS.REGIONS.map(reg => {
    const names = Object.values(world.countries).filter(c => c.r === reg).map(c => c.n).sort((a, b) => a.localeCompare(b, 'en'));
    return `<details class="mp-list"><summary>${esc(t(`mp.reg.${reg}`))} (${names.length})</summary><p>${names.map(esc).join(', ')}</p></details>`;
  }).join('');
  const stateNames = us.shapes.filter(s => s.id !== 'DC').map(s => s.n).sort((a, b) => a.localeCompare(b, 'en'));
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('mp.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('mp.h1'))}</h1>
      <p class="mm-tagline">${esc(t('mp.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page mp-page">
      <div id="mp-app" class="mm-app mp-app" data-view="home">${homeHtml({ plays: 0, best: {}, got: {} }, false)}
        <noscript><p class="mm-note">${esc(t('mp.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit"><a href="${MAPS.SOURCE}" rel="noopener">${esc(t('mp.credit'))}</a> ${esc(t('mp.borders'))}</p>
      <section class="mm-sec" aria-labelledby="mp-how-h">
        <h2 id="mp-how-h">${esc(t('mp.howTitle'))}</h2>
        <ol class="mm-how"><li>${esc(t('mp.how1', { n: MAPS.ROUND }))}</li><li>${esc(t('mp.how2'))}</li><li>${esc(t('mp.how3'))}</li><li>${esc(t('mp.how4', { n: MAPS.CHOICES }))}</li></ol>
      </section>
      <section class="mm-sec" aria-labelledby="mp-samples-h">
        <h2 id="mp-samples-h">${esc(t('mp.sampleTitle'))}</h2>
        <ol class="mm-samples mp-samples">${samples.map(s => `
          <li>${s.svg}<p>${esc(s.q)}</p><details><summary>${esc(t('mp.showAnswer'))}</summary><p><b>${esc(s.a)}</b></p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="mp-list-h">
        <h2 id="mp-list-h">${esc(t('mp.listTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('mp.listLead', { n: MAPS.COUNTRIES }))}</p>
        ${lists}
        <details class="mp-list"><summary>${esc(t('mp.statesList'))} (${stateNames.length})</summary><p>${stateNames.map(esc).join(', ')}</p></details>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="mp-faq-h">
        <h2 id="mp-faq-h">${esc(t('mp.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('mp.otherLine'))} <a href="/skills/">${esc(t('mp.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('mp.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('mp.pageTitle'), 'description': t('mp.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Dataset', 'name': 'Natural Earth', 'url': MAPS.SOURCE, 'license': 'https://www.naturalearthdata.com/about/terms-of-use/' } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/maps'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/maps', 'index.html'), buildStaticPageHtml({
    url, title: t('mp.pageTitle'), desc: t('mp.pageDesc'), jsonLd, h1: t('mp.h1'), tagline: t('mp.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub mp-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('mp.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/maps/initMaps.js"></script>',
  }));
  return { url, lastmod: modified, states: MAPS.STATES, countries: MAPS.COUNTRIES };
}
