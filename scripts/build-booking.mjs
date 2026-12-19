// "How to book it" pages (owner plan section 17), called from build-seo.mjs with its helpers.
// One indexable page per cert that carries a `booking` field in js/data/certifications/<slug>.js:
//   <slug>/how-to-book/index.html   who runs the exam, where to register, account, cost, online or
//                                   test center, ID, reschedule, retakes, the booking steps, and
//                                   the official pages every fact was checked on, with the date.
// `booking` is build-time only (never in LIGHT_FIELDS/FULL_FIELDS). Template text is i18n keys
// (book.*); the facts themselves are written in the cert's language in the cert file.
// Returns [{ loc, lastmod }] for the sitemap.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';

export const BOOK_SLUG = 'how-to-book';

const ROWS = [
  ['runBy', 'book.rowRunBy'], ['register', 'book.rowRegister'], ['account', 'book.rowAccount'],
  ['cost', 'book.rowCost'], ['delivery', 'book.rowDelivery'], ['id', 'book.rowId'],
  ['reschedule', 'book.rowReschedule'], ['retake', 'book.rowRetake'],
];

export function bookingUrl(cert) { return `/${cert.slug}/${BOOK_SLUG}/`; }

export function buildBookingPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, certifications, lastCommitDate, firstPublishDate, bylineHtml, displayDate, datedSwitch = () => '' }) {
  const out = [];
  for (const cert of certifications) {
    if (cert.domains.some(d => d.slug === BOOK_SLUG)) throw new Error(`${cert.slug}: a domain slug "${BOOK_SLUG}" collides with the booking page`);
    const b = cert.booking;
    if (!b) continue;
    const lang = String(cert.lang || 'en').toLowerCase();
    if (lang !== 'en') throw new Error(`${cert.slug}: booking pages are English only for now (buildStaticPageHtml writes lang="en")`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.checked || '')) throw new Error(`${cert.slug}: booking.checked must be an ISO date`);
    if (!(b.sources || []).length) throw new Error(`${cert.slug}: booking.sources is empty`);
    const T = (k, v) => t(k, v, lang);
    const esc = htmlEscape;
    // booking.name: optional short test name for the title and the cert page link (else the exam code).
    const vars = { name: cert.name, code: b.name || cert.code };
    const rel = `js/data/certifications/${cert.slug}.js`;
    // A dated change (scripts/lib/resolveDated.mjs) that already switched changed the page that day.
    const modified = [lastCommitDate(rel), datedSwitch(cert.slug)].sort().pop();
    const published = firstPublishDate(`${cert.slug}/${BOOK_SLUG}`, rel);
    const checked = displayDate(b.checked, cert);
    const url = `${SITE}${bookingUrl(cert)}`;
    const title = T('book.title', vars);
    const desc = T('book.desc', { ...vars, date: checked });
    const h1 = T('book.h1', vars);
    const rows = ROWS.filter(([f]) => b[f]).map(([f, k]) => {
      const link = f === 'register' && b.registerUrl ? ` <a href="${esc(b.registerUrl)}" rel="noopener" target="_blank">${T('book.registerLink')}</a>` : '';
      return `<tr><th scope="row">${esc(T(k))}</th><td>${esc(b[f])}${link}</td></tr>`;
    }).join('\n          ');
    const steps = (b.steps || []).map(s => `<li>${esc(s)}</li>`).join('\n        ');
    const sources = b.sources.map(s => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.name)}</a></li>`).join('\n        ');
    const body = `
    <section class="cs-about book-page">
      <p class="cert-byline">${bylineHtml(modified, published, cert)}</p>
      <p class="book-checked"><time datetime="${b.checked}">${T('book.checked', { date: checked })}</time></p>
      <h2>${T('book.detailsTitle')}</h2>
      <table class="cert-exam-table book-table">
        <tbody>
          ${rows}
        </tbody>
      </table>
      ${steps ? `<h2>${T('book.stepsTitle')}</h2>
      <ol class="book-steps">
        ${steps}
      </ol>` : ''}
      <h2>${T('book.sourcesTitle')}</h2>
      <p>${T('book.sourcesIntro', { date: checked })}</p>
      <ul class="book-sources">
        ${sources}
      </ul>
      <p class="book-note">${T('book.note')}</p>
      <h2>${T('book.practiceTitle')}</h2>
      <p><a href="/${cert.slug}/">${esc(T('book.practiceLink', vars))}</a></p>
    </section>`;
    const crumbs = [
      { '@type': 'ListItem', 'position': 1, 'name': T('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': cert.name, 'item': `${SITE}/${cert.slug}/` },
      { '@type': 'ListItem', 'position': 3, 'name': T('book.breadcrumb'), 'item': url },
    ];
    const jsonLd = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', 'itemListElement': crumbs },
      { '@type': 'WebPage', 'name': title, 'headline': h1, 'description': desc, 'url': url, 'inLanguage': 'en-US',
        'datePublished': published, 'dateModified': modified, 'lastReviewed': b.checked,
        'about': { '@type': 'EducationalOccupationalCredential', 'name': cert.name },
        'citation': b.sources.map(s => s.url), 'publisher': ORG },
    ] };
    const dir = path.join(ROOT, cert.slug, BOOK_SLUG);
    fs.mkdirSync(dir, { recursive: true });
    writeClean(path.join(dir, 'index.html'), buildStaticPageHtml({ url, title, desc, jsonLd, h1, tagline: T('book.tagline'), bodyHtml: body,
      ogImage: `${SITE}/icons/og/${cert.slug}.png`, ogImageAlt: cert.name,
      breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${T('common.home')}</a> <span aria-hidden="true">›</span> <a href="/${cert.slug}/">${esc(cert.name)}</a> <span aria-hidden="true">›</span> ${T('book.breadcrumb')}</nav>` }));
    out.push({ loc: url, lastmod: modified });
  }
  return out;
}

// Link from the cert page to its booking page ('' when the cert has none).
export function bookingLinkHtml(cert, htmlEscape) {
  if (!cert.booking) return '';
  const lang = String(cert.lang || 'en').toLowerCase();
  return `<p class="cert-book"><a href="${bookingUrl(cert)}">${htmlEscape(t('book.certLink', { name: cert.name, code: cert.booking.name || cert.code }, lang))}</a></p>`;
}
