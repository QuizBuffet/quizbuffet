// The Famous American words page (/skills/famous-words/), called from build-seo.mjs (see "Famous
// American words" in CLAUDE.md). Checks every line against its saved official transcript
// (scripts/lib/checkFamousWords.mjs, the build throws on the first bad one), writes
// data/famous-words/bank.json (what the browser loads on Start) and skills/famous-words/index.html:
// an indexable static page with the home view (drawn by the same homeHtml as the browser, buttons
// disabled until js/pages/famousWords/initFamousWords.js runs), how it works, sample lines with
// their answers and sources, every document with a link to its official transcript, the credit,
// and a FAQ matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { FW } from '../js/data/famousWords.js';
import { homeHtml } from '../js/pages/famousWords/homeHtml.js';
import { quoteHtml } from '../js/pages/famousWords/quoteHtml.js';
import { sourceHtml } from '../js/pages/famousWords/sourceHtml.js';
import { shuffle } from '../js/pages/famousWords/shuffle.js';
import { seededRandom } from '../js/pages/daily/seededRandom.js';
import { checkFamousWords } from './lib/checkFamousWords.mjs';
import { FONTS } from './build-other-side.mjs';

const SAMPLES = 4;

export function famousWordsLastmod(lastCommitDate) {
  return ['scripts/build-famous-words.mjs', 'data/famous-words', 'js/data/famousWords.js'].map(p => lastCommitDate(p)).sort().pop();
}

export function buildFamousWordsPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'skills')) throw new Error('a cert slug may never be "skills"');
  const bank = checkFamousWords(ROOT);
  fs.writeFileSync(path.join(ROOT, 'data/famous-words/bank.json'), JSON.stringify(bank));
  const doc = Object.fromEntries(bank.docs.map(d => [d.id, d]));
  const url = `${SITE}${FW.PATH}`;
  const modified = famousWordsLastmod(lastCommitDate);
  const published = firstPublishDate('skills/famous-words', 'scripts/build-famous-words.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`fw.faq${i}q`), t(`fw.faq${i}a`)]);
  // a few lines as Finish the line samples, the same on every build until the lines change
  const samples = shuffle(bank.lines, seededRandom('famous-words-samples')).slice(0, SAMPLES);
  const docsSorted = [...bank.docs].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('fw.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('fw.h1'))}</h1>
      <p class="mm-tagline">${esc(t('fw.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page fw-page">
      <div id="fw-app" class="mm-app fw-app" data-view="home">${homeHtml({ best: {} }, false)}
        <noscript><p class="mm-note">${esc(t('fw.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('fw.credit'))}</p>
      <section class="mm-sec" aria-labelledby="fw-how-h">
        <h2 id="fw-how-h">${esc(t('fw.howTitle'))}</h2>
        <ul class="mm-how">${FW.MODES.map(m => `<li><b>${esc(t(`fw.mode.${m}`))}</b>: ${esc(t(`fw.how.${m}`))}</li>`).join('')}</ul>
        <p>${esc(t('fw.howRound', { n: FW.ROUND }))}</p>
      </section>
      <section class="mm-sec" aria-labelledby="fw-samples-h">
        <h2 id="fw-samples-h">${esc(t('fw.sampleTitle'))}</h2>
        <ol class="mm-samples">${samples.map(l => `
          <li><p class="mm-lab">${esc(t('fw.mode.finish'))}</p><p>${quoteHtml(l, { gap: true })}</p><details><summary>${esc(t('fw.showAnswer'))}</summary><p>${quoteHtml(l, { fill: true })}</p>${sourceHtml(doc[l.d])}</details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="fw-docs-h">
        <h2 id="fw-docs-h">${esc(t('fw.docsTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('fw.docsLead', { docs: bank.docs.length, lines: bank.lines.length }))}</p>
        <ul class="fw-docs">${docsSorted.map(d => `<li><a href="${esc(d.url)}" rel="noopener" lang="en">${esc(d.title)}</a> <span>${d.year}, <span lang="en">${esc(d.who)}</span></span></li>`).join('')}</ul>
        <p>${esc(t('fw.docsPd'))}</p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="fw-faq-h">
        <h2 id="fw-faq-h">${esc(t('fw.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('fw.otherLine'))} <a href="/skills/">${esc(t('fw.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('fw.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('fw.pageTitle'), 'description': t('fw.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': docsSorted.map(d => ({ '@type': 'CreativeWork', 'name': d.title, 'dateCreated': String(d.year), 'url': d.url })) },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/famous-words'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/famous-words/index.html'), buildStaticPageHtml({
    url, title: t('fw.pageTitle'), desc: t('fw.pageDesc'), jsonLd, h1: t('fw.h1'), tagline: t('fw.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub fw-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('fw.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/famousWords/initFamousWords.js"></script>',
  }));
  return { url, lastmod: modified, docs: bank.docs.length, lines: bank.lines.length };
}
