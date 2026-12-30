// The chess lessons page, called from build-seo.mjs (see "Chess lessons" in CLAUDE.md). Checks
// the engine and the lessons first (perft counts, legal positions, legal book lines; the build
// throws on a mismatch; the slower proofs of each goal are scripts/check-chess.mjs), then writes
// skills/chess/index.html: an indexable static page in the Other Side hub's navy and gold with
// the lesson list (drawn by the same homeHtml as the browser, buttons disabled until
// js/pages/chess/initChess.js runs), how the lessons work, every lesson position as a board with
// its goal and the book's moves, the credit to Capablanca (1921), and a FAQ matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { CHESS } from '../js/data/chess.js';
import { homeHtml } from '../js/pages/chess/homeHtml.js';
import { boardHtml } from '../js/pages/chess/boardHtml.js';
import { parseFen } from '../js/pages/chess/parseFen.js';
import { lineSan } from '../js/pages/chess/lineSan.js';
import { checkPerft, checkLessons } from './lib/checkChessLessons.mjs';
import { FONTS } from './build-other-side.mjs';

export function buildChessPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'skills')) throw new Error('a cert slug may never be "skills"');
  checkPerft();
  checkLessons();
  const url = `${SITE}${CHESS.PATH}`;
  const modified = [lastCommitDate('scripts/build-chess.mjs'), lastCommitDate('js/data/chess.js'), lastCommitDate('js/pages/chess')].sort().pop();
  const published = firstPublishDate('skills/chess', 'scripts/build-chess.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`ch.faq${i}q`), t(`ch.faq${i}a`)]);
  const samples = CHESS.LESSONS.map((l, i) => `
          <li><p class="mm-lab">${esc(t('ch.lessonN', { n: i + 1 }))}</p><h3>${esc(t(`ch.l${l.id}.title`))}</h3>
            ${boardHtml(parseFen(l.fen).b, { flip: l.kind === 'hold' })}
            <p>${esc(t(`ch.goal.${l.kind}`, { hold: CHESS.HOLD }))}${l.best ? ` ${esc(t(`ch.best.${l.kind}`, { count: l.best, n: fmtNum(l.best) }))}` : ''}</p>
            <p>${esc(t(`ch.l${l.id}.tip`))}</p>
            <details><summary>${esc(t('ch.showBook'))}</summary><p class="ch-line" translate="no">${esc(lineSan(l.fen, l.line).text)}</p><p>${esc(t('ch.bookNote'))}</p></details></li>`).join('');
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('ch.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('ch.h1'))}</h1>
      <p class="mm-tagline">${esc(t('ch.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page ch-page">
      <div id="ch-app" class="mm-app ch-app" data-view="home">${homeHtml({ solved: {}, plays: 0 }, false)}
        <noscript><p class="mm-note">${esc(t('ch.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('ch.credit'))} <a href="${CHESS.SOURCE}" rel="noopener">${esc(t('ch.creditLink'))}</a></p>
      <section class="mm-sec" aria-labelledby="ch-how-h">
        <h2 id="ch-how-h">${esc(t('ch.howTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('ch.how1'))}</p>
        <p>${esc(t('ch.how2'))}</p>
        <p>${esc(t('ch.how3'))}</p>
      </section>
      <section class="mm-sec" aria-labelledby="ch-pos-h">
        <h2 id="ch-pos-h">${esc(t('ch.sampleTitle'))}</h2>
        <ol class="mm-samples ch-samples">${samples}
        </ol>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="ch-faq-h">
        <h2 id="ch-faq-h">${esc(t('ch.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('ch.otherLine'))} <a href="/skills/">${esc(t('ch.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('ch.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('ch.pageTitle'), 'description': t('ch.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': 'Chess Fundamentals', 'author': { '@type': 'Person', 'name': 'Jose Raul Capablanca' }, 'datePublished': '1921', 'url': CHESS.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills/chess'), { recursive: true });
  writeClean(path.join(ROOT, 'skills/chess', 'index.html'), buildStaticPageHtml({
    url, title: t('ch.pageTitle'), desc: t('ch.pageDesc'), jsonLd, h1: t('ch.h1'), tagline: t('ch.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub ch-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('ch.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/chess/initChess.js"></script>',
  }));
  return { url, lastmod: modified, count: CHESS.LESSONS.length };
}
