// Generates the teacher links pages, called from build-seo.mjs with its helpers (see "Teacher
// links" in CLAUDE.md):
//   teachers/index.html   indexable static page: what class links are, how they work, the
//                         #teach-app builder and #teach-results "Add up results" mounts for
//                         js/pages/teachers/initTeachers.js, and a visible FAQ that matches its
//                         FAQPage JSON-LD
//   class/index.html      noindex SPA route shell for the student page /class/?t=...&q=...
//                         (js/pages/class/initClass.js), canonical to /teachers/, the same card
// Every visible string is an i18n key (teach.*).
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { CLASS } from '../js/data/classQuiz.js';

export function buildTeachersPages({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, buildSpaShellHtml, writeClean }) {
  const url = `${SITE}/teachers/`;
  const faq = [1, 2, 3, 4, 5].map(i => [t(`teach.faq${i}q`), t(`teach.faq${i}a`, { max: CLASS.MAX })]);
  const body = `
    <section class="cs-about">
      <p>${esc(t('teach.intro'))}</p>
      <h2>${esc(t('teach.howTitle'))}</h2>
      <ol>${[1, 2, 3, 4].map(i => `
        <li>${esc(t(`teach.how${i}`, { max: CLASS.MAX }))}</li>`).join('')}
      </ol>
    </section>
    <h2>${esc(t('teach.makeTitle'))}</h2>
    <div id="teach-app"><noscript><p>${esc(t('teach.noscript'))}</p></noscript></div>
    <h2 id="results">${esc(t('teach.resultsTitle'))}</h2>
    <p>${esc(t('teach.resultsIntro'))}</p>
    <div id="teach-results"></div>
    <section class="cs-about">
      <h2>${esc(t('teach.faqTitle'))}</h2>${faq.map(([q, a]) => `
      <h3>${esc(q)}</h3>
      <p>${esc(a)}</p>`).join('')}
    </section>
    <p class="cs-back"><a href="/">${t('common.backToAllCerts')}</a></p>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('teach.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('teach.pageTitle'), 'description': t('teach.pageDesc'), 'url': url, 'publisher': ORG,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'teachers'), { recursive: true });
  writeClean(path.join(ROOT, 'teachers', 'index.html'), buildStaticPageHtml({
    url, title: t('teach.pageTitle'), desc: t('teach.pageDesc'), jsonLd,
    h1: t('teach.h1'), tagline: t('teach.tagline'), bodyHtml: body, containerClass: 'container-teach',
    afterScripts: '<script type="module" src="/js/pages/teachers/initTeachers.js"></script>',
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> ${esc(t('teach.breadcrumb'))}</nav>`,
  }));
  fs.mkdirSync(path.join(ROOT, 'class'), { recursive: true });
  writeClean(path.join(ROOT, 'class', 'index.html'), buildSpaShellHtml({
    url: `${SITE}/class/`, canonical: url,
    title: t('teach.classMetaTitle'), desc: t('teach.classMetaDesc'),
    ogImage: `${SITE}/icons/og/site.png`, ogAlt: 'QuizBuffet',
  }));
  return url;
}
