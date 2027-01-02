// The "Is this rude?" page, called from build-seo.mjs (see "Is this rude?" in CLAUDE.md). Checks
// every situation in data/manners/scenarios.json (the quotes themselves are checked against the
// 1922 text by scripts/check-manners-quotes.mjs, run by hand) and writes skills/manners/index.html:
// an indexable static page in its own wine and white-card look (owner design 2026-12-30) with the
// game box (#mn-app, drawn here by the same homeHtml the browser uses, Start disabled until
// js/pages/manners/initManners.js runs), how it works, five sample situations with their answers,
// "Is it rude to...?" quick answers (data/manners/asked.json), where the answers come from, the
// credit line, and a FAQ; quick answers and FAQ match the FAQPage JSON-LD, the samples the Quiz node. The book's author is named only in the credit line
// (trademark: never in the title, H1, URL, description or share text).
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { MN } from '../js/data/manners.js';
import { homeHtml } from '../js/pages/manners/homeHtml.js';
import { quoteHtml } from '../js/pages/manners/quoteHtml.js';
import { ansLabel } from '../js/pages/manners/ansLabel.js';
import { stampHtml } from '../js/pages/manners/stampHtml.js';
import { mannersOgSvg } from './lib/mannersOgSvg.mjs';
import { FONTS } from './build-other-side.mjs';

const SAMPLES = ['call-dinner', 'phone-movie', 'no-shake', 'baby-photos', 'line-call'];
const HERO = 'so-boring'; // the tilted sample card beside the title
// Quotes from the book are set in the real italic, only on this page.
const ITALIC = "<style>@font-face{font-family:'Libre Baskerville';font-style:italic;font-weight:400;font-display:swap;src:url(/fonts/libre-baskerville-400i-latin.woff2) format('woff2')}</style>";
// A browser that has seen some: its Start will read Continue, so the words wait for the script (no flash).
const SEEN_JS = "<script>try{if((JSON.parse(localStorage.getItem('qb_manners')||'{}').lap||{}).got.length)document.documentElement.classList.add('mn-seen')}catch(e){}</script>";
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
    if (s.ch && (!MN.CHAPTERS[s.ch] || !s.q)) fail(s, 'quote needs a chapter from MN.CHAPTERS');
    if (s.old && (!s.ch || !s.today)) fail(s, 'an old rule needs its quote and a today note');
    if (!s.ch && s.q) fail(s, 'quote without a chapter');
    if ([s.s, s.why, s.q, s.today].some(x => x && DASH.test(x))) fail(s, 'dash');
    if ([s.s, s.why, s.today].some(x => x && /Emily|Post\b/.test(x))) fail(s, 'the author is named only in the credit line');
  }
  if (list.length < 40) throw new Error('manners: too few situations');
  for (const id of [...SAMPLES, HERO]) if (!seen.has(id)) throw new Error(`manners: sample ${id} missing`);
  return list;
}

// "Is it rude to ...?" questions people search for, by topic (data/manners/asked.json): each points to
// a situation of the quiz, whose answer and reason it uses (a = its own reason where that one leans on the scene).
function loadAsked(ROOT, byId) {
  const groups = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/manners/asked.json'), 'utf8'));
  return groups.map(g => ({ topic: g.topic, items: g.items.map(x => {
    const s = byId.get(x.id);
    if (!s || !/^Is it .+\?$/.test(x.q) || DASH.test(x.q + (x.a || ''))) throw new Error(`manners asked ${x.id}: unknown situation or bad question`);
    return { q: x.q, s, a: x.a || s.why };
  }) }));
}

