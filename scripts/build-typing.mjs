// Generates the typing practice page, called from build-seo.mjs with its helpers (see "Typing
// practice" in CLAUDE.md):
//   typing/index.html  indexable static page: intro, the #typ-app mount for the book challenges
//                      and key lessons (js/pages/typing/initTyping.js), how a challenge works,
//                      the library table (from data/books/index.json, written by
//                      scripts/import-books.mjs), the lesson list, the finger chart (from
//                      js/data/typingKeys.js), how speed is counted, and a visible FAQ that
//                      matches its FAQPage JSON-LD. Every number comes from the data, never typed.
// Every visible string is an i18n key (typ.*); book titles and authors are data.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { TYPING } from '../js/data/typing.js';
import { TYPING_LESSONS } from '../js/data/typingLessons.js';
import { TYPING_LAYOUTS, TYPING_FINGERS } from '../js/data/typingKeys.js';
import { lessonName } from '../js/pages/typing/lessonName.js';
import { pageMinutes } from '../js/pages/typing/pageMinutes.js';
import { fmtDur } from '../js/pages/typing/fmtDur.js';

const SRC = ['scripts/build-typing.mjs', 'data/books', 'js/data/typingLessons.js'];

export function typingLastmod(lastCommitDate) {
  return SRC.map(p => lastCommitDate(p)).sort().pop();
}

export function buildTypingPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml }) {
  const url = `${SITE}/typing/`;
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
  const body = `
    <section class="cs-about typ-page">
      <p class="cert-byline">${bylineHtml(modified, published)}</p>
      <p>${esc(t('typ.intro'))}</p>
      <h2 id="start">${esc(t('typ.appTitle'))}</h2>
      <div id="typ-app" class="typ-app"><noscript><p>${esc(t('typ.noscript'))}</p></noscript></div>
      <h2 id="how">${esc(t('typ.howTitle'))}</h2>
      <ol class="typ-how">${[1, 2, 3, 4].map(i => `
        <li>${esc(t(`typ.how${i}`))}</li>`).join('')}
      </ol>
      <h2 id="library">${esc(t('typ.libTitle'))}</h2>
      <p>${esc(t('typ.libIntro', { count: books.length, pages: fmtNum(books.reduce((n, b) => n + b.pages, 0)), size: TYPING.PAGE, wpm: TYPING.WPM_DEFAULT }))}</p>
      <div class="typ-table-wrap">
      <table class="typ-table">
        <thead><tr><th scope="col">${esc(t('typ.colBook'))}</th><th scope="col">${esc(t('typ.colAuthor'))}</th><th scope="col">${esc(t('typ.colYear'))}</th><th scope="col">${esc(t('typ.colPages'))}</th><th scope="col">${esc(t('typ.colTime'))}</th></tr></thead>
        <tbody>
          ${bookRows.join('\n          ')}
        </tbody>
      </table>
      </div>
      <h2 id="lessons">${esc(t('typ.lessonsTitle'))}</h2>
      <p>${esc(t('typ.lessonsIntro', { count: TYPING_LESSONS.length }))}</p>
      <ol class="typ-lesson-list">${TYPING_LESSONS.map(l => `
        <li translate="no">${esc(lessonName(l))}</li>`).join('')}
      </ol>
      <h2 id="fingers">${esc(t('typ.fingersTitle'))}</h2>
      <p>${esc(t('typ.fingersIntro'))}</p>
      ${fingerTable('qwerty')}
      <h3 id="azerty">${esc(t('typ.kb.azerty'))}</h3>
      <p>${esc(t('typ.fingersAzerty'))}</p>
      ${fingerTable('azerty')}
      <h2 id="speed">${esc(t('typ.measureTitle'))}</h2>
      <p>${esc(t('typ.measure', { word: TYPING.WORD, idle: TYPING.IDLE_MS / 1000 }))}</p>
      <section class="cert-faq">
        <h2 class="cert-section-title">${esc(t('typ.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="cert-faq-item">
          <h3>${esc(q)}</h3>
          <p>${esc(a)}</p>
        </div>`).join('')}
      </section>
    </section>
    <p class="cs-back"><a href="/">${t('common.backToAllCerts')}</a></p>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('typ.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('typ.pageTitle'), 'description': t('typ.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'typing'), { recursive: true });
  writeClean(path.join(ROOT, 'typing', 'index.html'), buildStaticPageHtml({
    url, title: t('typ.pageTitle'), desc: t('typ.pageDesc'), jsonLd,
    h1: t('typ.h1'), tagline: t('typ.tagline'), bodyHtml: body, containerClass: 'container-typ',
    afterScripts: '<script type="module" src="/js/pages/typing/initTyping.js"></script>',
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> ${esc(t('typ.breadcrumb'))}</nav>`,
  }));
  return { url, lastmod: modified, books: books.length };
}
