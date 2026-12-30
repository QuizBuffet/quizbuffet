// The piano note reading page (/skills/piano/), called from build-seo.mjs (see "Piano note reading"
// in CLAUDE.md). Checks the music facts (scripts/lib/checkPiano.mjs), then writes
// skills/piano/index.html: an indexable static page in the hub's navy and gold with the game box
// (#pn-app, drawn here by the same homeHtml the browser uses, buttons disabled until
// js/pages/piano/initPiano.js runs), how it works, six sample notes with their answers (staves
// drawn in code by staffSvg), Beyer's order of the 15 steps with the page of the Peters edition,
// the credit and a FAQ that matches its FAQPage JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { PN } from '../js/data/piano.js';
import { homeHtml } from '../js/pages/piano/homeHtml.js';
import { staffSvg } from '../js/pages/piano/staffSvg.js';
import { noteName } from '../js/pages/piano/noteName.js';
import { posText } from '../js/pages/piano/posText.js';
import { checkPiano } from './lib/checkPiano.mjs';
import { FONTS } from './build-other-side.mjs';

const SAMPLES = [[{ p: 'C4', staff: 'treble' }, 'treble'], [{ p: 'G4', staff: 'treble' }, 'treble'], [{ p: 'A5', staff: 'treble' }, 'treble'], [{ p: 'F3', staff: 'bass' }, 'bass'], [{ p: 'C4', staff: 'bass' }, 'bass'], [{ p: 'Fs4', staff: 'treble' }, 'grand']];

export function buildPianoPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'skills')) throw new Error('a cert slug may never be "skills"');
  checkPiano();
  const url = `${SITE}${PN.PATH}`;
  const modified = [lastCommitDate('scripts/build-piano.mjs'), lastCommitDate('js/data/piano.js'), lastCommitDate('js/pages/piano')].sort().pop();
  const published = firstPublishDate('skills/piano', 'scripts/build-piano.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`pn.faq${i}q`), t(`pn.faq${i}a`)]);
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('pn.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('pn.h1'))}</h1>
      <p class="mm-tagline">${esc(t('pn.tagline'))}</p>
    </header>`;
  const credit = `${esc(t('pn.credit'))} <a href="${PN.IMSLP}" rel="noopener">IMSLP</a> · <a href="${PN.ARCHIVE}" rel="noopener">Internet Archive</a>. ${esc(t('pn.creditDrawn'))}`;
  const body = `
    <div class="mm-page pn-page">
      <div id="pn-app" class="mm-app pn-app" data-view="home">${homeHtml({ step: 1, passed: {}, best: {}, plays: 0 }, false)}
        <noscript><p class="mm-note">${esc(t('pn.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${credit}</p>
      <section class="mm-sec" aria-labelledby="pn-how-h">
        <h2 id="pn-how-h">${esc(t('pn.howTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <ol class="mm-how"><li>${esc(t('pn.how1'))}</li><li>${esc(t('pn.how2'))}</li><li>${esc(t('pn.rule', { round: PN.ROUND, right: PN.PASS_RIGHT, run: PN.PASS_RUN }))}</li><li>${esc(t('pn.how4'))}</li></ol>
      </section>
      <section class="mm-sec" aria-labelledby="pn-samples-h">
        <h2 id="pn-samples-h">${esc(t('pn.sampleTitle'))}</h2>
        <ol class="mm-samples pn-samples">${SAMPLES.map(([item, kind]) => `
          <li><div class="pn-paper">${staffSvg(item, kind, esc(t('pn.staffAria', { staff: t(`pn.staff.${item.staff}`) })))}</div><details><summary>${esc(t('pn.showAnswer'))}</summary><p><b>${esc(noteName(item.p))}</b>. ${esc(posText(item))}</p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="pn-order-h">
        <h2 id="pn-order-h">${esc(t('pn.orderTitle'))}</h2>
        <p>${esc(t('pn.order1'))}</p>
        <ol class="pn-order">${PN.STEPS.map(s => `<li><b>${esc(t(`pn.step.${s.n}`))}</b> <span>${esc(t('pn.pages', { pages: s.pages }))}</span></li>`).join('')}</ol>
        <p>${esc(t('pn.order2'))}</p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="pn-faq-h">
        <h2 id="pn-faq-h">${esc(t('pn.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('pn.otherLine'))} <a href="/skills/">${esc(t('pn.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('pn.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('pn.pageTitle'), 'description': t('pn.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': 'Vorschule im Klavierspiel, Op. 101', 'author': { '@type': 'Person', 'name': 'Ferdinand Beyer' }, 'datePublished': '1851', 'url': PN.IMSLP } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills', 'piano'), { recursive: true });
  writeClean(path.join(ROOT, 'skills', 'piano', 'index.html'), buildStaticPageHtml({
    url, title: t('pn.pageTitle'), desc: t('pn.pageDesc'), jsonLd, h1: t('pn.h1'), tagline: t('pn.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub pn-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('pn.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/piano/initPiano.js"></script>',
  }));
  return { url, lastmod: modified, steps: PN.STEPS.length };
}
