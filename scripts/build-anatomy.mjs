// The anatomy game page, called from build-seo.mjs (see "Anatomy" in CLAUDE.md). Checks the
// plates in js/data/anatomy.js (every spot inside the drawing, enough parts for four choices, our
// cleaned picture in icons/anatomy/, a modern name for every part) and writes skills/anatomy/index.html:
// an indexable static page with the home view (drawn by the same homeHtml as the browser, buttons
// disabled until js/pages/anatomy/initAnatomy.js runs), the credit, how it works, every drawing
// with its 1918 figure number and caption, sample Name it questions with answers, and a FAQ
// matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { ANATOMY } from '../js/data/anatomy.js';
import { homeHtml } from '../js/pages/anatomy/homeHtml.js';
import { figHtml } from '../js/pages/anatomy/figHtml.js';
import { seededRandom } from '../js/pages/daily/seededRandom.js';
import { FONTS } from './build-other-side.mjs';

const SAMPLES = 3;

function checkPlates(ROOT) {
  const ids = new Set();
  for (const p of ANATOMY.PLATES) {
    const where = `anatomy plate ${p.id}`;
    if (ids.has(p.id)) throw new Error(`${where}: id used twice`);
    ids.add(p.id);
    if (!(p.fig > 0) || !p.caption || !p.file || !p.licence || !(p.w > 0) || !(p.h > 0)) throw new Error(`${where}: missing fig, caption, file, licence or size`);
    if (!fs.existsSync(path.join(ROOT, 'icons/anatomy', `${p.id}.webp`))) throw new Error(`${where}: no icons/anatomy/${p.id}.webp`);
    if (t(`an.plate.${p.id}`) === `an.plate.${p.id}`) throw new Error(`${where}: no an.plate.${p.id} string`);
    const spots = Object.entries(p.spots);
    if (spots.length < ANATOMY.CHOICES) throw new Error(`${where}: fewer than ${ANATOMY.CHOICES} parts`);
    for (const [id, [x, y]] of spots) {
      if (!(x > 0 && x < 1 && y > 0 && y < 1)) throw new Error(`${where}: ${id} is outside the drawing`);
      if (!ANATOMY.NAMES[id]) throw new Error(`${where}: no name for ${id}`);
    }
  }
  if (!ids.has(ANATOMY.START)) throw new Error('anatomy: START is not a plate');
}

export function buildAnatomyPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'anatomy')) throw new Error('a cert slug may never be "anatomy"');
  checkPlates(ROOT);
  const url = `${SITE}${ANATOMY.PATH}`;
  const modified = [lastCommitDate('scripts/build-anatomy.mjs'), lastCommitDate('js/data/anatomy.js'), lastCommitDate('icons/anatomy')].sort().pop();
  const published = firstPublishDate('skills/anatomy', 'scripts/build-anatomy.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`an.faq${i}q`), t(`an.faq${i}a`)]);
  const parts = ANATOMY.PLATES.reduce((s, p) => s + Object.keys(p.spots).length, 0);
  // a few Name it samples, the same on every build until the plates change
  const rand = seededRandom('anatomy-samples');
  const samples = ANATOMY.PLATES.slice(0, SAMPLES).map(p => {
    const ids = Object.keys(p.spots);
    const id = ids[Math.floor(rand() * ids.length)];
    return { p, id };
  });
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('an.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('an.h1'))}</h1>
      <p class="mm-tagline">${esc(t('an.tagline'))}</p>
    </header>`;
  const plates = ANATOMY.PLATES.map(p => `
          <li><b>${esc(t(`an.plate.${p.id}`))}</b>. ${esc(t('an.figLine', { n: p.fig, caption: p.caption }))} <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}" rel="noopener">${esc(t('an.commons'))}</a><br><span class="an-plist">${esc(t('an.partsList', { list: Object.keys(p.spots).map(id => ANATOMY.NAMES[id]).join(', ') }))}</span></li>`).join('');
  const body = `
    <div class="mm-page an-page">
      <div id="an-app" class="mm-app an-app" data-view="home">${homeHtml({ best: {}, plays: 0 }, false)}
        <noscript><p class="mm-note">${esc(t('an.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('an.credit'))} <a href="${ANATOMY.SOURCE}" rel="noopener">${esc(t('an.creditLink'))}</a></p>
      <section class="mm-sec" aria-labelledby="an-how-h">
        <h2 id="an-how-h">${esc(t('an.howTitle'))}</h2>
        <ol class="mm-how"><li>${esc(t('an.how1'))}</li><li>${esc(t('an.how2'))}</li><li>${esc(t('an.how3'))}</li></ol>
      </section>
      <section class="mm-sec" aria-labelledby="an-samples-h">
        <h2 id="an-samples-h">${esc(t('an.sampleTitle'))}</h2>
        <ol class="mm-samples an-samples">${samples.map(({ p, id }) => `
          <li><p class="mm-lab">${esc(t(`an.plate.${p.id}`))}</p><p>${esc(t('an.namePrompt'))}</p>${figHtml(p, [{ x: p.spots[id][0], y: p.spots[id][1], kind: 'ask', label: '' }], { lazy: true })}<details><summary>${esc(t('an.showAnswer'))}</summary><p><b>${esc(ANATOMY.NAMES[id])}</b></p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="an-plates-h">
        <h2 id="an-plates-h">${esc(t('an.platesAbout'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('an.platesLead', { n: ANATOMY.PLATES.length, parts }))}</p>
        <ul class="mm-how an-src">${plates}
        </ul>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="an-faq-h">
        <h2 id="an-faq-h">${esc(t('an.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('an.otherLine'))} <a href="/skills/">${esc(t('an.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('an.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('an.pageTitle'), 'description': t('an.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': 'Anatomy of the Human Body', 'author': { '@type': 'Person', 'name': 'Henry Gray' }, 'bookEdition': '20th edition, revised by Warren H. Lewis', 'datePublished': '1918', 'url': ANATOMY.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/anatomy'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/anatomy', 'index.html'), buildStaticPageHtml({
    url, title: t('an.pageTitle'), desc: t('an.pageDesc'), jsonLd, h1: t('an.h1'), tagline: t('an.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub an-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('an.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/anatomy/initAnatomy.js"></script>',
  }));
  return { url, lastmod: modified, plates: ANATOMY.PLATES.length, parts };
}
