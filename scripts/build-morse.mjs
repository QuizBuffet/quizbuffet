// The Morse code and ciphers page, called from build-seo.mjs (see "Morse code and ciphers" in
// CLAUDE.md). Checks the code table and the cipher words in code, then writes
// skills/morse/index.html: an indexable static page in the hub's navy and gold with the game box
// (#mc-app, drawn by the same homeHtml as the browser, buttons disabled until
// js/pages/morse/initMorse.js runs), how it works, the whole code, sample questions with answers,
// the ciphers, and a FAQ matching its FAQPage JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { MORSE } from '../js/data/morse.js';
import { homeHtml } from '../js/pages/morse/homeHtml.js';
import { tableHtml } from '../js/pages/morse/tableHtml.js';
import { toneSteps } from '../js/pages/morse/toneSteps.js';
import { learnGroups } from '../js/pages/morse/learnGroups.js';
import { cipherEncode } from '../js/pages/morse/cipherEncode.js';
import { cipherDecode } from '../js/pages/morse/cipherDecode.js';
import { makeCipherQ } from '../js/pages/morse/makeCipherQ.js';
import { promptHtml } from '../js/pages/morse/promptHtml.js';
import { seededRandom } from '../js/pages/daily/seededRandom.js';
import { FONTS } from './build-other-side.mjs';

// The code table and the timing against ITU-R M.1677-1, the words against their rule, and every
// cipher both ways. The build throws on the first problem.
function checkMorse() {
  const codes = [...Object.entries(MORSE.CODE), ...MORSE.PUNCT.map(p => [p[0], p[1]])];
  const letters = Object.keys(MORSE.CODE).filter(k => /[A-Z]/.test(k)), figures = Object.keys(MORSE.CODE).filter(k => /[0-9]/.test(k));
  if (letters.length !== 26 || figures.length !== 10 || MORSE.PUNCT.length !== 13) throw new Error('morse: the table must hold 26 letters, 10 figures and 13 punctuation marks');
  for (const [ch, c] of codes) if (!/^[.-]{1,6}$/.test(c)) throw new Error(`morse: bad code for ${ch}`);
  if (new Set(codes.map(x => x[1])).size !== codes.length) throw new Error('morse: two characters share a code');
  // figures follow the recommendation's pattern: n dots then dashes (1 to 5), n - 5 dashes then dots
  for (let n = 1; n <= 10; n++) {
    const want = n <= 5 ? '.'.repeat(n) + '-'.repeat(5 - n) : '-'.repeat(n - 5) + '.'.repeat(10 - n);
    if (MORSE.CODE[String(n % 10)] !== want) throw new Error(`morse: figure ${n % 10}`);
  }
  const steps = JSON.stringify(toneSteps(['.-', '-', ' ', '.']));
  // A: dot at 0, dash at 2 (1 unit gap); T 3 units after A ends (5 + 3 = 8); E 7 units after T ends (11 + 7 = 18)
  if (steps !== '[[0,1],[2,3],[8,3],[18,1]]') throw new Error(`morse: timing ${steps}`);
  if (learnGroups().flatMap(g => g.chars).length !== codes.length) throw new Error('morse: the Learn groups miss a character');
  if (new Set(MORSE.WORDS).size !== MORSE.WORDS.length || MORSE.WORDS.some(w => !/^[a-z]{4,7}$/.test(w))) throw new Error('morse: cipher words must be a to z, 4 to 7 letters, no repeats');
  for (const w of MORSE.WORDS) {
    const keys = { caesar: Array.from({ length: 25 }, (_, i) => i + 1), atbash: [0], rail: [2, 3], vigenere: MORSE.VIG_KEYS };
    for (const [type, list] of Object.entries(keys)) for (const k of list) {
      const enc = cipherEncode(type, k, w);
      if (!/^[A-Z]+$/.test(enc) || enc.length !== w.length || cipherDecode(type, k, enc) !== w) throw new Error(`morse: ${type} ${k} does not round-trip ${w}`);
    }
  }
  // known examples: Caesar 3 abc -> DEF, Atbash abc -> ZYX, Vigenere LEMON on attackatdawn -> LXFOPVEFRNHR
  if (cipherEncode('caesar', 3, 'abc') !== 'DEF' || cipherEncode('atbash', 0, 'abc') !== 'ZYX' || cipherEncode('vigenere', 'LEMON', 'attackatdawn') !== 'LXFOPVEFRNHR' || cipherEncode('rail', 2, 'apple') !== 'APEPL') throw new Error('morse: cipher examples');
  return codes.length;
}

