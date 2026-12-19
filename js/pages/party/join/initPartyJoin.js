// /party/ (noindex SPA route shell): a player joins a Quiz Party from their own phone with the
// room code (typed, or filled in from the QR link's ?code=). Nothing connects until Join is
// pressed. After that this phone only draws the views the host phone sends and sends back
// taps; it keeps no game state and writes no practice progress.
import { PARTY } from '../../../data/party.js';
import { setMeta } from '../../../components/meta/setMeta.js';
import { openJoinNet } from '../net/openJoinNet.js';
import { renderParty } from '../view/renderParty.js';
import { partyJoinFormHtml } from './partyJoinFormHtml.js';
import { loadLang } from '../../../i18n/loadLang.js';
import { setLang } from '../../../i18n/setLang.js';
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
  let last = null;

  const form = (msg = '', busy = false) => {
    root.dataset.key = '';
    root.onclick = null;
    root.onchange = null;
    root.innerHTML = partyJoinFormHtml(code, name, msg, busy);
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
    net?.destroy();
    form('', true);
    let open = false;
    const fail = msg => { if (!root.isConnected) return; net?.destroy(); net = null; form(msg); };
    const timer = setTimeout(() => { if (!open) fail(t('party.joinWifi')); }, PARTY.CONNECT_MS);
    net = openJoinNet(code, {
      onOpen() { open = true; clearTimeout(timer); net.send({ t: 'hi', name, pid }); },
      onData(msg) {
        if (msg?.t === 'view' && msg.v) show(msg.v);
        else if (msg?.t === 'no') fail(t(msg.why === 'full' ? 'party.full' : 'party.started'));
        else if (msg?.t === 'bye') fail(t('party.hostLeft'));
      },
      onClose() { if (open) fail(last?.phase === 'over' ? t('party.hostLeft') : t('party.lost')); },
      onFail(type) { clearTimeout(timer); fail(type === 'peer-unavailable' ? t('party.noRoom') : t('party.joinWifi')); },
    });
  }
  window.addEventListener('pagehide', () => net?.destroy());
  form();
}
