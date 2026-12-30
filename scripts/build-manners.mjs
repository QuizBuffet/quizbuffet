// The "Is this rude?" page, called from build-seo.mjs (see "Is this rude?" in CLAUDE.md). Checks
// every situation in data/manners/scenarios.json (the quotes themselves are checked against the
// 1922 text by scripts/check-manners-quotes.mjs, run by hand) and writes skills/manners/index.html:
// an indexable static page in the hub's navy and gold with the game box (#mn-app, drawn here by the
// same homeHtml the browser uses, Start disabled until js/pages/manners/initManners.js runs), how it
// works, five sample situations with their answers, where the answers come from, the credit line,
// and a FAQ matching its FAQPage JSON-LD. The book's author is named only in the credit line
// (trademark: never in the title, H1, URL, description or share text).
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { MN } from '../js/data/manners.js';
import { homeHtml } from '../js/pages/manners/homeHtml.js';
import { quoteHtml } from '../js/pages/manners/quoteHtml.js';
import { ansLabel } from '../js/pages/manners/ansLabel.js';
import { FONTS } from './build-other-side.mjs';

const SAMPLES = ['call-dinner', 'phone-movie', 'no-shake', 'baby-photos', 'line-call'];
const DASH = /[\u2013\u2014]|&mdash;|&ndash;/;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function loadScenarios(ROOT) {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/manners/scenarios.json'), 'utf8'));
  const seen = new Set();
  const fail = (s, why) => { throw new Error(`manners ${s.id || '?'}: ${why}`); };
  for (const s of list) {
    if (!ID.test(s.id || '') || seen.has(s.id)) fail(s, 'bad or repeated id');
    seen.add(s.id);
    if (!MN.ANSWERS.includes(s.a)) fail(s, 'answer must be r, f or d');
    if (!s.s || s.s.length < 30 || !s.why || s.why.length < 20) fail(s, 'situation or explanation too short');
    if (s.ch && (!MN.CHAPTERS[s.ch] || !s.q)) fail(s, 'quote needs one of the ten chapters');
    if (!s.ch && s.q) fail(s, 'quote without a chapter');
    if ([s.s, s.why, s.q, s.today].some(x => x && DASH.test(x))) fail(s, 'dash');
    if ([s.s, s.why, s.today].some(x => x && /Emily|Post\b/.test(x))) fail(s, 'the author is named only in the credit line');
  }
  if (list.length < MN.ROUND * 4) throw new Error('manners: too few situations');
  for (const id of SAMPLES) if (!seen.has(id)) throw new Error(`manners: sample ${id} missing`);
  return list;
}

export function buildMannersPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml }) {
  const list = loadScenarios(ROOT);
  const url = `${SITE}${MN.PATH}`;
  const modified = [lastCommitDate('scripts/build-manners.mjs'), lastCommitDate('data/manners/scenarios.json'), lastCommitDate('js/data/manners.js')].sort().pop();
  const published = firstPublishDate('skills/manners', 'scripts/build-manners.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`mn.faq${i}q`), t(`mn.faq${i}a`)]);
  const quoted = list.filter(s => s.ch).length;
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('mn.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('mn.h1'))}</h1>
      <p class="mm-tagline">${esc(t('mn.tagline'))}</p>
    </header>`;
  const samples = SAMPLES.map(id => list.find(s => s.id === id)).map(s => `
          <li><p class="mn-s" lang="en">${esc(s.s)}</p><details><summary>${esc(t('mn.showAnswer'))}</summary><p><b>${esc(t('mn.ourAnswer', { answer: ansLabel(s.a) }))}</b></p><p>${esc(s.why)}</p>${quoteHtml(s)}</details></li>`).join('');
  const body = `
    <div class="mm-page mn-page">
      <div id="mn-app" class="mm-app mn-app" data-view="home">${homeHtml({ best: 0, plays: 0 }, false)}
        <noscript><p class="mm-note">${esc(t('mn.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('mn.credit'))} <a href="${MN.SOURCE}" rel="noopener">${esc(t('mn.creditLink'))}</a></p>
      <section class="mm-sec" aria-labelledby="mn-how-h">
        <h2 id="mn-how-h">${esc(t('mn.howTitle'))}</h2>
        <ol class="mm-how"><li>${esc(t('mn.how1', { n: MN.ROUND, total: list.length }))}</li><li>${esc(t('mn.how2'))}</li><li>${esc(t('mn.how3'))}</li></ol>
      </section>
      <section class="mm-sec" aria-labelledby="mn-samples-h">
        <h2 id="mn-samples-h">${esc(t('mn.sampleTitle'))}</h2>
        <ol class="mm-samples">${samples}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="mn-src-h">
        <h2 id="mn-src-h">${esc(t('mn.srcTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('mn.src1'))}</p>
        <p>${esc(t('mn.src2'))}</p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="mn-faq-h">
        <h2 id="mn-faq-h">${esc(t('mn.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('mn.otherLine'))} <a href="/skills/">${esc(t('mn.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('mn.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('mn.pageTitle'), 'description': t('mn.pageDesc', { n: list.length }), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': 'Etiquette in Society, in Business, in Politics and at Home', 'datePublished': '1922', 'url': MN.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/manners'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/manners/index.html'), buildStaticPageHtml({
    url, title: t('mn.pageTitle'), desc: t('mn.pageDesc', { n: list.length }), jsonLd, h1: t('mn.h1'), tagline: t('mn.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub mn-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('mn.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/manners/initManners.js"></script>',
  }));
  return { url, lastmod: modified, count: list.length, quoted };
}
