// The Other Side hub, called from build-seo.mjs with its helpers (see "The Other Side" in CLAUDE.md).
// Writes skills/index.html, an indexable static page (owner design v3 2026-12-28, a dark navy page
// with gold frames and the owner's paintings): a hero over the desk painting (kicker, title, Play
// and See all buttons, counts), "Ready to play" (the newest live games), a one-minute mental math
// warm-up, "All N skills" (a subject filter, then one "room" per subject), the passport of
// stamps, questions and the way back.
// Live games link to their page; the others say "Coming soon" and are not linked. Games and
// groups are data in js/data/otherSide.js; every visible string is an i18n key (os.*); each game
// needs its painting icons/skills/<id>-400.webp and -800.webp (the build throws without one).
// js/pages/otherSide/initOtherSide.js makes the warm-up, filter and passport work.
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtDate } from '../js/i18n/fmtDate.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { OTHER_SIDE } from '../js/data/otherSide.js';
import { warmSet } from '../js/pages/otherSide/warmSet.js';
import { warmPanelHtml } from '../js/pages/otherSide/warmPanelHtml.js';
import { warmScoreHtml } from '../js/pages/otherSide/warmScoreHtml.js';
import { rudePanelHtml } from '../js/pages/otherSide/rudePanelHtml.js';
import { rudeWarmPool } from './lib/rudeWarmPool.mjs';

// The hub's own type (owner design 2026-12-28): Libre Baskerville headings, Inter text.
// Self-hosted in /fonts/ since 2026-12-28 (owner "make it light" notes), latin only, OFL (fonts/LICENSE.md).
export const FONTS = `
  <link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/libre-baskerville-700-latin.woff2">
  <style>@font-face{font-family:'Inter';font-style:normal;font-weight:400 700;font-display:swap;src:url(/fonts/inter-latin.woff2) format('woff2')}@font-face{font-family:'Libre Baskerville';font-style:normal;font-weight:700;font-display:swap;src:url(/fonts/libre-baskerville-700-latin.woff2) format('woff2')}</style>`;

const READY = 2; // live games in the "Ready to play" spotlight, finished ones (checked) first, then the newest
const IMG = '/icons/skills';
const arrow = '<span aria-hidden="true">&#8594;</span>';
// How far each painting is zoomed inside its frame (the objects sit small in the middle of a dark
// canvas; owner build notes: about 1.5, about 1.1 when the object already fills it).
const ZOOM = { clouds: 1.12, maps: 1.25, anatomy: 1.3, 'sign-language': 1.3, typing: 1.35, piano: 1.35, detective: 1.35, languages: 1.4, knots: 1.45 };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

// A game's painting in its gold frame (decorative: the name is in the text under it), lazy and
// sized so nothing moves when it arrives; sizes is the width it is drawn at.
function picHtml(id, sizes) {
  return `<span class="os-frame"><span class="os-pic" style="--z:${ZOOM[id] || 1.5}"><img src="${IMG}/${id}-800.webp" srcset="${IMG}/${id}-400.webp 400w, ${IMG}/${id}-800.webp 800w" sizes="${sizes}" width="800" height="533" alt="" loading="lazy" decoding="async"></span></span>`;
}

// One card of a room. Live: the whole card is a link with Play now. Coming soon: no link, a
// dashed chip.
function cardHtml(g, esc) {
  const txt = `<h4 class="os-name">${esc(t(`os.game.${g.id}`))}</h4><p class="os-what">${esc(t(`os.game.${g.id}.what`))}</p>`;
  const pic = picHtml(g.id, '(max-width: 899px) 46vw, 380px');
  return g.href
    ? `
            <li><a class="os-card os-live" href="${g.href}">${pic}<span class="os-txt">${g.checked ? '' : `<span class="os-beta os-beta-card">${esc(t('career.beta'))}</span>`}${txt}<span class="os-btn">${esc(t('os.play'))} ${arrow}</span></span></a></li>`
    : `
            <li><div class="os-card">${pic}<div class="os-txt">${txt}<span class="os-chip">${esc(t('os.soon'))}</span></div></div></li>`;
}

