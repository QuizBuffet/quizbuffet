// The Other Side hub, called from build-seo.mjs with its helpers (see "The Other Side" in CLAUDE.md).
// Writes skills/index.html, an indexable static page (owner design 2026-12-28, navy and gold): a navy
// hero with counts and subject jump links, a "Ready to play" spotlight of the newest live games,
// then one section per subject (Numbers, Music, Words and codes, World, Body and science, Hands-on
// skills). Live games link to their page; the others say "Coming soon" and are not linked. Games
// and groups are data in js/data/otherSide.js; every visible string is an i18n key (os.*).
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { fmtDate } from '../js/i18n/fmtDate.js';
import { fmtNum } from '../js/i18n/fmtNum.js';
import { OTHER_SIDE } from '../js/data/otherSide.js';
import { osIcon } from './lib/osIcons.mjs';

// The hub's own type (owner design 2026-12-28): Libre Baskerville headings, Inter text.
const FONTS = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Libre+Baskerville:wght@700&display=swap">`;

const READY = 2; // live games in the "Ready to play" spotlight (os.readySub's plural assumes 2)
const arrow = '<span aria-hidden="true">&#8594;</span>';

// One catalogue card. Live: the whole card is a link with a Play now button. Coming soon: no link.
function cardHtml(g, esc) {
  const head = `<span class="os-em">${osIcon(g.id)}</span><div class="os-txt"><h3 class="os-name">${esc(t(`os.game.${g.id}`))}</h3><p class="os-what">${esc(t(`os.game.${g.id}.what`))}</p>`;
  return g.href
    ? `
          <li><a class="os-card os-live" href="${g.href}">${head}<span class="os-btn">${esc(t('os.play'))} ${arrow}</span></div></a></li>`
    : `
          <li><div class="os-card">${head}<span class="os-chip">${esc(t('os.soon'))}</span></div></div></li>`;
}

function countText(list) {
  const live = list.filter(g => g.href).length;
  return live
    ? t('os.countLive', { count: list.length, n: fmtNum(list.length), live: fmtNum(live) })
    : t('os.countSoon', { count: list.length, n: fmtNum(list.length) });
}

// A subject section: heading with its count and a gold line, then its cards (and the "more on
// the way" tile when asked).
function groupHtml(gr, list, esc, tileHtml = '') {
  const cols = list.length === 5 ? 5 : Math.min(3, list.length + (tileHtml ? 1 : 0));
  return `
      <section class="os-group os-g-${gr}" id="${gr}" aria-labelledby="os-h-${gr}">
        <div class="os-sh"><h2 id="os-h-${gr}">${esc(t(`os.group.${gr}`))}</h2><span class="os-count">${esc(countText(list))}</span><span class="os-line" aria-hidden="true"></span></div>
        <ul class="os-cards os-cols-${cols}">${list.map(g => cardHtml(g, esc)).join('')}${tileHtml}
        </ul>
      </section>`;
}

export function buildOtherSidePage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, certifications }) {
  if (certifications.some(c => c.slug === 'skills')) throw new Error('a cert slug may never be "skills" (it is the Other Side hub)');
  const url = `${SITE}${OTHER_SIDE.HUB}`;
  const games = OTHER_SIDE.GAMES;
  for (const g of games) if (!OTHER_SIDE.GROUPS.includes(g.group)) throw new Error(`otherSide.js: ${g.id} has unknown group ${g.group}`);
  const live = games.filter(g => g.href);
  const ready = [...live].sort((a, b) => b.added.localeCompare(a.added)).slice(0, READY);
  const faq = [1, 2, 3].map(i => [t(`os.faq${i}q`), t(`os.faq${i}a`)]);
  const soon = games.length - live.length;
  const groups = OTHER_SIDE.GROUPS.map(gr => [gr, games.filter(g => g.group === gr)]);
  const stats = [
    [fmtNum(games.length), t('os.statPlan', { count: games.length })],
    [fmtNum(live.length), t('os.statLive', { count: live.length })],
    [fmtNum(groups.length), t('os.statSubjects', { count: groups.length })],
    [t('os.statFree'), t('os.statFreeSub')],
  ];
  const more = `
          <li class="os-more-li"><div class="os-more"><p class="os-more-h">${esc(t('os.more', { count: soon, n: fmtNum(soon) }))}</p><p>${esc(t('os.note'))}</p></div></li>`;
  // Wide screens: two small subjects in a row share it, with the "more on the way" tile filling
  // the last place (Numbers 2 + Music 1 + tile); the other subjects get a row each.
  let catalogue = ''; let tileUsed = false;
  for (let i = 0; i < groups.length; i++) {
    const [gr, list] = groups[i]; const next = groups[i + 1];
    if (next && list.length <= 2 && next[1].length <= 2 && list.length + next[1].length <= 3) {
      const tile = tileUsed ? '' : more; tileUsed = true;
      catalogue += `
      <div class="os-duo">${groupHtml(gr, list, esc)}${groupHtml(next[0], next[1], esc, tile)}
      </div>`;
      i++;
    } else catalogue += groupHtml(gr, list, esc);
  }
  const hero = `
    <header class="os-hero">
      <div class="os-hero-main">
        <nav class="os-crumb" aria-label="Breadcrumb"><a href="/">${esc(t('common.home'))}</a> <span aria-hidden="true">›</span> ${esc(t('os.breadcrumb'))}</nav>
        <h1 class="os-title">${esc(t('os.h1'))}</h1>
        <div class="os-rule" aria-hidden="true"><span></span><i></i><span></span></div>
        <p class="os-tagline">${esc(t('os.tagline'))}</p>
        <p class="os-lead">${esc(t('os.intro'))}</p>
      </div>
      <ul class="os-stats">${stats.map(([n, l]) => `
        <li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}
      </ul>
      <nav class="os-jump" aria-labelledby="os-jump-h">
        <p class="os-jump-h" id="os-jump-h">${esc(t('os.jump'))}</p>
        <ul>${groups.map(([gr]) => `<li><a href="#${gr}">${esc(t(`os.group.${gr}`))}</a></li>`).join('')}</ul>
      </nav>
    </header>`;
  const body = `
    <div class="os-body">
      <section class="os-ready" aria-labelledby="os-ready-h">
        <div class="os-sh"><h2 id="os-ready-h">${esc(t('os.ready'))}</h2><span class="os-count">${esc(t('os.readySub', { count: ready.length }))}</span><span class="os-line" aria-hidden="true"></span></div>
        <ul class="os-spots">${ready.map((g, i) => `
          <li><a class="os-spot os-spot-${i + 1}" href="${g.href}"><span class="os-em">${osIcon(g.id)}</span><div class="os-txt"><span class="os-new">${esc(t('os.newTag', { date: fmtDate(new Date(`${g.added}T00:00:00Z`), 'long', 'en', { timeZone: 'UTC', month: 'short' }) }))}</span><h3 class="os-name">${esc(t(`os.game.${g.id}`))}</h3><p class="os-what">${esc(t(`os.game.${g.id}.what`))}</p><span class="os-btn">${esc(t('os.play'))} ${arrow}</span></div></a></li>`).join('')}
        </ul>
      </section>${catalogue}
      <p class="os-note">${esc(t('os.note'))}</p>
      <section class="os-faq" aria-labelledby="os-faq-h">
        <div class="os-sh"><h2 id="os-faq-h">${esc(t('os.faqTitle'))}</h2><span class="os-line" aria-hidden="true"></span></div>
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
    headExtra: FONTS,
  }));
  return { url, live: live.length, soon: games.length - live.length };
}
