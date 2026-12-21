// Flashcards (?mode=flashcards on a quiz URL, see "Flashcards" in CLAUDE.md): the test's own
// questions as cards, question on the front, the correct answer and why on the back, graded
// Knew it / Didn't know into a per-cert spaced-repetition schedule (qb_flash_<cert>). Plays in
// the full-screen game frame; Exit, Escape and Back leave to the page it was started from
// (and end the session: the next visit starts at the intro; a reload resumes the same card).
// Never writes practice progress, review flags or question_answered.
import { setMeta } from '../../../components/meta/setMeta.js';
import { setJsonLd } from '../../../components/meta/setJsonLd.js';
import { openGameScreen } from '../../../components/gameScreen/openGameScreen.js';
import { loadDomain } from '../../../loader/loadDomain.js';
import { loadAllDomains } from '../../../loader/loadAllDomains.js';
import { t } from '../../../i18n/t.js';
import { flashCss } from './flashCss.js';
import { flashKey } from './flashKey.js';
import { getFlashSession } from './getFlashSession.js';
import { newFlashSession } from './newFlashSession.js';
import { sendFlashEnd } from './sendFlashEnd.js';
import { saveFlashSession } from './saveFlashSession.js';
import { showFlash } from './showFlash.js';
import { fitFlash } from './fitFlash.js';
import { getStarred } from '../../../storage/getStarred.js';
import { setFlashTop } from './setFlashTop.js';

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function initFlashcards(certMeta, domainSlug) {
  const isMix = domainSlug === '__mix__';
  const domainMeta = isMix ? null : certMeta.domains.find(d => d.slug === domainSlug);
  const scope = `${certMeta.slug}--${domainSlug}`;
  // ?deck=starred: only the questions starred in practice (qb_star_<cert>), see renderStarredEntry.
  const starred = new URLSearchParams(location.search).get('deck') === 'starred';
  const base = domainMeta ? t('sd.scopeName', { cert: certMeta.name, domain: domainMeta.name }) : certMeta.name;
  const name = starred ? t('star.deckName', { name: base }) : base;
  const backLink = domainMeta ? `/${certMeta.slug}/${domainSlug}/` : `/${certMeta.slug}/`;
  const home = 'https://quizbuffet.com';

  setMeta(t('flash.title', { name }), t('flash.metaDesc', { name }));
  setJsonLd({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('common.home'), item: `${home}/` },
      { '@type': 'ListItem', position: 2, name: certMeta.name, item: `${home}/${certMeta.slug}/` },
      ...(domainMeta ? [{ '@type': 'ListItem', position: 3, name: domainMeta.name, item: `${home}${backLink}` }] : []),
    ],
  });

  flashCss();
  const main = document.querySelector('#app main');
  main.innerHTML = '<div id="flash" class="flc-root"></div>';
  const ctx = { cert: certMeta.slug, certSlug: certMeta.slug, domainSlug: isMix ? null : domainSlug, domainName: domainMeta?.name || '', name, backLink, key: null, starred };
  const onKey = e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest?.('input, textarea, select, dialog, [contenteditable]')) return;
    ctx.key?.(e);
  };
  const onResize = () => requestAnimationFrame(() => fitFlash(ctx.gs));
  const gs = openGameScreen(main, {
    backLink,
    onExit: () => { sendFlashEnd(ctx.s); if (ctx.s) saveFlashSession(newFlashSession(scope)); },
    onClose: () => { main.classList.remove('flc-table'); document.removeEventListener('keydown', onKey); removeEventListener('resize', onResize); },
    stepOf: () => ctx.root?.firstElementChild || null,
  });
  ctx.gs = gs;
  gs.box.classList.add('flc-box');
  ctx.root = gs.box.querySelector('#flash');
  ctx.root.addEventListener('scroll', e => {
    const el = e.target;
    if (el.matches?.('[data-fit]')) el.classList.toggle('flc-more', el.scrollTop + el.clientHeight < el.scrollHeight - 2);
  }, true);
  // The card table look (fixed colours, see flashCss.js) and its top bar: "QuizBuffet / Flashcards
  // · <name>" on wide screens, "Flashcards" over "Card n of N" (the live status) on phones, the
  // score and combo pills during a round, and Exit labelled "Leave table" (a round X on phones).
  main.classList.add('flc-table');
  gs.info.innerHTML = `<span class="flc-brand"><span class="flc-logo">QuizBuffet</span><span class="flc-slash" aria-hidden="true">/</span><span class="flc-bname">${esc(t('flash.bar', { name }))}</span></span>
    <span class="flc-ptitle"><span class="flc-pname">${t('flash.short')}</span><span class="flc-info" role="status"></span></span>
    <span class="flc-tpills"></span>`;
  const exitLabel = gs.bar.querySelector('.gs-exit span');
  if (exitLabel) exitLabel.textContent = t('flash.leave');
  const info = gs.info.querySelector('.flc-info');
  const tpills = gs.info.querySelector('.flc-tpills');
  ctx.setInfo = text => { info.textContent = text; };
  ctx.setTop = s => setFlashTop(tpills, s);
  ctx.exit = () => gs.info.parentElement.querySelector('.gs-exit')?.click();
  ctx.show = () => showFlash(ctx);

  const all = isMix ? await loadAllDomains(certMeta)
    : (await loadDomain(certMeta.slug, domainSlug, certMeta)).map(q => ({ ...q, _storageKey: scope }));
  const stars = starred && new Set(getStarred(certMeta.slug));
  const pool = stars ? all.filter(q => stars.has(flashKey(q))) : all;
  if (!pool.length) {
    ctx.root.innerHTML = `<p class="flc-line">${t('quiz.noQuestions')} <a href="${backLink}">${t('common.back')}</a></p>`;
    return;
  }
  ctx.pool = pool;
  ctx.byKey = Object.fromEntries(pool.map(q => [flashKey(q), q]));
  const saved = getFlashSession(scope);
  ctx.s = saved && saved.status === 'play' && !!saved.starred === starred ? saved : { ...newFlashSession(scope), starred };
  document.addEventListener('keydown', onKey);
  addEventListener('resize', onResize);
  ctx.show();
  document.fonts?.ready.then(onResize);
}
