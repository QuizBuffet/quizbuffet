// The detective puzzles page, called from build-seo.mjs (see "Detective puzzles" in CLAUDE.md).
// Reads data/detective/cases.json (ten original cases written for QuizBuffet), checks every case
// with scripts/lib/checkDetective.mjs (all possible answers tried against the clues: exactly one
// must fit, and it must be the marked choice; the build throws otherwise), and writes
// skills/detective/index.html: an indexable static page in the hub's navy and gold with the game
// box (#dt-app, drawn by the same homeHtml as the browser, buttons disabled until
// js/pages/detective/initDetective.js runs), how it works, case 1 in full with its answer and
// solution, where the cases come from, and a FAQ matching its FAQPage JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { DT } from '../js/data/detective.js';
import { homeHtml } from '../js/pages/detective/homeHtml.js';
import { sceneHtml } from '../js/pages/detective/sceneHtml.js';
import { solutionHtml } from '../js/pages/detective/solutionHtml.js';
import { checkDetective } from './lib/checkDetective.mjs';
import { FONTS } from './build-other-side.mjs';

export function buildDetectivePage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'detective')) throw new Error('a cert slug may never be "detective"');
  const cases = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/detective/cases.json'), 'utf8'));
  const count = checkDetective(cases);
  const url = `${SITE}${DT.PATH}`;
  const modified = [lastCommitDate('scripts/build-detective.mjs'), lastCommitDate('data/detective/cases.json'), lastCommitDate('scripts/lib/checkDetective.mjs')].sort().pop();
  const published = firstPublishDate('skills/detective', 'scripts/build-detective.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`dt.faq${i}q`), t(`dt.faq${i}a`)]);
  const sample = cases[0];
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('dt.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('dt.h1'))}</h1>
      <p class="mm-tagline">${esc(t('dt.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page dt-page">
      <div id="dt-app" class="mm-app dt-app" data-view="home">${homeHtml({ c: {}, h: {} }, cases, false)}
        <noscript><p class="mm-note">${esc(t('dt.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('dt.credit'))}</p>
      <section class="mm-sec" aria-labelledby="dt-how-h">
        <h2 id="dt-how-h">${esc(t('dt.howTitle'))}</h2>
        <ol class="mm-how">${[1, 2, 3, 4].map(i => `<li>${esc(t(`dt.how${i}`))}</li>`).join('')}</ol>
      </section>
      <section class="mm-sec dt-sample" aria-labelledby="dt-sample-h">
        <h2 id="dt-sample-h">${esc(t('dt.sampleTitle'))}</h2>
        <p>${esc(t('dt.sampleIntro'))}</p>
        <div class="dt-sample-box">
          <h3 class="dt-title" lang="en">${esc(t('dt.caseOf', { n: sample.id, total: count }))}: ${esc(sample.title)}</h3>
          ${sceneHtml(sample)}
          <p class="dt-q" lang="en">${esc(sample.q)}</p>
          <ol class="dt-choices" lang="en" type="A">${sample.choices.map(ch => `<li>${esc(ch)}</li>`).join('')}</ol>
          <details><summary>${esc(t('dt.showAnswer'))}</summary><p><b lang="en">${esc(sample.choices[sample.answer])}</b></p>${solutionHtml(sample)}</details>
        </div>
      </section>
      <section class="mm-sec" aria-labelledby="dt-about-h">
        <h2 id="dt-about-h">${esc(t('dt.aboutTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('dt.about1'))}</p>
        <p>${esc(t('dt.about2'))}</p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="dt-faq-h">
        <h2 id="dt-faq-h">${esc(t('dt.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('dt.otherLine'))} <a href="/skills/">${esc(t('dt.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('dt.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('dt.pageTitle'), 'description': t('dt.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills', 'detective'), { recursive: true });
  writeClean(path.join(ROOT, 'skills', 'detective', 'index.html'), buildStaticPageHtml({
    url, title: t('dt.pageTitle'), desc: t('dt.pageDesc'), jsonLd, h1: t('dt.h1'), tagline: t('dt.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub dt-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('dt.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/detective/initDetective.js"></script>',
  }));
  return { url, lastmod: modified, count };
}
