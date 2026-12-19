// Full-screen game frame for Sudden Death and Make it social (see "Game screen" in CLAUDE.md).
// Turns the route's <main> into a fixed, 100dvh layer: a slim top bar (.gs-info for the game's
// own name, score, hearts and clock, then Exit) over a body whose content is zoomed to fit
// (fitGameScreen.js) and refitted on every change; shrink names the question block that may get
// its own scroll box when even the smallest size does not fit. While it is open the page behind is hidden
// and not scrollable (html.gs-lock). Exit, Escape and the browser Back button all leave the
// same way: confirmText() (empty when nothing would be lost) is asked in a dialog, then
// onExit() runs and the visitor goes back to the page the game was started from (the entry
// app.js's link handler recorded as history.state.from) or, after a direct landing, to backLink.
// History: the entry the game loaded on is tagged qbBase and a same-URL entry tagged qbGame is
// pushed on top, so Back lands on qbBase, which app.js hands to window.__qbGamePop.
// backLink null: Exit, Escape and Back close the frame and stay on the page (onExit draws what
// comes next; the Daily Challenge on /daily/). handle.dismiss() closes it the same way from code,
// without confirm or onExit, and drops the history guard entry.
import { gameScreenCss } from './gameScreenCss.js';
import { fitGameScreen } from './fitGameScreen.js';
import { confirmGameExit } from './confirmGameExit.js';
import { t } from '../../i18n/t.js';

const X = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
let active = null;

export function openGameScreen(main, { title = '', backLink = '/', confirmText = () => '', onExit = () => {}, onClose = () => {}, stepOf = () => '', shrink = '.question-text' } = {}) {
  active?.close();
  gameScreenCss();
  const html = document.documentElement;
  const gameUrl = location.pathname + location.search;
  const state = history.state || {};
  const gid = state.qbGame || state.qbBase || Math.random().toString(36).slice(2, 10);
  if (!state.qbGame) {
    history.replaceState({ ...state, qbBase: gid }, '');
    const guard = { ...state, qbGame: gid };
    delete guard.qbBase;
    history.pushState(guard, '');
  }

  const bar = document.createElement('div');
  bar.className = 'gs-bar';
  bar.innerHTML = `<div class="gs-info">${title ? '<span class="gs-title"></span>' : ''}</div>
    <button type="button" class="gs-exit" aria-label="${t('game.exitAria')}">${X}<span>${t('game.exit')}</span></button>`;
  if (title) bar.querySelector('.gs-title').textContent = title;
  const body = document.createElement('div');
  body.className = 'gs-body';
  const box = document.createElement('div');
  box.className = 'gs-fit';
  while (main.firstChild) box.appendChild(main.firstChild);
  body.appendChild(box);
  main.append(bar, body);
  main.classList.add('game-screen');
  html.classList.add('gs-lock');

  let exiting = false;
  let asking = false;
  let frame = 0;
  let step = stepOf();
  const fit = () => {
    frame = 0;
    if (!main.isConnected) { close(); return; }
    const now = stepOf();
    if (now !== step) { step = now; body.scrollTop = 0; }
    fitGameScreen(body, shrink);
    mo.takeRecords();
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(fit); };
  const mo = new MutationObserver(schedule);
  mo.observe(box, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden'] });
  const ro = new ResizeObserver(schedule);
  ro.observe(bar);
  ro.observe(body);
  document.fonts?.ready.then(schedule);

  let dismissing = false;
  function leave() {
    const from = history.state?.from;
    if (!dismissing) onExit();
    close();
    if (dismissing || backLink === null) return;
    if (from && from !== gameUrl) { history.back(); return; }
    history.replaceState({}, '', backLink);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  async function ask() {
    const msg = confirmText();
    if (!msg) return true;
    asking = true;
    const ok = await confirmGameExit(main, msg);
    asking = false;
    return ok && active === handle;
  }
  async function requestExit() {
    if (asking || exiting) return;
    if (!(await ask())) return;
    exiting = true;
    if (history.state?.qbGame === gid) history.back();
    else leave();
  }
  function dismiss() {
    if (exiting || active !== handle) return;
    exiting = true;
    dismissing = true;
    if (history.state?.qbGame === gid) history.back();
    else leave();
  }
  const onKey = e => {
    if (e.key !== 'Escape' || asking || e.defaultPrevented) return;
    e.preventDefault();
    requestExit();
  };
  bar.querySelector('.gs-exit').addEventListener('click', requestExit);
  document.addEventListener('keydown', onKey);

  // Called by app.js's popstate listener before it routes; true means "handled, do not route".
  window.__qbGamePop = () => {
    const s = history.state || {};
    if (s.qbBase !== gid || location.pathname + location.search !== gameUrl) { close(); return false; }
    if (exiting || !confirmText()) { leave(); return true; }
    const guard = { ...s, qbGame: gid };
    delete guard.qbBase;
    history.pushState(guard, '');
    ask().then(ok => { if (ok) { exiting = true; history.back(); } });
    return true;
  };

  function close() {
    if (active !== handle) return;
    active = null;
    mo.disconnect();
    ro.disconnect();
    if (frame) cancelAnimationFrame(frame);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', schedule);
    if (window.__qbGamePop) window.__qbGamePop = null;
    html.classList.remove('gs-lock');
    main.classList.remove('game-screen');
    onClose();
  }

  window.addEventListener('resize', schedule);
  const handle = { info: bar.querySelector('.gs-info'), bar, body, box, fit: schedule, close, dismiss };
  active = handle;
  fit();
  return handle;
}
