// The periodic table game page, called from build-seo.mjs (see "Periodic table" in CLAUDE.md).
// Checks js/data/elements.js (118 elements in order, the layout of every one computed and unique,
// a weight or a mass number on each) and writes skills/periodic-table/index.html: an indexable
// static page in the Other Side hub's navy and gold, with the game box (#pt-app, drawn by the same
// homeHtml the browser uses, buttons disabled until js/pages/periodicTable/initPeriodicTable.js
// runs, so it reads with JS off and the first draw moves nothing), how it works, sample questions
// with their answers, notes on the data, every element in a table, a FAQ that matches its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { PT } from '../js/data/periodicTable.js';
import { ELEMENTS } from '../js/data/elements.js';
import { homeHtml } from '../js/pages/periodicTable/homeHtml.js';
import { layoutOf } from '../js/pages/periodicTable/layoutOf.js';
import { makeRound } from '../js/pages/periodicTable/makeRound.js';
import { promptHtml } from '../js/pages/periodicTable/promptHtml.js';
import { choiceText } from '../js/pages/periodicTable/choiceText.js';
import { weightText } from '../js/pages/periodicTable/weightText.js';
import { stateText } from '../js/pages/periodicTable/stateText.js';
import { seededRandom } from '../js/pages/daily/seededRandom.js';
import { FONTS } from './build-other-side.mjs';

const CATS = ['nonmetal', 'noble-gas', 'alkali-metal', 'alkaline-earth-metal', 'metalloid', 'halogen', 'post-transition-metal', 'transition-metal', 'lanthanide', 'actinide'];

function checkElements() {
  if (ELEMENTS.length !== 118) throw new Error(`periodic table: ${ELEMENTS.length} elements`);
  const cells = new Set(), syms = new Set(), names = new Set(), blocks = { s: 0, p: 0, d: 0, f: 0 };
  ELEMENTS.forEach((el, i) => {
    const fail = why => { throw new Error(`periodic table element ${i + 1}: ${why}`); };
    if (el.z !== i + 1) fail('out of order');
    if (!/^[A-Z][a-z]?$/.test(el.s) || syms.has(el.s)) fail('bad or repeated symbol');
    if (!/^[A-Z][a-z]+$/.test(el.n) || names.has(el.n)) fail('bad or repeated name');
    if (!['solid', 'liquid', 'gas'].includes(el.st) || !CATS.includes(el.c)) fail('bad state or category');
    if (!(el.y === 0 || (el.y >= 1600 && el.y <= 2026))) fail('bad year');
    if (!!el.w === !!el.m || (el.w && !/^\d+\.\d+$/.test(el.w)) || (el.m && !(el.m > el.z))) fail('needs a weight or a mass number, not both');
    const l = layoutOf(el.z), key = `${l.row},${l.col}`;
    if (cells.has(key)) fail('two elements in one cell');
    cells.add(key); syms.add(el.s); names.add(el.n); blocks[l.b] += 1;
  });
  if (blocks.s !== 14 || blocks.p !== 36 || blocks.d !== 40 || blocks.f !== 28) throw new Error(`periodic table: blocks ${JSON.stringify(blocks)}`);
}

