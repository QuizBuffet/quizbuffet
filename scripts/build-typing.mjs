// Generates the typing practice page, called from build-seo.mjs with its helpers (see "Typing
// practice" in CLAUDE.md):
//   typing/index.html  indexable static page. Every section the browser redraws is written
//                      here with the same functions (js/pages/typing/*Html.js) for a new
//                      visitor, so the page reads with JS off and nothing moves when the script
//                      runs: the hero and its number tiles, the home cards (#typ-home), the
//                      typing box (#typ-app, showing the sample page), the library (#typ-books,
//                      from data/books/index.json, written by scripts/import-books.mjs) with the
//                      whole list as a table in a closed <details>, how a challenge works with
//                      real example paces, the key lessons (#typ-lessons), the badges
//                      (#typ-badges), the finger chart (from js/data/typingKeys.js), how speed
//                      is counted, and a visible FAQ that matches its FAQPage JSON-LD. Every
//                      number comes from the data, never typed.
// Every visible string is an i18n key (typ.*); book titles and authors are data.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { TYPING } from '../js/data/typing.js';
import { TYPING_LESSONS } from '../js/data/typingLessons.js';
import { TYPING_LAYOUTS, TYPING_FINGERS } from '../js/data/typingKeys.js';
import { pageMinutes } from '../js/pages/typing/pageMinutes.js';
import { fmtDur } from '../js/pages/typing/fmtDur.js';
import { paceOptions } from '../js/pages/typing/paceOptions.js';
import { newRun } from '../js/pages/typing/newRun.js';
import { runHtml } from '../js/pages/typing/runHtml.js';
import { homeHtml } from '../js/pages/typing/homeHtml.js';
import { booksHtml } from '../js/pages/typing/booksHtml.js';
import { lessonsHtml } from '../js/pages/typing/lessonsHtml.js';
import { badgesHtml } from '../js/pages/typing/badgesHtml.js';
import { flashDay } from '../js/pages/quiz/flash/flashDay.js';

const SRC = ['scripts/build-typing.mjs', 'data/books', 'js/data/typingLessons.js'];
const EXAMPLE = 'a-christmas-carol';

export function typingLastmod(lastCommitDate) {
  return SRC.map(p => lastCommitDate(p)).sort().pop();
}

