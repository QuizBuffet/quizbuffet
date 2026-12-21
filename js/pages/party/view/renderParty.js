// Draws a party view into root, the same way on the host phone and on every player's phone.
// When only the players, answered list or clock changed, just the .party-live parts are redrawn
// (each in its place: a screen may have several, the foot line and the leaderboard), so a screen
// does not flicker or lose focus each time someone answers. A full redraw puts focus back on the
// control that had it (a lobby setting), and the top bar is redrawn from the same view.
// ui: { host, net, hint, act(action), local(name, el) }.
import { partyLobbyHtml } from './partyLobbyHtml.js';
import { partyPassSetupHtml } from './partyPassSetupHtml.js';
import { partyCountHtml } from './partyCountHtml.js';
import { partyQuestionHtml } from './partyQuestionHtml.js';
import { partyRevealHtml } from './partyRevealHtml.js';
import { partyBoardHtml } from './partyBoardHtml.js';
import { partyHandoffHtml } from './partyHandoffHtml.js';
import { partyStandIntroHtml } from './partyStandIntroHtml.js';
import { partyOverHtml } from './partyOverHtml.js';
import { partyClock } from './partyClock.js';
import { partyQr } from './partyQr.js';
import { partyFxCss } from './partyFxCss.js';
import { snapPartyRows } from './snapPartyRows.js';
import { animatePartyRows } from './animatePartyRows.js';
import { markNewTiles } from './markNewTiles.js';
import { partyMoments } from './partyMoments.js';
import { partyInvite } from './partyInvite.js';
import { setPartyBar } from './setPartyBar.js';
import { reducedMotion } from '../../../utils/reducedMotion.js';
import { t } from '../../../i18n/t.js';

export function renderParty(root, view, ui) {
  const { players, answered, endsIn, ...rest } = view;
  const key = JSON.stringify([rest, players.length, ui.net, ui.hint, ui.names?.length, document.documentElement.lang]);
  const screens = {
    lobby: () => (view.conn === 'pass' ? partyPassSetupHtml(view, ui.names) : partyLobbyHtml(view, ui)),
    count: () => partyCountHtml(view),
    q: () => partyQuestionHtml(view),
    reveal: () => partyRevealHtml(view, ui.host),
    board: () => partyBoardHtml(view, ui.host),
    handoff: () => partyHandoffHtml(view),
    standIntro: () => partyStandIntroHtml(view, ui.host),
    over: () => partyOverHtml(view, ui.host),
  };
  partyFxCss();
  const snap = snapPartyRows(root);
  const title = `<h1 class="party-title">${t('party.title', { name: view.name })}</h1>`;
  if (root.dataset.key === key) {
    const live = document.createElement('div');
    live.innerHTML = (screens[view.phase] || (() => ''))();
    const fresh = live.querySelectorAll('.party-live');
    root.querySelectorAll('.party-live').forEach((old, i) => { if (fresh[i]) old.innerHTML = fresh[i].innerHTML; });
  } else {
    root.dataset.key = key;
    const prev = root._qbView;
    const had = prev?.phase === view.phase && prev?.serial === view.serial && root.contains(document.activeElement) ? document.activeElement.id : '';
    root.innerHTML = title + (screens[view.phase] || (() => ''))();
    if (had) document.getElementById(had)?.focus({ preventScroll: true });
    if (view.phase === 'lobby' && view.code && ui.host) partyQr(root.querySelector('.party-qr'), view.link);
    const step = `${view.phase}|${view.serial}`;
    if (root.dataset.step !== step) { root.dataset.step = step; window.scrollTo(0, 0); }
    const focus = root.querySelector('h1');
    if (focus && view.phase !== 'lobby' && !had) { focus.tabIndex = -1; focus.focus({ preventScroll: true }); }
  }
  setPartyBar(root, view.name, view);
  animatePartyRows(root, snap);
  markNewTiles(root, view);
  partyMoments(root._qbView, view);
  root._qbView = view;
  if (['count', 'q'].includes(view.phase)) partyClock(root, endsIn);
  root.onclick = e => {
    const a = e.target.closest('[data-act]');
    if (a && !a.disabled) {
      const data = { col: Number(a.dataset.col), row: Number(a.dataset.row), c: a.dataset.c, n: view.serial };
      if (a.dataset.act === 'answer') root.querySelectorAll('[data-act="answer"]').forEach(b => { b.disabled = true; });
      // A picked board tile flips before the question opens (the host redraws right away).
      if (a.dataset.act === 'pick' && !reducedMotion()) {
        root.querySelectorAll('.party-cell').forEach(b => { b.disabled = true; });
        a.classList.add('is-flipping');
        setTimeout(() => ui.act({ type: 'pick', data }), 360);
        return;
      }
      ui.act({ type: a.dataset.act, data });
      return;
    }
    const l = e.target.closest('[data-local]');
    if (l && ['copy', 'share'].includes(l.dataset.local)) { partyInvite(l, view); return; }
    if (l) ui.local(l.dataset.local, l);
  };
  root.onchange = e => {
    const s = e.target.closest('[data-set]');
    if (!s) return;
    const v = s.dataset.set === 'finale' ? s.checked : s.value;
    ui.act({ type: 'settings', data: { [s.dataset.set]: v } });
  };
}