export async function buildMannersPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, writeOgImage, lastCommitDate, firstPublishDate, bylineHtml }) {
  const list = loadScenarios(ROOT);
  const url = `${SITE}${MN.PATH}`;
  const modified = [lastCommitDate('scripts/build-manners.mjs'), lastCommitDate('data/manners/scenarios.json'), lastCommitDate('data/manners/asked.json'), lastCommitDate('js/data/manners.js')].sort().pop();
  const published = firstPublishDate('skills/manners', 'scripts/build-manners.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`mn.faq${i}q`), t(`mn.faq${i}a`)]);
  const byId = new Map(list.map(s => [s.id, s]));
  const asked = loadAsked(ROOT, byId);
  const quoted = list.filter(s => s.ch).length;
  const demo = byId.get(HERO);
  const hero = `
    <div class="mn-top">
      <header class="mn-hero">
        <p class="mn-kicker">${esc(t('mn.kicker'))}</p>
        <h1 class="mn-title">${esc(t('mn.h1'))}</h1>
        <p class="mn-tagline">${esc(t('mn.tagline'))}</p>
        <p class="mn-three">${MN.ANSWERS.map(a => `<span class="mn-a-${a}">${esc(ansLabel(a))}</span>`).join(' ')}</p>
      </header>
      <div class="mn-card mn-demo">
        ${stampHtml(demo.a)}
        <p class="mn-lab">${esc(t('mn.situation'))}</p>
        <p class="mn-s">${esc(demo.s)}</p>
        <figure class="mn-quote"><figcaption>${esc(t('mn.bookSays'))}</figcaption><blockquote>${esc(demo.q)}</blockquote></figure>
      </div>
    </div>`;
  const samples = SAMPLES.map(id => byId.get(id)).map(s => `
          <li class="mn-card"><p class="mn-s">${esc(s.s)}</p><details><summary>${esc(t('mn.showAnswer'))}</summary>${stampHtml(s.a)}<p class="mn-said">${esc(t('mn.ourAnswer', { answer: ansLabel(s.a) }))}</p><p class="mn-why">${esc(s.why)}</p>${quoteHtml(s)}</details></li>`).join('');
  const body = `
    <div class="mn-page">
      <div id="mn-app" class="mn-app" data-view="home" data-total="${list.length}">${homeHtml({ plays: 0, lap: null }, false, list.length)}
        <noscript><p class="mn-howline">${esc(t('mn.noscript'))}</p></noscript>
      </div>
      <p class="mn-credit">${esc(t('mn.credit'))} <a href="${MN.SOURCE}" rel="noopener">${esc(t('mn.creditLink'))}</a></p>
      <section class="mn-sec" aria-labelledby="mn-how-h">
        <h2 id="mn-how-h">${esc(t('mn.howTitle'))}</h2>
        <ol class="mn-how">${[t('mn.how1', { total: fmtNum(list.length) }), t('mn.how2'), t('mn.how3')].map((x, i) => `<li><b aria-hidden="true">${i + 1}</b><span>${esc(x)}</span></li>`).join('')}</ol>
      </section>
      <section class="mn-sec" aria-labelledby="mn-samples-h">
        <h2 id="mn-samples-h">${esc(t('mn.sampleTitle'))}</h2>
        <ul class="mn-samples">${samples}
        </ul>
      </section>
      <section class="mn-sec" aria-labelledby="mn-asked-h">
        <h2 id="mn-asked-h">${esc(t('mn.asked.title'))}</h2>
        <p class="mn-lead">${esc(t('mn.asked.lead'))}</p>
        <div class="mn-asked">${asked.map(g => `
          <section class="mn-panel"><h3>${esc(t(`mn.topic.${g.topic}`))}</h3>${g.items.map(x => `
            <div class="mn-q"><h4>${esc(x.q)}</h4><p><b class="mn-t-${x.s.a}">${esc(t(`mn.asked.${x.s.a}`))}</b> ${esc(x.a)}</p></div>`).join('')}
          </section>`).join('')}
        </div>
      </section>
      <div class="mn-two">
        <section class="mn-sec mn-src" aria-labelledby="mn-src-h">
          <h2 id="mn-src-h">${esc(t('mn.srcTitle'))}</h2>
          <p class="mn-by">${bylineHtml(modified, published)}</p>
          <p>${esc(t('mn.src1'))}</p>
          <p>${esc(t('mn.src2'))}</p>
        </section>
        <section class="mn-sec mn-faq" aria-labelledby="mn-faq-h">
          <h2 id="mn-faq-h">${esc(t('mn.faqTitle'))}</h2>${faq.map(([q, a]) => `
          <div class="mn-panel"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
        </section>
      </div>
      <p class="mn-other">${esc(t('mn.otherLine'))} <a href="/skills/">${esc(t('mn.otherLink'))}</a></p>
    </div>`;
  const ld = (q, a) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } });
  const askedFaq = asked.flatMap(g => g.items).map(x => ld(x.q, `${t(`mn.asked.${x.s.a}`)} ${x.a}`));
  const quiz = { '@type': 'Quiz', '@id': `${url}#mn-samples-h`, 'name': t('mn.h1'), 'about': { '@type': 'Thing', 'name': 'Etiquette' }, 'url': url,
    'isAccessibleForFree': true, 'inLanguage': 'en', 'publisher': ORG,
    'hasPart': SAMPLES.map(id => byId.get(id)).map(s => ({ '@type': 'Question', 'eduQuestionType': 'Multiple choice', 'text': `${s.s} ${t('mn.ask')}`,
      'acceptedAnswer': { '@type': 'Answer', 'text': ansLabel(s.a), 'answerExplanation': { '@type': 'Comment', 'text': s.why } },
      'suggestedAnswer': MN.ANSWERS.filter(a => a !== s.a).map(a => ({ '@type': 'Answer', 'text': ansLabel(a) })) })) };
  await writeOgImage(path.join(ROOT, 'icons/og/is-this-rude.svg'), mannersOgSvg(fmtNum(list.length)));
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('mn.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('mn.pageTitle'), 'description': t('mn.pageDesc', { n: fmtNum(list.length) }), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': 'Etiquette in Society, in Business, in Politics and at Home', 'datePublished': '1922', 'url': MN.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': [...askedFaq, ...faq.map(([q, a]) => ld(q, a))] },
    quiz,
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/manners'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/manners/index.html'), buildStaticPageHtml({
    url, title: t('mn.pageTitle'), desc: t('mn.pageDesc', { n: fmtNum(list.length) }), jsonLd, h1: t('mn.h1'), tagline: t('mn.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'os-hub mn-hub', headExtra: FONTS + ITALIC + SEEN_JS,
    ogImage: `${SITE}/icons/og/is-this-rude.png`, ogImageAlt: t('mn.ogAlt'),
    breadcrumbHtml: `<nav class="cs-breadcrumb mn-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('mn.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/manners/initManners.js"></script>',
  }));
  return { url, lastmod: modified, count: list.length, quoted };
}
