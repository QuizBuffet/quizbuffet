// Make it social host (?mode=social on a quiz URL, see "Make it social (live play)" in
// CLAUDE.md): this phone runs the game for a whole test (/<cert>/mix/) or one domain. Loads the
// questions first, so pass the phone keeps working with the network gone. Never writes
// practice progress. Opens in rounds format; the lobby switches to the board.
import { setMeta } from '../../../components/meta/setMeta.js';
import { loadDomain } from '../../../loader/loadDomain.js';
import { loadAllDomains } from '../../../loader/loadAllDomains.js';
import { newPartyState } from '../engine/newPartyState.js';
import { createPartyHost } from './createPartyHost.js';
import { partyChooseHtml } from '../view/partyChooseHtml.js';
import { addPartyMute } from '../view/addPartyMute.js';
import { partyTable } from '../view/partyTable.js';
import { setPartyBar } from '../view/setPartyBar.js';
import { openGameScreen } from '../../../components/gameScreen/openGameScreen.js';
import { t } from '../../../i18n/t.js';

export async function initPartyHost(certMeta, domainSlug, modeId) {
  const isMix = domainSlug === '__mix__';
  const domainMeta = isMix ? null : certMeta.domains.find(d => d.slug === domainSlug);
  const scope = `${certMeta.slug}--${domainSlug}`;
  const name = domainMeta ? t('sd.scopeName', { cert: certMeta.name, domain: domainMeta.name }) : certMeta.name;
  const backLink = domainMeta ? `/${certMeta.slug}/${domainSlug}/` : `/${certMeta.slug}/`;
  setMeta(t('party.title', { name }), t('party.metaDesc', { name }));

  const main = document.querySelector('#app main');
  main.innerHTML = '<div id="party" class="party"></div>';
  const root = main.firstElementChild;
  // Every party screen plays in the full-screen frame with Exit. Leaving a game in progress asks
  // first, then closes the room (players are told the host left) or ends the pass-the-phone game.
  let host = null;
  const saveKey = `qbs_party_${scope}`;
  const gs = openGameScreen(main, {
    backLink,
    confirmText: () => {
      const s = host?.state;
      if (!s) return '';
      if (s.conn === 'pass') return ['lobby', 'over'].includes(s.phase) ? '' : t('game.passConfirm');
      return s.players.length > 1 || s.phase !== 'lobby' ? t('game.hostConfirm') : '';
    },
    onExit: () => { try { sessionStorage.removeItem(saveKey); } catch (_) {} },
    onClose: () => { host?.stop(); main.classList.remove('pt-table'); },
    stepOf: () => root.dataset.step || '',
  });
  partyTable(main, gs);
  setPartyBar(root, name);
  addPartyMute(gs);
  const pool = isMix ? await loadAllDomains(certMeta)
    : (await loadDomain(certMeta.slug, domainSlug, certMeta)).map(q => ({ ...q, _storageKey: scope, _domainName: domainMeta?.name }));
  if (!pool.length) {
    root.innerHTML = `<p class="pt-under">${t('quiz.noQuestions')} <a href="${backLink}">${t('common.back')}</a></p>`;
    return;
  }

  const info = { cert: { slug: certMeta.slug, name: certMeta.name, lang: certMeta.lang || 'en', country: certMeta.country || '' }, name, backLink, link: '' };
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(saveKey)); } catch (_) {}
  const known = new Set(pool.map(q => `${q._storageKey}#${q.id}`));
  if (saved?.conn === 'pass' && saved.phase !== 'lobby' && saved.plan.every(k => known.has(k))) {
    host = createPartyHost(root, { pool, info, state: saved, hostId: 'p0', saveKey });
    host.draw();
    return;
  }

  const format = 'rounds';
  let stored = '';
  try { stored = localStorage.getItem('qb_party_name') || ''; } catch (_) {}
  root.innerHTML = `<h1 class="party-title">${t('party.title', { name })}</h1>${partyChooseHtml(stored)}`;
  root.onclick = e => {
    const b = e.target.closest('[data-local]');
    if (!b) return;
    const conn = b.dataset.local === 'online' ? 'online' : 'pass';
    const hostId = conn === 'online' ? `h${Math.random().toString(36).slice(2, 10)}` : 'p0';
    host = createPartyHost(root, { pool, info, state: newPartyState({ conn, format, scope }), hostId, saveKey });
    if (conn === 'online') host.local('online');
    else host.draw();
  };
}
