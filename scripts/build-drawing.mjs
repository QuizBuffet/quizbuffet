// The drawing and cursive page, called from build-seo.mjs (see "Drawing and cursive" in
// CLAUDE.md). Checks every letter model in js/data/spencerGlyphs.js against the Spencerian Key
// (the 52 degree slant of each straight downstroke, each letter's height, a perfect trace scores
// high and a trace the wrong way fails) and writes skills/drawing/index.html: an indexable static
// page in the hub's navy and gold with the game box (#dr-app, drawn here by the same homeHtml the
// browser uses, buttons disabled until js/pages/drawing/initDrawing.js runs), how it works,
// Spencer's eight principles, six sample letters drawn as SVG with their strokes, Ruskin's
// exercises, where the lessons come from, and a FAQ that matches its FAQPage JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { DR } from '../js/data/drawing.js';
import { GLYPHS } from '../js/data/spencerGlyphs.js';
import { homeHtml } from '../js/pages/drawing/homeHtml.js';
import { LEAN, shear } from '../js/pages/drawing/shear.js';
import { glyphFit } from '../js/pages/drawing/glyphFit.js';
import { curvesD } from '../js/pages/drawing/curvesD.js';
import { sampleStroke } from '../js/pages/drawing/sampleStroke.js';
import { traceScore } from '../js/pages/drawing/traceScore.js';
import { itemName } from '../js/pages/drawing/itemName.js';
import { heightText } from '../js/pages/drawing/heightText.js';
import { FONTS } from './build-other-side.mjs';

const SAMPLES = ['i', 'n', 'o', 't', 'l', 'g'];

// Every letter model checked; the build throws on the first one that breaks a rule of the Key.
export function checkGlyphs() {
  const slant = (Math.atan(1 / LEAN) * 180) / Math.PI;
  if (Math.abs(slant - DR.SLANT) > 0.01) throw new Error(`drawing: slant ${slant} is not ${DR.SLANT} degrees`);
  const inLessons = DR.LESSONS.flatMap(l => l.items);
  for (const id of inLessons) if (!GLYPHS[id]) throw new Error(`drawing: lesson item ${id} has no glyph`);
  for (const [id, g] of Object.entries(GLYPHS)) {
    if (!inLessons.includes(id)) throw new Error(`drawing: glyph ${id} is in no lesson`);
    const pts = g.s.flat(2);
    const lo = Math.min(...pts.map(p => p[1])); const hi = Math.max(...pts.map(p => p[1]));
    if (Math.abs(lo - g.h[0]) > 0.0201 || Math.abs(hi - g.h[1]) > 0.0201) throw new Error(`drawing: ${id} spans ${lo} to ${hi}, the Key says ${g.h}`);
    // straight downstrokes: runs of points on one x, at least 0.12 space long (the short top stroke of c), leaned to 52 degrees
    let runs = 0;
    for (const sec of g.s.flat(1)) {
      for (let i = 0; i < sec.length - 1; i++) {
        let j = i;
        while (j + 1 < sec.length && sec[j + 1][0] === sec[i][0]) j += 1;
        if (j > i && Math.abs(sec[j][1] - sec[i][1]) >= 0.12) {
          const [ax, ay] = shear(sec[i]); const [bx, by] = shear(sec[j]);
          const ang = (Math.atan2(Math.abs(by - ay), Math.abs(bx - ax)) * 180) / Math.PI;
          if (Math.abs(ang - DR.SLANT) > 0.01) throw new Error(`drawing: ${id} has a downstroke at ${ang} degrees`);
          runs += 1;
        }
        i = Math.max(i, j - 1);
      }
    }
    const firsts = g.a.filter(n => n === 1).length - (g.up ? 1 : 0) - (g.bar ? 1 : 0);
    if (runs < Math.min(firsts, 1)) throw new Error(`drawing: ${id} has ${runs} straight downstrokes for ${firsts} first principles`);
    for (const f of g.f) if (t(`dr.fault.${f}`) === `dr.fault.${f}`) throw new Error(`drawing: ${id} fault ${f} has no text`);
    // a perfect trace passes well, the same trace the wrong way does not
    const { strokes } = glyphFit(id, 600, 400);
    const guide = strokes.map(st => sampleStroke(st, 0.06));
    const ink = strokes.map(st => sampleStroke(st, 0.03));
    const good = traceScore(guide, ink, DR.TOL).score;
    const back = traceScore(guide, ink.map(st => [...st].reverse()), DR.TOL).score;
    if (good < 95 || back >= DR.PASS) throw new Error(`drawing: ${id} trace check failed (${good} forward, ${back} backward)`);
  }
  return Object.keys(GLYPHS).length;
}

// A letter for the static page: ruled line, head line and the letter, no animation.
function glyphSvg(id, w, h) {
  const { strokes, map, rx } = glyphFit(id, w, h);
  const r1 = v => Math.round(v * 10) / 10;
  const rule = y => { const py = r1(map([0, y])[1]); return `<line x1="${r1(rx[0])}" x2="${r1(rx[1])}" y1="${py}" y2="${py}"/>`; };
  return `<svg class="dr-sample-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${itemName(id)}"><g class="dr-sample-rules">${rule(0)}${rule(1)}</g>${strokes.map(st => `<path d="${curvesD(st, map)}"/>`).join('')}</svg>`;
}

