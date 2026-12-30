// The mental math page, called from build-seo.mjs with its helpers (see "Mental math" in
// CLAUDE.md). Writes mental-math/index.html (owner 2026-12-30: its own address, linked from the
// Other Side hub): an indexable static page in the hub's navy and gold, with the game box
// (#mm-app, drawn here by the same homeHtml the browser uses, buttons disabled until
// js/pages/mentalMath/initMentalMath.js runs), how the challenge works, where the problems come
// from, five sample problems with their answers worked out, a FAQ that matches its FAQPage
// JSON-LD. Every problem in data/mental-math/ray.json is checked (checkRayProblem): the build
// throws on one whose answer is not a whole number or that uses a number its text does not show.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { MM } from '../js/data/mentalMath.js';
import { homeHtml } from '../js/pages/mentalMath/homeHtml.js';
import { evalExpr } from '../js/pages/mentalMath/evalExpr.js';
import { exprText } from '../js/pages/mentalMath/exprText.js';
import { roman } from '../js/pages/mentalMath/roman.js';
import { checkProblem } from './lib/checkRayProblem.mjs';
import { FONTS } from './build-other-side.mjs';

// Five sample problems shown on the static page: [lesson, index in that lesson].
const SAMPLES = [[1, 3], [9, 2], [12, 0], [14, 10], [16, 9]];

export function buildMentalMathPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'mental-math')) throw new Error('a cert slug may never be "mental-math"');
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/mental-math/ray.json'), 'utf8'));
  let count = 0;
  for (const ls of data.lessons) for (const [q, x] of ls.p) {
    const err = checkProblem(q, x);
    if (err) throw new Error(`mental math lesson ${ls.l}: ${err}: ${q}`);
    count += 1;
  }
  const url = `${SITE}${MM.PATH}`;
  const modified = [lastCommitDate('scripts/build-mental-math.mjs'), lastCommitDate('data/mental-math/ray.json'), lastCommitDate('js/data/mentalMath.js')].sort().pop();
  const published = firstPublishDate('mental-math', 'scripts/build-mental-math.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`mm.faq${i}q`), t(`mm.faq${i}a`)]);
  const samples = SAMPLES.map(([l, i]) => {
    const ls = data.lessons.find(x => x.l === l);
    const p = ls && ls.p[i];
    if (!p) throw new Error(`mental math sample ${l}.${i} is missing`);
    return { l, q: p[0], x: p[1], u: p[2] };
  });
  const home = homeHtml({ ready: false, best: 0, bestRight: 0, bd: {}, streak: { n: 0, today: false }, daily: null, dateText: '' });
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('mm.kicker'))}</p>
      <h1 class="mm-title">${esc(t('mm.h1'))}</h1>
      <p class="mm-tagline">${esc(t('mm.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page">
      <div id="mm-app" class="mm-app" data-view="home">${home}
        <noscript><p class="mm-note">${esc(t('mm.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('mm.credit'))} <a href="${MM.SOURCE}" rel="noopener">${esc(t('mm.creditLink'))}</a></p>
      <section class="mm-sec" aria-labelledby="mm-how-h">
        <h2 id="mm-how-h">${esc(t('mm.howTitle'))}</h2>
        <ol class="mm-how">${[1, 2, 3, 4].map(i => `<li>${esc(t(`mm.how${i}`))}</li>`).join('')}</ol>
      </section>
      <section class="mm-sec" aria-labelledby="mm-samples-h">
        <h2 id="mm-samples-h">${esc(t('mm.sampleTitle'))}</h2>
        <p>${esc(t('mm.sampleIntro'))}</p>
        <ol class="mm-samples">${samples.map(s => `
          <li><p class="mm-lab">${esc(t('mm.lessonName', { n: roman(s.l) }))}</p><p>${esc(s.q)}</p><details><summary>${esc(t('mm.showAnswer'))}</summary><p><b>${evalExpr(s.x).toLocaleString('en-US')}${s.u ? ` ${esc(s.u)}` : ''}</b> (${esc(exprText(s.x))})</p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="mm-book-h">
        <h2 id="mm-book-h">${esc(t('mm.bookTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('mm.book1'))}</p>
        <p>${esc(t('mm.book2'))}</p>
        <p><a href="${MM.SOURCE}" target="_blank" rel="noopener">${esc(t('mm.bookLink'))}</a></p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="mm-faq-h">
        <h2 id="mm-faq-h">${esc(t('mm.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('mm.otherLine'))} <a href="/skills/">${esc(t('mm.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('mm.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('mm.pageTitle'), 'description': t('mm.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': "Ray's New Intellectual Arithmetic", 'author': { '@type': 'Person', 'name': 'Joseph Ray' }, 'datePublished': '1877', 'url': MM.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'mental-math'), { recursive: true });
  writeClean(path.join(ROOT, 'mental-math', 'index.html'), buildStaticPageHtml({
    url, title: t('mm.pageTitle'), desc: t('mm.pageDesc'), jsonLd, h1: t('mm.h1'), tagline: t('mm.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('mm.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/mentalMath/initMentalMath.js"></script>',
  }));
  return { url, lastmod: modified, count };
}
