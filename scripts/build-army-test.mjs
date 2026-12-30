// The 1917 Army test page, called from build-seo.mjs (see "1917 Army test" in CLAUDE.md). Reads
// the question sources in data/army-test/src/ (opposites, analogies, sentences, arithmetic; new
// questions in the Army Alpha's patterns, none copied from the 1920 book), checks every item, and
// writes data/army-test/bank.json (what the browser loads on Start) and iq-test/index.html: an
// indexable static page with the start view (drawn by the same homeHtml as the browser, Start
// disabled until js/pages/armyTest/initArmyTest.js runs), the for-fun notice (never an IQ score),
// one sample question per part with its answer, the history in brief, a FAQ matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { AT } from '../js/data/armyTest.js';
import { homeHtml } from '../js/pages/armyTest/homeHtml.js';
import { promptHtml } from '../js/pages/armyTest/promptHtml.js';
import { answerText } from '../js/pages/armyTest/answerText.js';
import { fmtSec } from '../js/pages/armyTest/fmtSec.js';
import { genSeries } from '../js/pages/armyTest/genSeries.js';
import { scrambleWords } from '../js/pages/armyTest/scrambleWords.js';
import { seededRandom } from '../js/pages/daily/seededRandom.js';
import { evalExpr } from '../js/pages/mentalMath/evalExpr.js';
import { checkProblem } from './lib/checkRayProblem.mjs';
import { FONTS } from './build-other-side.mjs';

const WORD = /^[a-z]+$/;
const DASH = /[\u2013\u2014]/;

function readSrc(ROOT, name) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data/army-test/src', `${name}.json`), 'utf8'));
}

// Every item checked; the build throws on the first bad one. Ids are the item's place in its file.
function loadBankSrc(ROOT) {
  const fail = (part, i, why) => { throw new Error(`army test ${part} #${i}: ${why}`); };
  const lvOk = lv => [1, 2, 3, 4].includes(lv);
  const opp = readSrc(ROOT, 'opposites').map(([a, b, ans, lv], i) => {
    if (!WORD.test(a) || !WORD.test(b) || !['s', 'o'].includes(ans) || !lvOk(lv)) fail('opposites', i, 'bad item');
    return { id: i, w: [a, b], ans, lv };
  });
  const anal = readSrc(ROOT, 'analogies').map(([a, b, c, ch, ans, lv], i) => {
    if (![a, b, c, ...ch].every(w => WORD.test(w)) || ch.length !== 4 || new Set(ch).size !== 4 || !(ans >= 0 && ans <= 3) || !lvOk(lv)) fail('analogies', i, 'bad item');
    return { id: i, a, b, c, ch, ans, lv };
  });
  const sent = readSrc(ROOT, 'sentences').map(([s, ans, lv], i) => {
    if (!/^[a-z0-9]+( [a-z0-9]+)+$/.test(s) || typeof ans !== 'boolean' || !lvOk(lv)) fail('sentences', i, 'bad item');
    return { id: i, s, ans, lv };
  });
  const arith = readSrc(ROOT, 'arithmetic').map(([q, x, u, lv], i) => {
    const err = checkProblem(q, x);
    if (err || DASH.test(q) || !lvOk(lv)) fail('arithmetic', i, err || 'bad item');
    return { id: i, q, x, u, lv };
  });
  for (const [k, list] of Object.entries({ opp, anal, sent, arith })) {
    const part = AT.PARTS.find(p => p.id === k);
    for (let lv = 1; lv <= 4; lv++) if (list.filter(x => x.lv === lv).length < part.n) throw new Error(`army test ${k}: too few level ${lv} items`);
  }
  return { opp, anal, sent, arith };
}

export function buildArmyTestPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'iq-test')) throw new Error('a cert slug may never be "iq-test"');
  const bank = loadBankSrc(ROOT);
  fs.writeFileSync(path.join(ROOT, 'data/army-test/bank.json'), JSON.stringify(bank));
  const url = `${SITE}${AT.PATH}`;
  const modified = [lastCommitDate('scripts/build-army-test.mjs'), lastCommitDate('data/army-test/src'), lastCommitDate('js/data/armyTest.js')].sort().pop();
  const published = firstPublishDate('iq-test', 'scripts/build-army-test.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`at.faq${i}q`), t(`at.faq${i}a`)]);
  // One sample per part, the same on every build until the bank changes (seeded, level 2 items).
  const rand = seededRandom('army-test-samples');
  const samples = AT.PARTS.map(part => {
    if (part.id === 'series') return { part, item: genSeries(2, rand) };
    const pool = bank[part.id].filter(x => x.lv === 2);
    const item = pool[Math.floor(rand() * pool.length)];
    const ans = part.id === 'arith' ? evalExpr(item.x) : item.ans;
    return { part, item: part.id === 'sent' ? { ...item, mix: scrambleWords(item.s, rand) } : { ...item, ans } };
  });
  const total = AT.PARTS.reduce((s, p) => s + p.n, 0);
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('at.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('at.h1'))}</h1>
      <p class="mm-tagline">${esc(t('at.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page at-page">
      <div id="at-app" class="mm-app at-app" data-view="home">${homeHtml({ best: 0, plays: 0 }, false)}
        <noscript><p class="mm-note">${esc(t('at.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('at.credit'))} <a href="${AT.SOURCE}" rel="noopener">${esc(t('at.creditLink'))}</a></p>
      <section class="mm-sec" aria-labelledby="at-how-h">
        <h2 id="at-how-h">${esc(t('at.howTitle'))}</h2>
        <ol class="mm-how">${AT.PARTS.map(p => `<li><b>${esc(t(`at.part.${p.id}`))}</b> (${esc(t('at.partMeta', { n: p.n, time: fmtSec(p.sec) }))}). ${esc(t(`at.dir.${p.id}`))}</li>`).join('')}</ol>
        <p>${esc(t('at.howScore', { total }))}</p>
      </section>
      <section class="mm-sec" aria-labelledby="at-samples-h">
        <h2 id="at-samples-h">${esc(t('at.sampleTitle'))}</h2>
        <ol class="mm-samples">${samples.map(({ part, item }) => `
          <li><p class="mm-lab">${esc(t(`at.part.${part.id}`))}</p>${promptHtml(part.id, item)}<details><summary>${esc(t('at.showAnswer'))}</summary><p><b>${esc(answerText(part.id, item, item.ans))}</b></p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="at-hist-h">
        <h2 id="at-hist-h">${esc(t('at.histTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('at.hist1', { men: fmtNum(AT.MEN) }))}</p>
        <p>${esc(t('at.hist2'))}</p>
        <p><a href="${AT.SOURCE}" target="_blank" rel="noopener">${esc(t('at.bookLink'))}</a></p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="at-faq-h">
        <h2 id="at-faq-h">${esc(t('at.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('at.otherLine'))} <a href="/skills/">${esc(t('at.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('at.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('at.pageTitle'), 'description': t('at.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': 'Army Mental Tests', 'author': [{ '@type': 'Person', 'name': 'Clarence S. Yoakum' }, { '@type': 'Person', 'name': 'Robert M. Yerkes' }], 'datePublished': '1920', 'url': AT.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'iq-test'), { recursive: true });
  writeClean(path.join(ROOT, 'iq-test', 'index.html'), buildStaticPageHtml({
    url, title: t('at.pageTitle'), desc: t('at.pageDesc'), jsonLd, h1: t('at.h1'), tagline: t('at.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub at-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('at.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/armyTest/initArmyTest.js"></script>',
  }));
  return { url, lastmod: modified, count: Object.values(bank).reduce((s, l) => s + l.length, 0) };
}
