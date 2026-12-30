// The shorthand page, called from build-seo.mjs (see "Shorthand" in CLAUDE.md). Checks every form
// in js/data/shorthand.js against the 1916 plates (checkStrokes: direction, curve side, lengths,
// pairs told apart; the build throws on a problem) and writes skills/shorthand/index.html: an
// indexable static page in the hub's navy and gold with the game box (#sh-app, drawn here by the
// same homeHtml the browser uses, buttons disabled until js/pages/shorthand/initShorthand.js
// runs), the credit and not-connected lines, how it works, every stroke and word-sign of lessons
// 1 and 2 drawn from the data, five sample questions with answers, and a FAQ matching its FAQPage.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { SH } from '../js/data/shorthand.js';
import { homeHtml } from '../js/pages/shorthand/homeHtml.js';
import { strokeSvg } from '../js/pages/shorthand/strokeSvg.js';
import { itemName } from '../js/pages/shorthand/itemName.js';
import { itemLook } from '../js/pages/shorthand/itemLook.js';
import { checkStrokes } from '../js/pages/shorthand/checkStrokes.js';
import { FONTS } from './build-other-side.mjs';

// Sample questions on the static page: an item and what is asked about it.
const SAMPLES = ['k', 'd', 'w:go', 'v:a3', 'b'];

export function buildShorthandPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml, certifications }) {
  if (certifications.some(c => c.slug === 'shorthand')) throw new Error('a cert slug may never be "shorthand"');
  const bad = checkStrokes();
  if (bad.length) throw new Error(`shorthand forms do not match the 1916 plates:\n  ${bad.join('\n  ')}`);
  const url = `${SITE}${SH.PATH}`;
  const modified = [lastCommitDate('scripts/build-shorthand.mjs'), lastCommitDate('js/data/shorthand.js'), lastCommitDate('js/pages/shorthand')].sort().pop();
  const published = firstPublishDate('skills/shorthand', 'scripts/build-shorthand.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`sh.faq${i}q`), t(`sh.faq${i}a`)]);
  const fig = id => {
    const brief = id.startsWith('w:');
    return `<li class="sh-card">${strokeSvg(id, { label: `${itemName(id)}: ${itemLook(id)}` })}<p class="sh-name"${brief ? ' lang="en"' : ''}>${esc(itemName(id))}</p><p class="sh-look">${esc(itemLook(id))}</p></li>`;
  };
  const groups = SH.UNITS.map(u => `
        <h3 class="sh-group-h">${esc(t(`sh.unit.${u.id}`))}</h3>
        <ul class="sh-cards">${u.items.map(fig).join('')}</ul>`).join('');
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('sh.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('sh.h1'))}</h1>
      <p class="mm-tagline">${esc(t('sh.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page sh-page">
      <div id="sh-app" class="mm-app sh-app" data-view="home">${homeHtml({ u: {}, plays: 0, g: true }, false)}
        <noscript><p class="mm-note">${esc(t('sh.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('sh.credit'))} <a href="${SH.SOURCE}" rel="noopener">${esc(t('sh.creditLink'))}</a></p>
      <p class="mm-credit">${esc(t('sh.notAffiliated'))}</p>
      <section class="mm-sec" aria-labelledby="sh-how-h">
        <h2 id="sh-how-h">${esc(t('sh.howTitle'))}</h2>
        <ol class="mm-how">${[1, 2, 3, 4].map(i => `<li>${esc(t(`sh.how${i}`, { pct: Math.round(SH.PASS * 100) }))}</li>`).join('')}</ol>
      </section>
      <section class="mm-sec" aria-labelledby="sh-alpha-h">
        <h2 id="sh-alpha-h">${esc(t('sh.alphaTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('sh.alphaLead'))}</p>${groups}
      </section>
      <section class="mm-sec" aria-labelledby="sh-samples-h">
        <h2 id="sh-samples-h">${esc(t('sh.sampleTitle'))}</h2>
        <ol class="mm-samples sh-samples">${SAMPLES.map(id => `
          <li><p>${esc(t(id.startsWith('w:') ? 'sh.qWord' : 'sh.qSound'))}</p><div class="sh-show">${strokeSvg(id, { label: t('sh.formLabel') })}</div><details><summary>${esc(t('sh.showAnswer'))}</summary><p><b${id.startsWith('w:') ? ' lang="en"' : ''}>${esc(itemName(id))}</b>: ${esc(itemLook(id))}</p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="sh-faq-h">
        <h2 id="sh-faq-h">${esc(t('sh.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('at.otherLine'))} <a href="/skills/">${esc(t('at.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('sh.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('sh.pageTitle'), 'description': t('sh.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': { '@type': 'Book', 'name': 'Gregg Shorthand: A Light-Line Phonography for the Million, New and Revised Edition', 'author': { '@type': 'Person', 'name': 'John Robert Gregg' }, 'publisher': { '@type': 'Organization', 'name': 'The Gregg Publishing Company' }, 'datePublished': '1916', 'url': SH.SOURCE } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills', 'shorthand'), { recursive: true });
  writeClean(path.join(ROOT, 'skills', 'shorthand', 'index.html'), buildStaticPageHtml({
    url, title: t('sh.pageTitle'), desc: t('sh.pageDesc'), jsonLd, h1: t('sh.h1'), tagline: t('sh.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub sh-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('sh.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/shorthand/initShorthand.js"></script>',
  }));
  return { url, lastmod: modified, forms: SH.UNITS.reduce((s, u) => s + u.items.length, 0) };
}
