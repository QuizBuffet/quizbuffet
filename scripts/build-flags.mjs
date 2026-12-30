// The flag quiz page, called from build-seo.mjs (see "Flag quiz" in CLAUDE.md). Checks the
// imported drawings (js/data/worldFlags.js, icons/world-flags/, data/world-flags/sources.json,
// written by scripts/import-world-flags.mjs) and the look-alike groups and meanings, then writes
// skills/flags/index.html: an indexable static page with the start view (drawn by the same
// homeHtml as the browser, buttons disabled until js/pages/flags/initFlags.js runs), how it works,
// five sample flags with their answers, every official meaning with its source, the credit line
// and the per-flag source list in a closed details, and a FAQ matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtDate } from '../js/i18n/fmtDate.js';
import { FQ } from '../js/data/flags.js';
import { WORLD_FLAGS } from '../js/data/worldFlags.js';
import { FLAG_MEANINGS, FLAG_CHECKED } from '../js/data/flagMeanings.js';
import { homeHtml } from '../js/pages/flags/homeHtml.js';
import { flagName } from '../js/pages/flags/flagName.js';
import { flagImgHtml } from '../js/pages/flags/flagImgHtml.js';
import { meaningHtml } from '../js/pages/flags/meaningHtml.js';
import { seededRandom } from '../js/pages/daily/seededRandom.js';
import { shuffle } from '../js/pages/flags/shuffle.js';
import { wrongChoices } from '../js/pages/flags/wrongChoices.js';
import { FONTS } from './build-other-side.mjs';

const KINDS = ['law', 'gov', 'none'];

function check(ROOT, sources) {
  const codes = new Set(WORLD_FLAGS.map(f => f[0]));
  if (codes.size < 190) throw new Error(`flag quiz: only ${codes.size} flags`);
  for (const [c, r] of WORLD_FLAGS) {
    if (!FQ.REGIONS.includes(r) || r === 'all') throw new Error(`flag quiz: ${c} has region ${r}`);
    if (!fs.existsSync(path.join(ROOT, `icons/world-flags/${c}.svg`))) throw new Error(`flag quiz: no drawing for ${c}`);
    if (!sources[c]) throw new Error(`flag quiz: no source record for ${c}`);
  }
  for (const g of FQ.LOOKALIKE) for (const c of g) if (!codes.has(c)) console.warn(`  flag quiz: look-alike ${c} has no flag, skipped`);
  for (const [c, m] of Object.entries(FLAG_MEANINGS)) {
    if (!codes.has(c) || !KINDS.includes(m.k) || !/^https?:\/\//.test(m.u) || !m.t || !m.s) throw new Error(`flag quiz: bad meaning for ${c}`);
  }
}

export function buildFlagsPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml }) {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/world-flags/sources.json'), 'utf8'));
  const sources = Object.fromEntries(list.map(s => [s.c, s]));
  check(ROOT, sources);
  const url = `${SITE}${FQ.PATH}`;
  const modified = flagsLastmod(lastCommitDate);
  const published = firstPublishDate('skills/flags', 'scripts/build-flags.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`fq.faq${i}q`), t(`fq.faq${i}a`)]);
  const rand = seededRandom('flag-quiz-samples');
  const samples = shuffle(WORLD_FLAGS.map(f => f[0]), rand).slice(0, 5).map(c => ({ c, ch: shuffle([c, ...wrongChoices(c, rand)], rand) }));
  const byName = (a, b) => flagName(a).localeCompare(flagName(b), 'en');
  const meanings = Object.keys(FLAG_MEANINGS).sort(byName);
  const srcRows = WORLD_FLAGS.map(f => f[0]).sort(byName).map(c => `<li><b>${esc(flagName(c))}</b>: <a href="${esc(sources[c].url)}" rel="noopener">${esc(sources[c].file)}</a> (${esc(sources[c].lic)})</li>`).join('');
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('fq.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('fq.h1'))}</h1>
      <p class="mm-tagline">${esc(t('fq.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page fq-page">
      <div id="fq-app" class="mm-app fq-app" data-view="home">${homeHtml({ plays: 0, best: {} }, false)}
        <noscript><p class="mm-note">${esc(t('fq.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('fq.credit'))}</p>
      <section class="mm-sec" aria-labelledby="fq-how-h">
        <h2 id="fq-how-h">${esc(t('fq.howTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <ol class="mm-how"><li>${esc(t('fq.how1'))}</li><li>${esc(t('fq.how2'))}</li><li>${esc(t('fq.how3'))}</li></ol>
        <p>${esc(t('fq.listNote'))}</p>
      </section>
      <section class="mm-sec" aria-labelledby="fq-samples-h">
        <h2 id="fq-samples-h">${esc(t('fq.sampleTitle'))}</h2>
        <ol class="mm-samples fq-samples">${samples.map(s => `
          <li>${flagImgHtml(s.c, t('fq.flagAlt'), 'fq-simg')}<p>${esc(t('fq.askName'))}</p><p class="fq-sch">${s.ch.map(c => esc(flagName(c))).join(' · ')}</p><details><summary>${esc(t('fq.showAnswer'))}</summary><p><b>${esc(flagName(s.c))}</b></p>${meaningHtml(s.c)}</details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="fq-mean-h">
        <h2 id="fq-mean-h">${esc(t('fq.meaningsTitle'))}</h2>
        <p>${esc(t('fq.meaningsIntro', { date: fmtDate(new Date(`${FLAG_CHECKED}T12:00:00Z`), 'long') }))}</p>
        <ul class="fq-means">${meanings.map(c => `<li>${flagImgHtml(c, '', 'fq-rimg')}<div><h3>${esc(flagName(c))}</h3>${meaningHtml(c)}</div></li>`).join('')}</ul>
      </section>
      <section class="mm-sec" aria-labelledby="fq-src-h">
        <h2 id="fq-src-h" class="mm-sr">${esc(t('fq.credit'))}</h2>
        <details class="fq-srcs"><summary>${esc(t('fq.sourcesSummary', { count: list.length }))}</summary>
          <p>${esc(t('fq.sourcesNote'))}</p>
          <ul>${srcRows}</ul>
        </details>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="fq-faq-h">
        <h2 id="fq-faq-h">${esc(t('fq.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('fq.otherLine'))} <a href="/skills/">${esc(t('fq.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('fq.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('fq.pageTitle'), 'description': t('fq.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': meanings.map(c => ({ '@type': 'CreativeWork', 'name': FLAG_MEANINGS[c].s, 'url': FLAG_MEANINGS[c].u })) },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/flags'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/flags/index.html'), buildStaticPageHtml({
    url, title: t('fq.pageTitle'), desc: t('fq.pageDesc'), jsonLd, h1: t('fq.h1'), tagline: t('fq.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub fq-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('fq.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/flags/initFlags.js"></script>',
  }));
  return { url, count: list.length, meanings: meanings.length };
}

// The page's sitemap lastmod: the latest git date of its builder, data and drawings.
export function flagsLastmod(lastCommitDate) {
  return ['scripts/build-flags.mjs', 'js/data/flags.js', 'js/data/flagMeanings.js', 'js/data/worldFlags.js', 'data/world-flags', 'icons/world-flags'].map(p => lastCommitDate(p)).sort().pop();
}
