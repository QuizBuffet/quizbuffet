// The chess lessons page, called from build-seo.mjs (see "Chess lessons" in CLAUDE.md). Checks
// the engine and the lessons first (perft counts, legal positions, legal book lines; the build
// throws on a mismatch; the slower proofs of each goal are scripts/check-chess.mjs), then writes
// skills/chess/index.html: an indexable static page in its own warm chess-room colours (owner
// design 2027-01-01) with Start, the progress squares, the next lesson's board and every lesson as
// a card (all drawn by the same homeHtml as the browser, buttons disabled until
// js/pages/chess/initChess.js runs), the credit to Capablanca (1921), how the lessons work and a
// FAQ matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { CHESS } from '../js/data/chess.js';
import { homeHtml } from '../js/pages/chess/homeHtml.js';
import { checkPerft, checkLessons } from './lib/checkChessLessons.mjs';
import { FONTS } from './build-other-side.mjs';

// Loads the 12 piece pictures once and only then shows them on every board, all at the same time.
const ART = `
  <script>(function(){var n=12;'wb'.split('').forEach(function(c){'kqrbnp'.split('').forEach(function(p){var i=new Image();i.onload=function(){if(!--n)document.documentElement.classList.add('ch-art')};i.src='/icons/chess/'+c+p+'.webp?v=5'})})})()</script>`;

// A reload during a lesson: the page stays dark until the script has put the lesson back (or for
// 3 s), so the lesson list never flashes in between. initChess removes the class on first draw.
const RESUME = `
  <style>html.ch-resume,html.ch-resume body{background:#17120e!important}html.ch-resume body{visibility:hidden}</style>
  <script>try{if(sessionStorage.getItem('qbs_chess_game')){var h=document.documentElement;h.classList.add('ch-resume');setTimeout(function(){h.classList.remove('ch-resume')},3000)}}catch(e){}</script>`;

export function buildChessPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'skills')) throw new Error('a cert slug may never be "skills"');
  checkPerft();
  checkLessons();
  const url = `${SITE}${CHESS.PATH}`;
  const modified = [lastCommitDate('scripts/build-chess.mjs'), lastCommitDate('js/data/chess.js'), lastCommitDate('js/data/chessMore.js'), lastCommitDate('js/pages/chess')].sort().pop();
  const published = firstPublishDate('skills/chess', 'scripts/build-chess.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`ch.faq${i}q`), t(`ch.faq${i}a`)]);
  const letters = [...['K', 'Q', 'R', 'B', 'N'].map(c => [c, t(`ch.piece.${c.toLowerCase()}`)]), ['+', t('ch.keyCheck')], ['#', t('ch.keyMate')]];
  const hero = `
    <header class="ch-hero">
      <p class="ch-kick">${esc(t('ch.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="ch-h1">${esc(t('ch.h1'))}</h1>
      <p class="ch-tagline">${esc(t('ch.tagline'))}</p>
    </header>`;
  const body = `
    <div class="ch-page">
      <div id="ch-app" class="ch-app" data-view="home">${homeHtml({ solved: {}, plays: 0 }, false)}
        <noscript><style>.ch-book[hidden]{display:block!important}</style><p class="ch-note">${esc(t('ch.noscript'))}</p></noscript>
      </div>
      <p class="ch-credit">${esc(t('ch.credit'))} <a href="${CHESS.SOURCE}" rel="noopener">${esc(t('ch.creditLink'))}</a></p>
      <section class="ch-sec" aria-labelledby="ch-how-h">
        <h2 id="ch-how-h">${esc(t('ch.howTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <div class="ch-how">${[1, 2, 3].map(i => `
          <div class="ch-howcard"><h3>${esc(t(`ch.how${i}t`))}</h3><p>${esc(t(`ch.how${i}`))}</p>${i === 3 ? `<ul class="ch-letters">${letters.map(([c, w]) => `<li><b translate="no">${c}</b> ${esc(w)}</li>`).join('')}</ul>` : ''}</div>`).join('')}
        </div>
      </section>
      <section class="ch-sec" aria-labelledby="ch-faq-h">
        <h2 id="ch-faq-h">${esc(t('ch.faqTitle'))}</h2>
        <div class="ch-faq">${faq.map(([q, a]) => `
          <div><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
        </div>
      </section>
      <p class="ch-other">${esc(t('ch.otherLine'))} <a href="/skills/">${esc(t('ch.otherLink'))}</a></p>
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
    bodyHtml: body, heroHtml: hero, containerClass: 'container-ch os-hub ch-hub', headExtra: RESUME + FONTS + ART,
    breadcrumbHtml: `<nav class="cs-breadcrumb ch-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('ch.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/chess/initChess.js"></script>',
  }));
  return { url, lastmod: modified, count: CHESS.LESSONS.length };
}