export function buildDrawingPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml }) {
  const count = checkGlyphs();
  const url = `${SITE}${DR.PATH}`;
  const modified = [lastCommitDate('scripts/build-drawing.mjs'), lastCommitDate('js/data/spencerGlyphs.js'), lastCommitDate('js/data/drawing.js')].sort().pop();
  const published = firstPublishDate('skills/drawing', 'scripts/build-drawing.mjs');
  const faq = [1, 2, 3, 4].map(i => [t(`dr.faq${i}q`), t(`dr.faq${i}a`)]);
  const hero = `
    <header class="mm-hero">
      <p class="mm-kicker">${esc(t('dr.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
      <h1 class="mm-title">${esc(t('dr.h1'))}</h1>
      <p class="mm-tagline">${esc(t('dr.tagline'))}</p>
    </header>`;
  const body = `
    <div class="mm-page dr-page">
      <div id="dr-app" class="mm-app dr-app" data-view="home">${homeHtml({ c: {}, d: {}, p: {} }, false)}
        <noscript><p class="mm-note">${esc(t('dr.noscript'))}</p></noscript>
      </div>
      <p class="mm-credit">${esc(t('dr.credit1'))} <a href="${DR.SPENCER}" rel="noopener">${esc(t('dr.creditLink1'))}</a></p>
      <p class="mm-credit">${esc(t('dr.credit2'))} <a href="${DR.RUSKIN}" rel="noopener">${esc(t('dr.creditLink2'))}</a></p>
      <section class="mm-sec" aria-labelledby="dr-how-h">
        <h2 id="dr-how-h">${esc(t('dr.howTitle'))}</h2>
        <ol class="mm-how">${[1, 2, 3, 4].map(i => `<li>${esc(t(`dr.how${i}`))}</li>`).join('')}</ol>
      </section>
      <section class="mm-sec" aria-labelledby="dr-pr-h">
        <h2 id="dr-pr-h">${esc(t('dr.principlesTitle'))}</h2>
        <p>${esc(t('dr.principlesIntro', { slant: DR.SLANT }))}</p>
        <ol class="mm-how">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<li>${esc(t(`dr.principle.${n}`))}</li>`).join('')}</ol>
      </section>
      <section class="mm-sec" aria-labelledby="dr-s-h">
        <h2 id="dr-s-h">${esc(t('dr.sampleTitle'))}</h2>
        <ol class="mm-samples dr-samples">${SAMPLES.map(id => `
          <li><p class="mm-lab">${esc(itemName(id))}</p>${glyphSvg(id, 260, 150)}<details><summary>${esc(t('dr.showStrokes'))}</summary><p>${esc(t('dr.made', { list: GLYPHS[id].a.map(n => t(`dr.principle.${n}`)).join(', ') }))}. ${esc(heightText(id))}.</p></details></li>`).join('')}
        </ol>
      </section>
      <section class="mm-sec" aria-labelledby="dr-ex-h">
        <h2 id="dr-ex-h">${esc(t('dr.exTitle'))}</h2>
        <ul class="mm-how">${DR.EXERCISES.map(ex => `<li><b>${esc(t('dr.exFull', { n: ex.n, name: t(`dr.ex.${ex.id}`) }))}.</b> ${esc(ex.kind === 'prompt' ? t(`dr.p.${ex.id}.lead`) : t(`dr.do.${ex.id}`, { letter: (ex.letters || [''])[0] }))}</li>`).join('')}</ul>
      </section>
      <section class="mm-sec" aria-labelledby="dr-book-h">
        <h2 id="dr-book-h">${esc(t('dr.bookTitle'))}</h2>
        <p class="cert-byline">${bylineHtml(modified, published)}</p>
        <p>${esc(t('dr.book1'))}</p>
        <p>${esc(t('dr.book2'))}</p>
      </section>
      <section class="mm-sec mm-faq" aria-labelledby="dr-faq-h">
        <h2 id="dr-faq-h">${esc(t('dr.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="mm-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}
      </section>
      <p class="mm-other">${esc(t('dr.otherLine'))} <a href="/skills/">${esc(t('dr.otherLink'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('mm.crumbSkills'), 'item': `${SITE}/skills/` },
      { '@type': 'ListItem', 'position': 3, 'name': t('dr.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('dr.pageTitle'), 'description': t('dr.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': [
        { '@type': 'Book', 'name': 'Spencerian Key to Practical Penmanship', 'author': [{ '@type': 'Person', 'name': 'H. C. Spencer' }, { '@type': 'Person', 'name': 'Platt R. Spencer' }], 'datePublished': '1866', 'url': DR.SPENCER },
        { '@type': 'Book', 'name': 'The Elements of Drawing', 'author': { '@type': 'Person', 'name': 'John Ruskin' }, 'datePublished': '1857', 'url': DR.RUSKIN }] },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills', 'drawing'), { recursive: true });
  writeClean(path.join(ROOT, 'skills', 'drawing', 'index.html'), buildStaticPageHtml({
    url, title: t('dr.pageTitle'), desc: t('dr.pageDesc'), jsonLd, h1: t('dr.h1'), tagline: t('dr.tagline'),
    bodyHtml: body, heroHtml: hero, containerClass: 'container-mm os-hub mm-hub dr-hub', headExtra: FONTS,
    breadcrumbHtml: `<nav class="cs-breadcrumb mm-crumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> <a href="/skills/">${esc(t('mm.crumbSkills'))}</a> <span aria-hidden="true">›</span> ${esc(t('dr.breadcrumb'))}</nav>`,
    afterScripts: '<script type="module" src="/js/pages/drawing/initDrawing.js"></script>',
  }));
  return { url, lastmod: modified, count };
}