export function buildMorsePage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'morse')) throw new Error('a cert slug may never be "morse"');
  const count = checkMorse();
  const url = `${SITE}${MORSE.PATH}`;
  const modified = [lastCommitDate('scripts/build-morse.mjs'), lastCommitDate('js/data/morse.js'), lastCommitDate('js/pages/morse')].sort().pop();
  const published = firstPublishDate('skills/morse', 'scripts/build-morse.mjs');
  const faq = [1, 2, 3, 4, 5].map(i => [t(`mc.faq${i}q`), t(`mc.faq${i}a`)]);
  const rand = seededRandom('morse-samples');
  const reads = ['S', 'K', '7'].map(ch => ({ kind: 'read', ch, code: MORSE.CODE[ch] }));
  const ciphers = ['caesar', 'atbash', 'rail', 'vigenere'].map(type => makeCipherQ(type, new Set(), rand));
  const samples = [
    ...reads.map(q => `<li>${promptHtml(q, null, false)}<details><summary>${esc(t('mc.showAnswer'))}</summary><p><b>${esc(q.ch)}</b></p></details></li>`),
    ...ciphers.map(q => `<li>${promptHtml(q, null, false)}<details><summary>${esc(t('mc.showAnswer'))}</summary><p><b lang="en">${esc(q.ans)}</b></p></details></li>`),
  ].join('');
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('mc.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('mc.h1'))}</h1>
      <p class="mm-tagline">${esc(t('mc.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page mc-page">
      <div id="mc-app" class="mm-app mc-app" data-view="home">${homeHtml({ lv: 0, best: {}, g: {} }, false)}
        <noscript><p class="mm-note">${esc(t('mc.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('mc.credit'))} <a href="${MORSE.SOURCE}" rel="noopener">${esc(t('mc.creditLink'))}</a></p>
      <section class="mm-sec" aria-labelledby="mc-how-h">
        <h2 id="mc-how-h">${esc(t('mc.howTitle'))}</h2>
        <ol class="mm-how">${['start', 'learn', 'tap', 'cipher'].map(k => `<li>${esc(t(`mc.how.${k}`, { groups: learnGroups().length, pass: MORSE.PASS, total: MORSE.ROUND }))}</li>`).join('')}</ol>
        <p>${esc(t('mc.howTiming', { ms: MORSE.UNIT_MS, wpm: 1200 / MORSE.UNIT_MS }))}</p>
      </section>
      <section class="mm-sec" aria-labelledby="mc-code-h">
        <h2 id="mc-code-h">${esc(t('mc.codeTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('mc.codeLead'))}</p>
        ${tableHtml()}
        <p>${esc(t('mc.notAmerican'))}</p>
      </section>
      <section class="mm-sec" aria-labelledby="mc-samples-h">
        <h2 id="mc-samples-h">${esc(t('mc.sampleTitle'))}</h2>
        <ol class="mm-samples">${samples}</ol>
      </section>
      <section class="mm-sec" aria-labelledby="mc-ciph-h">
        <h2 id="mc-ciph-h">${esc(t('mc.ciphTitle'))}</h2>
        <ul class="mm-how">${MORSE.CIPHERS.map(c => `<li><b>${esc(t(`mc.c.${c}`))}</b>: ${esc(t(`mc.cwhat.${c}`))}</li>`).join('')}</ul>
        <p>${esc(t('mc.bellaso'))}</p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="mc-faq-h">
        <h2 id="mc-faq-h">${esc(t('mc.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('mc.otherLine'))} <a href="/skills/">${esc(t('mc.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('mc.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('mc.pageTitle'), 'description': t('mc.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'CreativeWork', 'name': 'Recommendation ITU-R M.1677-1: International Morse code', 'publisher': { '@type': 'Organization', 'name': 'International Telecommunication Union' }, 'datePublished': '2009-10', 'url': MORSE.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills', 'morse'), { recursive: true });
  writeClean(path.join(ROOT, 'skills', 'morse', 'index.html'), buildStaticPageHtml({
    url, title: t('mc.pageTitle'), desc: t('mc.pageDesc'), jsonLd, h1: t('mc.h1'), tagline: t('mc.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub mc-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('mc.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/morse/initMorse.js"></script>',
  }));
  return { url, lastmod: modified, count };
}