export function buildPeriodicTablePage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'periodic-table')) throw new Error('a cert slug may never be "periodic-table"');
  checkElements();
  const url = `${SITE}${PT.PATH}`;
  const modified = [lastCommitDate('scripts/build-periodic-table.mjs'), lastCommitDate('js/data/elements.js'), lastCommitDate('js/data/periodicTable.js')].sort().pop();
  const published = firstPublishDate('skills/periodic-table', 'scripts/build-periodic-table.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`pt.faq${i}q`), t(`pt.faq${i}a`)]);
  const samples = makeRound('mix', PT.STEPS[1], seededRandom('periodic-table-samples')).slice(0, 5);
  const store = { step: 1, plays: 0, best: {} };
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('pt.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('pt.h1'))}</h1>
      <p class="mm-tagline">${esc(t('pt.tagline'))}</p>
    </header>`;
  const sampleAnswer = q => {
    const el = ELEMENTS[q.z - 1];
    return q.kind === 'find' ? t('pt.sampleFind', { name: el.n, g: layoutOf(q.z).g, p: layoutOf(q.z).p }) : choiceText(q.kind, q.z);
  };
  const rows = ELEMENTS.map(el => {
    const l = layoutOf(el.z);
    return `<tr><td>${el.z}</td><td translate="no">${esc(el.s)}</td><td>${esc(el.n)}</td><td>${esc(weightText(el))}</td><td>${esc(stateText(el))}</td><td>${l.g || ''}</td><td>${l.p}</td><td>${l.b}</td><td>${el.y || esc(t('pt.ancient'))}</td></tr>`;
  }).join('');
  const th = ['pt.f.number', 'pt.f.symbol', 'pt.f.name', 'pt.f.weight', 'pt.f.state', 'pt.f.group', 'pt.f.period', 'pt.f.block', 'pt.f.year'].map(k => `<th scope="col">${esc(t(k))}</th>`).join('');
  const body = `
    <div class="mm-page pt-page">
      <div id="pt-app" class="mm-app pt-app" data-view="home">${homeHtml(store, false)}
        <noscript><p class="mm-note">${esc(t('pt.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('pt.credit'))} <a href="${PT.PUBCHEM}" rel="noopener">${esc(t('pt.creditPubchem'))}</a> · <a href="${PT.CIAAW}" rel="noopener">${esc(t('pt.creditCiaaw'))}</a></p>
      <section class="mm-sec" aria-labelledby="pt-how-h">
        <h2 id="pt-how-h">${esc(t('pt.howTitle'))}</h2>
        <ol class="mm-how">
          <li>${esc(t('pt.how1', { n: PT.ROUND }))}</li>
          <li>${esc(t('pt.how2', { a: PT.STEPS[0], b: PT.STEPS[1], c: PT.STEPS[2], pass: PT.PASS, n: PT.ROUND }))}</li>
          <li>${esc(t('pt.how3'))}</li>
          <li>${esc(t('pt.how4'))}</li>
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="pt-samples-h">
        <h2 id="pt-samples-h">${esc(t('pt.sampleTitle'))}</h2>
        <ol class="mm-samples">${samples.map(q => `
          <li><p class="mm-lab">${esc(t(`pt.mode.${q.kind}`))}</p>${promptHtml(q)}${q.ch ? `<p>${q.ch.map(z => esc(choiceText(q.kind, z))).join(' / ')}</p>` : ''}<details><summary>${esc(t('pt.showAnswer'))}</summary><p><b>${esc(sampleAnswer(q))}</b></p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="pt-data-h">
        <h2 id="pt-data-h">${esc(t('pt.dataTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('pt.data1'))}</p>
        <p>${esc(t('pt.data2'))}</p>
        <p>${esc(t('pt.data3', { from: PT.PREDICTED_FROM }))}</p>
        <p>${esc(t('pt.data4'))}</p>
      </section>
      <section class="mm-sec" aria-labelledby="pt-list-h">
        <h2 id="pt-list-h">${esc(t('pt.listTitle', { n: ELEMENTS.length }))}</h2>
        <details class="pt-list"><summary>${esc(t('pt.listShow'))}</summary><div class="pt-tscroll" tabindex="0"><table><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table></div></details>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="pt-faq-h">
        <h2 id="pt-faq-h">${esc(t('pt.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('pt.otherLine'))} <a href="/skills/">${esc(t('pt.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('pt.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('pt.pageTitle'), 'description': t('pt.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': [
        { '@type': 'Dataset', 'name': 'PubChem Periodic Table', 'publisher': { '@type': 'Organization', 'name': 'National Library of Medicine' }, 'url': PT.PUBCHEM },
        { '@type': 'Dataset', 'name': 'Abridged Standard Atomic Weights 2024', 'publisher': { '@type': 'Organization', 'name': 'IUPAC Commission on Isotopic Abundances and Atomic Weights' }, 'url': PT.CIAAW }] },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/periodic-table'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/periodic-table/index.html'), buildStaticPageHtml({
    url, title: t('pt.pageTitle'), desc: t('pt.pageDesc'), jsonLd, h1: t('pt.h1'), tagline: t('pt.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub pt-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('pt.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/periodicTable/initPeriodicTable.js"></script>',
  }));
  return { url, lastmod: modified, count: ELEMENTS.length };
}
