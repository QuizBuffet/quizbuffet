// /party/ (noindex SPA route shell): a player joins a Make it social from their own phone with the
// room code (typed, or filled in from the QR link's ?code=). Nothing connects until Join is
// pressed. After that this phone only draws the views the host phone sends and sends back
// taps; it keeps no game state and writes no practice progress.
import { PARTY } from '../../../data/party.js';
import { setMeta } from '../../../components/meta/setMeta.js';
import { openJoinNet } from '../net/openJoinNet.js';
import { checkNetwork } from '../net/checkNetwork.js';
import { partyNetHtml } from '../view/partyNetHtml.js';
import { renderParty } from '../view/renderParty.js';
import { partyJoinFormHtml } from './partyJoinFormHtml.js';
import { loadLang } from '../../../i18n/loadLang.js';
import { setLang } from '../../../i18n/setLang.js';
import { addPartyMute } from '../view/addPartyMute.js';
import { partyTable } from '../view/partyTable.js';
import { setPartyBar } from '../view/setPartyBar.js';
import { openGameScreen } from '../../../components/gameScreen/openGameScreen.js';
import { t } from '../../../i18n/t.js';

const clean = s => String(s || '').toUpperCase().split('').filter(c => PARTY.CODE_CHARS.includes(c)).join('').slice(0, PARTY.CODE_LEN);

export function init() {
  setMeta(t('party.joinTitle'), t('party.joinMetaDesc'), { noindex: true });
  const main = document.querySelector('#app main');
  main.innerHTML = '<div id="party" class="party"></div>';
  const root = main.firstElementChild;
  let code = clean(new URLSearchParams(location.search).get('code'));
  let name = '';
  try { name = localStorage.getItem('qb_party_name') || ''; } catch (_) {}
  let pid = '';
  try { pid = sessionStorage.getItem('qb_party_pid') || ''; } catch (_) {}
  if (!pid) { pid = `j${Math.random().toString(36).slice(2, 12)}`; try { sessionStorage.setItem('qb_party_pid', pid); } catch (_) {} }
  let net = null;
  let netOk = false;
  let relayNote = '';
  let last = null;
  // The join form and every screen after it play in the full-screen frame with Exit (back to
  // the page that linked here, or the home page). Leaving after joining asks first.
  const gs = openGameScreen(main, {
    backLink: '/',
    confirmText: () => (net && last ? t('game.playerConfirm') : ''),
    onClose: () => { net?.destroy(); net = null; main.classList.remove('pt-table'); },
    stepOf: () => (root.dataset.step || '') + (root.querySelector('form') ? 'form' : ''),
  });
  partyTable(main, gs);
  addPartyMute(gs);
  const barTitle = text => setPartyBar(root, text);

  const form = (msg = '', busy = false) => {
    root.dataset.key = '';
    root.onclick = null;
    root.onchange = null;
    root.innerHTML = partyJoinFormHtml(code, name, msg, busy);
    barTitle(t('party.joinShort'));
    root.querySelector('form').addEventListener('submit', e => { e.preventDefault(); join(); });
    if (!busy) root.querySelector(code ? '#party-me' : '#party-code')?.focus();
  };
  const show = async v => {
    if (!root.isConnected) { net?.destroy(); return; }
    last = v;
    const lang = v.cert?.lang || 'en';
    if (lang !== document.documentElement.lang.slice(0, 2) && await loadLang(lang)) setLang(lang, v.cert.country);
        renderParty(root, v, { host: false, act: a => net?.send({ t: 'act', a }), local: () => {} });
  };
  function join() {
    code = clean(root.querySelector('#party-code')?.value);
    name = String(root.querySelector('#party-me')?.value || '').trim().slice(0, PARTY.NAME_MAX);
    if (code.length !== PARTY.CODE_LEN) { form(t('party.badCode', { n: PARTY.CODE_LEN })); return; }
    try { localStorage.setItem('qb_party_name', name); } catch (_) {}
    if (netOk) connect(); else preflight();
  }
  // Network preflight on the first Join (net/checkNetwork.js), never on page load: a network
  // that blocks phone-to-phone play is named before anyone waits (partyNetHtml), with Check
  // again and Try anyway. An ok network connects at once and is not checked again here.
  function preflight() {
    const netView = res => {
      root.dataset.key = '';
      root.innerHTML = `<h1 class="party-title">${t('party.joinTitle')}</h1>${partyNetHtml(res, false)}`;
      barTitle(t('party.joinShort'));
      root.onclick = e => {
        const b = e.target.closest('[data-local]');
        if (b?.dataset.local === 'recheck') preflight();
        if (b?.dataset.local === 'anyway') { netOk = true; connect(); }
      };
    };
    netView(null);
    checkNetwork().then(res => {
      if (!root.isConnected) return;
      if (res.go) { netOk = true; relayNote = res.relayed ? t('party.netRelay') : ''; connect(); } else netView(res);
    });
  }
  function connect() {
    net?.destroy();
    form(relayNote, true);
    let open = false;
    const fail = msg => { if (!root.isConnected) return; net?.destroy(); net = null; form(msg); };
    const timer = setTimeout(() => { if (!open) fail(t('party.joinIsolation')); }, PARTY.CONNECT_MS);
    net = openJoinNet(code, {
      onOpen() { open = true; clearTimeout(timer); net.send({ t: 'hi', name, pid }); },
      onData(msg) {
        if (msg?.t === 'view' && msg.v) show(msg.v);
        else if (msg?.t === 'no') fail(t(msg.why === 'full' ? 'party.full' : 'party.started'));
        else if (msg?.t === 'bye') fail(t('party.hostLeft'));
      },
      onClose() { if (open) fail(last?.phase === 'over' ? t('party.hostLeft') : t('party.lost')); },
      onFail(type) { clearTimeout(timer); fail(type === 'peer-unavailable' ? t('party.noRoom') : t(type === 'webrtc' ? 'party.joinIsolation' : 'party.joinWifi')); },
    });
  }
  window.addEventListener('pagehide', () => net?.destroy());
  form();
}