// A centred section head: gold kicker, serif title, the gold rule with a diamond, a sub line.
function headHtml(kicker, id, title, esc, sub = '') {
  return `<div class="os-sh"><p class="os-kicker">${esc(kicker)}</p><h2 id="${id}">${esc(title)}</h2><div class="os-rule" aria-hidden="true"><span></span><i></i><span></span></div>${sub ? `<p class="os-count">${esc(sub)}</p>` : ''}</div>`;
}

// What the tests side holds, for the card at the end of the hub (owner: each side has to say what
// is on the other one). The counts are this build's own totals (build-seo.mjs passes them).
const HOME_SIDE = ['practice', 'flash', 'daily', 'social', 'roadmap'];

export function buildOtherSidePage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, certifications, totals }) {
  const testsN = totals.tests, questionsN = totals.questions;
  if (certifications.some(c => c.slug === 'skills')) throw new Error('a cert slug may never be "skills" (it is the Other Side hub)');
  const url = `${SITE}${OTHER_SIDE.HUB}`;
  const games = OTHER_SIDE.GAMES;
  for (const g of games) {
    if (!OTHER_SIDE.GROUPS.includes(g.group)) throw new Error(`otherSide.js: ${g.id} has unknown group ${g.group}`);
    for (const w of [400, 800]) if (!fs.existsSync(path.join(ROOT, `icons/skills/${g.id}-${w}.webp`))) throw new Error(`Other Side: no painting icons/skills/${g.id}-${w}.webp`);
  }
  const live = games.filter(g => g.href);
  const newest = [...live].sort((a, b) => b.added.localeCompare(a.added));
  const ready = [...newest.filter(g => g.checked), ...newest.filter(g => !g.checked)].slice(0, READY);
  const faq = [1, 2, 3].map(i => [t(`os.faq${i}q`), t(`os.faq${i}a`)]);
  const groups = OTHER_SIDE.GROUPS;
  const total = games.length;
  // rooms in subject order, live games first inside each; the passport numbers follow them
  const rooms = groups.map(gr => {
    const list = games.filter(g => g.group === gr);
    return { gr, list: [...list.filter(g => g.href), ...list.filter(g => !g.href)] };
  });
  const ordered = rooms.flatMap(r => r.list);
  const stats = [
    [fmtNum(total), t('os.statPlan', { count: total })],
    [fmtNum(live.length), t('os.statLive', { count: live.length })],
    [fmtNum(groups.length), t('os.statSubjects', { count: groups.length })],
    [t('os.statFree'), t('os.statFreeSub')],
  ];
  const first = ready[0];
  const hero = `
    <header class="os-hero">
      <picture class="os-art"><img src="${IMG}/other-side-800.webp" srcset="${IMG}/other-side-800.webp 800w, ${IMG}/other-side-1200.webp 1200w" sizes="(max-width: 899px) 100vw, 64vw" width="1200" height="800" alt="" fetchpriority="high" decoding="async"></picture>
      <div class="os-hero-main">
        <p class="os-kicker">${esc(t('os.kicker'))} <span class="os-beta">${esc(t('career.beta'))}</span></p>
        <h1 class="os-title">${esc(t('os.h1'))}</h1>
        <div class="os-rule" aria-hidden="true"><span></span><i></i><span></span></div>
        <p class="os-tagline">${esc(t('os.tagline'))}</p>
        <p class="os-lead">${esc(t('os.intro'))}</p>
        <p class="os-ctas"><a class="os-cta" href="${first.href}">${esc(t('os.playFirst', { game: t(`os.game.${first.id}`) }))} ${arrow}</a><a class="os-cta2" href="#all-skills">${esc(t('os.seeAll', { count: total, n: fmtNum(total) }))}</a></p>
        <ul class="os-stats">${stats.map(([n, l]) => `
          <li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}
        </ul>
      </div>
    </header>`;
  const warm = { qs: warmSet(1), i: 0, right: 0, pick: null };
  // the second warm-up slide: 12 sets of five situations, the first in the page, the rest fetched on "Try 5 more"
  const pool = rudeWarmPool(ROOT);
  fs.writeFileSync(path.join(ROOT, 'data/manners/warm.json'), JSON.stringify(pool));
  const rude = { qs: pool.slice(0, 5), i: 0, right: 0, pick: null };
  const slides = [
    { id: 'math', tab: t('os.game.mental-math'), h: t('os.warmTitle'), lead: t('os.warmLead'), state: warm, panel: warmPanelHtml(warm, true), data: '' },
    { id: 'rude', tab: t('os.game.manners'), h: t('os.rudeTitle'), lead: t('os.rudeLead'), state: rude, panel: rudePanelHtml(rude, true), data: ` data-first="${esc(JSON.stringify(rude.qs))}"` },
  ];
  const stamps = ordered.map((g, i) => {
    const name = t(`os.game.${g.id}`);
    const off = t('os.passEmpty', { game: name });
    return `<li class="os-g-${g.group}" data-game="${g.id}" data-on="${esc(t('os.passStamped', { game: name }))}" data-off="${esc(off)}"><span aria-hidden="true">${i + 1}</span><span class="os-sr">${esc(off)}</span></li>`;
  }).join('');
  const roomsHtml = rooms.map((r, i) => {
    const n = r.list.length; const nLive = r.list.filter(g => g.href).length;
    const kick = nLive
      ? t('os.roomLive', { count: n, num: ROMAN[i], n: fmtNum(n), live: fmtNum(nLive) })
      : t('os.roomSoon', { count: n, num: ROMAN[i], n: fmtNum(n) });
    return `
        <section class="os-room" data-group="${r.gr}" style="--s:${Math.min(n, 3)}" aria-labelledby="os-room-${r.gr}">
          <div class="os-room-h"><p class="os-kicker">${esc(kick)}</p><h3 id="os-room-${r.gr}">${esc(t(`os.group.${r.gr}`))}</h3></div>
          <ul class="os-room-list">${r.list.map(g => cardHtml(g, esc)).join('')}
          </ul>
        </section>`;
  }).join('');
  const body = `
    <div class="os-body">
      <section class="os-home" aria-labelledby="os-home-h">
        <div class="os-home-intro">
          <p class="os-kicker">${esc(t('osHome.kicker'))}</p>
          <h2 id="os-home-h">${esc(t('osHome.title', { tests: fmtNum(testsN) }))}</h2>
          <p class="os-home-lead">${esc(t('osHome.lead', { questions: fmtNum(questionsN) }))}</p>
          <p class="os-home-go"><a href="/" data-side-to="tests">${esc(t('osHome.cta'))}<span aria-hidden="true"> &#8594;</span></a></p>
        </div>
        <ul class="os-home-list">${HOME_SIDE.map(k => `
          <li><b>${esc(t(`osHome.${k}`))}</b> <span>${esc(t(`osHome.${k}What`))}</span></li>`).join('')}
        </ul>
      </section>
      <section class="os-ready" aria-labelledby="os-ready-h">
        ${headHtml(t('os.readyKicker'), 'os-ready-h', t('os.ready'), esc)}
        <ul class="os-spots">${ready.map(g => `
          <li><a class="os-spot" href="${g.href}">${picHtml(g.id, '(max-width: 899px) 92vw, 560px')}<span class="os-txt">${g.checked ? '' : `<span class="os-beta os-beta-card">${esc(t('career.beta'))}</span>`}<span class="os-new">${esc(t('os.newTag', { date: fmtDate(new Date(`${g.added}T00:00:00Z`), 'long', 'en', { timeZone: 'UTC', month: 'short' }) }))}</span><h3 class="os-name">${esc(t(`os.game.${g.id}`))}</h3><span class="os-what">${esc(t(`os.game.${g.id}.what`))}</span><span class="os-btn">${esc(t('os.play'))} ${arrow}</span></span></a></li>`).join('')}
        </ul>
      </section>
      <p class="os-also"><span class="os-also-k">${esc(t('os.alsoKicker'))}</span> <a href="/iq-test/">${esc(t('os.alsoArmy'))}</a> <span class="os-also-s">${esc(t('os.alsoArmySub'))}</span></p>
      <section class="os-warm" id="os-warm" aria-labelledby="os-warm-k">
        <div class="os-warm-top">
          <p class="os-kicker" id="os-warm-k">${esc(t('os.warmKicker'))}</p>
          <div class="os-warm-tabs" role="tablist" aria-labelledby="os-warm-k">${slides.map((w, i) => `<button type="button" role="tab" id="os-tab-${w.id}" aria-controls="os-warm-${w.id}" aria-selected="${i === 0}" disabled>${esc(w.tab)}</button>`).join('')}</div>
        </div>
        <div class="os-slides">${slides.map((w, i) => `
          <div class="os-slide${i ? ' os-slide-off' : ''}" id="os-warm-${w.id}" role="tabpanel" aria-labelledby="os-tab-${w.id}"${w.data}>
            <div class="os-warm-intro">
              <h2>${esc(w.h)}</h2>
              <p class="os-warm-lead">${esc(w.lead)}</p>
              <p class="os-warm-score">${warmScoreHtml(w.state)}</p>
            </div>
            <div class="os-warm-panel">${w.panel}</div>
            <p class="os-sr os-warm-live" role="status"></p>
          </div>`).join('')}
        </div>
      </section>
      <section class="os-all" id="all-skills" aria-labelledby="os-all-h">
        ${headHtml(t('os.allKicker'), 'os-all-h', t('os.allTitle', { count: total, n: fmtNum(total) }), esc, t('os.countLive', { count: total, n: fmtNum(total), live: fmtNum(live.length) }))}
        <div class="os-filter" role="group" aria-label="${esc(t('os.filterAria'))}"><button type="button" data-group="all" aria-pressed="true" disabled>${esc(t('os.filterAll'))}</button>${groups.map(gr => `<button type="button" data-group="${gr}" aria-pressed="false" disabled>${esc(t(`os.group.${gr}`))}</button>`).join('')}</div>
        <p class="os-sr os-filter-live" role="status"></p>
        <div class="os-rooms">${roomsHtml}
        </div>
        <p class="os-note"><b>${esc(t('os.note'))}</b> ${esc(t('os.note2'))}</p>
      </section>
      <section class="os-pass" id="os-pass" aria-labelledby="os-pass-h">
        <div class="os-pass-intro">
          <p class="os-kicker">${esc(t('os.passKicker'))}</p>
          <h2 id="os-pass-h">${esc(t('os.passTitle'))}</h2>
          <p class="os-pass-lead">${esc(t('os.passLead'))}</p>
          <p class="os-pass-count"><b class="os-pass-n">0</b> <span>${esc(t('os.passCount', { count: total, total: fmtNum(total) }))}</span></p>
        </div>
        <ul class="os-stamps">${stamps}</ul>
      </section>
      <section class="os-faq" aria-labelledby="os-faq-h">
        ${headHtml(t('os.faqKicker'), 'os-faq-h', t('os.faqTitle'), esc)}
        <ul class="os-faq-list">${faq.map(([q, a]) => `
          <li><h3>${esc(q)}</h3><p>${esc(a)}</p></li>`).join('')}
        </ul>
      </section>
      <p class="os-back"><a href="/" data-side-to="tests"><span aria-hidden="true">&#8592;</span> ${esc(t('os.backTests'))}</a></p>
    </div>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('os.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('os.pageTitle'), 'description': t('os.pageDesc'), 'url': url, 'publisher': ORG,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'ItemList', 'name': t('os.ready'), 'itemListElement': live.map((g, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': t(`os.game.${g.id}`), 'url': `${SITE}${g.href}` })) },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'skills'), { recursive: true });
  writeClean(path.join(ROOT, 'skills', 'index.html'), buildStaticPageHtml({
    url, title: t('os.pageTitle'), desc: t('os.pageDesc'), jsonLd,
    h1: t('os.h1'), tagline: t('os.tagline'), bodyHtml: body, containerClass: 'container-os os-hub', heroHtml: hero, breadcrumbHtml: '',
    headExtra: FONTS, afterScripts: '<script type="module" src="/js/pages/otherSide/initOtherSide.js"></script>',
  }));
  return { url, live: live.length, soon: games.length - live.length };
}