export function buildTypingPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml }) {
  const url = `${SITE}/skills/typing/`;
  const books = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'books', 'index.json'), 'utf8'));
  for (const b of books) {
    if (!fs.existsSync(path.join(ROOT, 'data', 'books', b.slug, `${Math.floor((b.pages - 1) / TYPING.CHUNK)}.json`))) throw new Error(`typing: data/books/${b.slug} is missing pages (run scripts/import-books.mjs)`);
  }
  const bookRows = books.map(b => `<tr><th scope="row"><span${b.lang ? ` lang="${b.lang}"` : ''}>${esc(b.title)}</span>${b.lang ? ` (${esc(t(`typ.lang.${b.lang}`))})` : ''}</th><td>${esc(b.author)}</td><td>${b.year}</td><td>${fmtNum(b.pages)}</td><td>${esc(t('typ.about', { time: fmtDur(pageMinutes(b, b.pages, TYPING.WPM_DEFAULT)) }))}</td></tr>`);
  const keysOf = (kb, f) => TYPING_LAYOUTS[kb].rows.flat().filter(k => k[2] === f).map(k => (/[a-z]/.test(k[0]) ? k[0].toUpperCase() : k[0])).join(' ');
  const fingerRows = kb => [...TYPING_FINGERS.map(f => [t(`typ.finger.${f}`), keysOf(kb, f)]), [t('typ.finger.th'), t('typ.keySpace')]];
  const fingerTable = kb => `<div class="typ-table-wrap">
      <table class="typ-table typ-finger-table">
        <thead><tr><th scope="col">${esc(t('typ.colFinger'))}</th><th scope="col">${esc(t('typ.colKeys'))}</th></tr></thead>
        <tbody>${fingerRows(kb).map(([name, keys]) => `
          <tr><th scope="row">${esc(name)}</th><td translate="no">${esc(keys)}</td></tr>`).join('')}
        </tbody>
      </table>
      </div>`;
  const faq = [1, 2, 3, 4, 5].map(i => [t(`typ.faq${i}q`), t(`typ.faq${i}a`)]);
  const modified = typingLastmod(lastCommitDate);
  const published = firstPublishDate('typing', 'scripts/build-typing.mjs');
  const pagesAll = books.reduce((n, b) => n + b.pages, 0);
  const store = { books: {}, lessons: {} };
  const today = flashDay();
  const tryBook = books.find(b => b.slug === TYPING.TRY_BOOK);
  if (!tryBook) throw new Error(`typing: the sample book ${TYPING.TRY_BOOK} is not in data/books`);
  const sample = {
    text: JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'books', tryBook.slug, '0.json'), 'utf8')).pages[0],
    title: t('typ.runPage', { title: tryBook.title, page: 1, pages: fmtNum(tryBook.pages) }),
  };
  const example = books.find(b => b.slug === EXAMPLE) || books[Math.floor(books.length / 2)];
  const tiles = [
    ['indigo', fmtNum(books.length), t('typ.tile.books', { count: books.length })],
    ['teal', fmtNum(pagesAll), t('typ.tile.pages', { count: pagesAll })],
    ['tang', fmtNum(TYPING_LESSONS.length), t('typ.tile.lessons', { count: TYPING_LESSONS.length })],
    ['peri', t('typ.tile.free'), t('typ.tile.freeSub')],
  ];
  const hero = `<section class="typ-hero">
      <div class="typ-hero-a">
        <p class="typ-kick">${esc(t('typ.h1'))} <span class="qb-beta">${esc(t('career.beta'))}</span></p>
        <h1 class="typ-h1">${esc(t('typ.heroTitle'))}</h1>
        <p class="typ-hero-p">${esc(t('typ.heroText'))}</p>
        <p class="typ-hero-btns"><a class="typ-btn" href="#books">${esc(t('typ.pickBook'))}</a><a class="typ-btn2" href="#lessons">${esc(t('typ.heroLessons'))}</a></p>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
      </div>
      <ul class="typ-tiles">${tiles.map(([hue, big, small]) => `
        <li class="typ-tile typ-tile-${hue}"><strong>${esc(big)}</strong><span>${esc(small)}</span></li>`).join('')}
      </ul>
    </section>`;
  const body = `
    <section class="typ-page">
      <div id="typ-home" class="typ-home">${homeHtml(store, books, null)}</div>
      <div id="typ-app" class="typ-app" data-try="${esc(JSON.stringify(sample))}">${runHtml({ run: newRun('try', sample.text, { title: sample.title, lang: '' }), store })}</div>
      <noscript><p>${esc(t('typ.noscript'))}</p></noscript>
      <h2 id="books" class="typ-h2" tabindex="-1">${esc(t('typ.pickBook'))}</h2>
      <p class="typ-lede">${esc(t('typ.libIntro', { count: books.length, pages: fmtNum(pagesAll), size: TYPING.PAGE, wpm: TYPING.WPM_DEFAULT }))}</p>
      <div id="typ-books" class="typ-books">${booksHtml(books, store, today, { lang: 'all', sort: 'short', all: false })}</div>
      <details class="typ-fold">
        <summary>${esc(t('typ.libAll', { n: fmtNum(books.length) }))}</summary>
        <div class="typ-table-wrap">
        <table class="typ-table">
          <thead><tr><th scope="col">${esc(t('typ.colBook'))}</th><th scope="col">${esc(t('typ.colAuthor'))}</th><th scope="col">${esc(t('typ.colYear'))}</th><th scope="col">${esc(t('typ.colPages'))}</th><th scope="col">${esc(t('typ.colTime'))}</th></tr></thead>
          <tbody>
            ${bookRows.join('\n            ')}
          </tbody>
        </table>
        </div>
      </details>
      <section class="typ-band" aria-labelledby="how">
        <div class="typ-band-a">
          <h2 id="how" class="typ-h2">${esc(t('typ.howTitle'))}</h2>
          <ol class="typ-how">${[1, 2, 3, 4].map(i => `
            <li><strong>${esc(t(`typ.how${i}t`))}</strong><span>${esc(t(`typ.how${i}`))}</span></li>`).join('')}
          </ol>
        </div>
        <div class="typ-ex">
          <p class="typ-ex-tag">${esc(t('typ.example'))}</p>
          <h3 class="typ-ex-h">${esc(example.title)}, ${esc(t('typ.pagesN', { count: example.pages, n: fmtNum(example.pages) }))}</h3>
          <p class="typ-ex-sub">${esc(t('typ.exSub'))}</p>
          <ul class="typ-ex-paces">${paceOptions(example, example.pages, TYPING.WPM_DEFAULT).map(o => `
            <li class="typ-ex-${o.id}"><strong>${esc(t(`typ.pace.${o.id}`))}</strong><span>${esc(t('typ.daysN', { count: o.days }))}</span><b>${fmtNum(o.perDay)}</b><span>${esc(t('typ.pagesADay', { count: o.perDay }))}</span></li>`).join('')}
          </ul>
          <p class="typ-ex-note">${esc(t('typ.howMiss'))}</p>
        </div>
      </section>
      <section class="typ-lessband" aria-labelledby="lessons">
        <h2 id="lessons" class="typ-h2" tabindex="-1">${esc(t('typ.lessonsTitle'))}</h2>
        <p class="typ-lede">${esc(t('typ.lessonsIntro', { count: TYPING_LESSONS.length }))} ${esc(t('typ.lessonsLead'))}</p>
        <div id="typ-lessons" class="typ-lessons">${lessonsHtml({ store })}</div>
      </section>
      <h2 id="badges" class="typ-h2">${esc(t('typ.badgesTitle'))}</h2>
      <div id="typ-badges" class="typ-badges">${badgesHtml(store, 'qwerty', today)}</div>
      <details class="typ-fold">
        <summary id="fingers">${esc(t('typ.fingersTitle'))}</summary>
        <p>${esc(t('typ.fingersIntro'))}</p>
        ${fingerTable('qwerty')}
        <h3 id="azerty">${esc(t('typ.kb.azerty'))}</h3>
        <p>${esc(t('typ.fingersAzerty'))}</p>
        ${fingerTable('azerty')}
      </details>
      <section class="cert-faq typ-faq">
        <h2 class="typ-h2">${esc(t('typ.faqTitle'))}</h2>
        <div class="typ-faq-grid">
          <div class="typ-faq-dark" id="speed">
            <h3>${esc(t('typ.measureTitle'))}</h3>
            <p>${esc(t('typ.measure', { word: TYPING.WORD, idle: TYPING.IDLE_MS / 1000 }))}</p>
          </div>${faq.map(([q, a]) => `
          <div class="cert-faq-item">
            <h3>${esc(q)}</h3>
            <p>${esc(a)}</p>
          </div>`).join('')}
        </div>
      </section>
    </section>
    <p class="cs-back"><a href="/">${t('common.backToAllCerts')}</a></p>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('os.breadcrumb'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('typ.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('typ.pageTitle'), 'description': t('typ.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills', 'typing'), { recursive: true });
  writeClean(path.join(ROOT, 'skills', 'typing', 'index.html'), buildStaticPageHtml({
    url, title: t('typ.pageTitle'), desc: t('typ.pageDesc'), jsonLd,
    h1: t('typ.h1'), heroHtml: hero, bodyHtml: body, containerClass: 'container-typ',
    afterScripts: '<script type="module" src="/js/pages/typing/initTyping.js"></script>',
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('os.breadcrumb'))}</a> <span aria-hidden="true">›</span> ${esc(t('typ.breadcrumb'))}</nav>`,
  }));
  // The page moved from /typing/ to /skills/typing/ (owner 2026-12-28). GitHub Pages cannot send a
  // 301, so the old address keeps a tiny noindex page that moves the visitor on at once (hash and
  // query kept) and names the new address as canonical, which search engines treat as a redirect.
  fs.mkdirSync(path.join(ROOT, 'typing'), { recursive: true });
  writeClean(path.join(ROOT, 'typing', 'index.html'), `<!DOCTYPE html>
<html lang="en" data-shell="1">
<head>
  <meta charset="utf-8">
  <title>${esc(t('typ.pageTitle'))}</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${url}">
  <meta http-equiv="refresh" content="0; url=/skills/typing/">
  <script>location.replace('/skills/typing/' + location.search + location.hash)</script>
</head>
<body><p><a href="/skills/typing/">${esc(t('typ.pageTitle'))}</a></p></body>
</html>
`);
  return { url, lastmod: modified, books: books.length };
}
