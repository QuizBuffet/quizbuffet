// Word Scramble (?mode=word-scramble on a quiz URL, see "Word Scramble" in CLAUDE.md): a key term
// of the test with its letters scrambled as tiles and its definition as the clue; tap or type
// the letters in order. Rounds of SCRAMBLE.ROUND terms; a term's worth drops with its clock,
// hints cost points, three solves in a row pay double, skip ends the streak. Terms come from the test's concept and acronym lists; a domain round
// uses the terms its questions mention, or the whole test's when there are too few. Plays in
// the full-screen game frame; Exit, Escape and Back leave to the page it was started from with
// no confirm (the round ends; a reload resumes the same term). Never writes practice progress,
// review flags or question_answered; one event, scramble_complete.
import { setMeta } from '../../../components/meta/setMeta.js';
import { setJsonLd } from '../../../components/meta/setJsonLd.js';
import { openGameScreen } from '../../../components/gameScreen/openGameScreen.js';
import { loadDomain } from '../../../loader/loadDomain.js';
import { SCRAMBLE } from '../../../data/scramble.js';
import { t } from '../../../i18n/t.js';
import { scrambleCss } from './scrambleCss.js';
import { loadScrambleTerms } from './loadScrambleTerms.js';
import { domainTerms } from './domainTerms.js';
import { getScrRun } from './getScrRun.js';
import { newScrRun } from './newScrRun.js';
import { saveScrRun } from './saveScrRun.js';
import { showScr } from './showScr.js';
import { tickScrClock } from './tickScrClock.js';

export async function initScramble(certMeta, domainSlug) {
  const isMix = domainSlug === '__mix__';
  const domainMeta = isMix ? null : certMeta.domains.find(d => d.slug === domainSlug);
  const scope = `${certMeta.slug}--${domainSlug}`;
  const name = domainMeta ? t('sd.scopeName', { cert: certMeta.name, domain: domainMeta.name }) : certMeta.name;
  const backLink = domainMeta ? `/${certMeta.slug}/${domainSlug}/` : `/${certMeta.slug}/`;
  const home = 'https://quizbuffet.com';

  setMeta(t('scr.title', { name }), t('scr.metaDesc', { name }));
  setJsonLd({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('common.home'), item: `${home}/` },
      { '@type': 'ListItem', position: 2, name: certMeta.name, item: `${home}/${certMeta.slug}/` },
      ...(domainMeta ? [{ '@type': 'ListItem', position: 3, name: domainMeta.name, item: `${home}${backLink}` }] : []),
    ],
  });

  scrambleCss();
  const main = document.querySelector('#app main');
  main.innerHTML = '<div id="scramble"></div>';
  const ctx = { certSlug: certMeta.slug, domainSlug: isMix ? null : domainSlug, lang: certMeta.lang || 'en', name, backLink, key: null };
  const onKey = e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest?.('input, textarea, select, dialog, [contenteditable]')) return;
    ctx.key?.(e);
  };
  const timer = setInterval(() => tickScrClock(ctx), 1000);
  const gs = openGameScreen(main, {
    backLink,
    onExit: () => { if (ctx.s && ctx.s.status !== 'intro') saveScrRun(newScrRun(scope)); },
    onClose: () => { main.classList.remove('scr-room', 'scr-at-play'); document.removeEventListener('keydown', onKey); clearInterval(timer); },
    stepOf: () => (ctx.s ? `${ctx.s.status}${ctx.s.i}${ctx.s.cur?.state || ''}` : ''),
    shrink: '',
  });
  // The letterpress workshop look (fixed colours, see scrambleCss.js): the frame fills the
  // screen with no zoom (.scr-box), and the bar carries the brand, dots, score, streak and clock.
  main.classList.add('scr-room');
  ctx.gsMain = main;
  gs.box.classList.add('scr-box');
  ctx.root = gs.box.querySelector('#scramble');
  ctx.infoEl = document.createElement('span');
  ctx.infoEl.className = 'scr-info';
  ctx.infoEl.style.display = 'contents';
  gs.info.append(ctx.infoEl);
  ctx.show = () => showScr(ctx);

  let terms = await loadScrambleTerms(certMeta.slug);
  ctx.wide = false;
  if (!isMix && terms.length >= SCRAMBLE.MIN_TERMS) {
    const qs = await loadDomain(certMeta.slug, domainSlug, certMeta).catch(() => []);
    ({ terms, wide: ctx.wide } = domainTerms(terms, qs, SCRAMBLE.MIN_TERMS));
  }
  if (terms.length < SCRAMBLE.MIN_TERMS) {
    ctx.root.innerHTML = `<div class="scr scr-start"><div class="scr-smid"><p class="scr-rules">${t('scr.tooFew')}</p><p class="scr-rules"><a class="scr-qlink" href="${backLink}">${t('scr.back')}</a></p></div></div>`;
    return;
  }
  ctx.terms = terms;
  ctx.byKey = Object.fromEntries(terms.map(x => [x.a, x]));
  const saved = getScrRun(scope);
  ctx.s = saved && saved.status !== 'intro' ? saved : newScrRun(scope);
  document.addEventListener('keydown', onKey);
  ctx.show();
}
