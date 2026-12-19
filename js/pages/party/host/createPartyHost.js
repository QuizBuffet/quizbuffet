// The host phone runs the game: it keeps the one state, applies every action in arrival order
// (partyAct), runs the countdown and question clocks, sends each player's phone its own view,
// and draws its own. Online: players connect to this phone (openHostNet). Pass the phone: no
// network at all, and the game is kept in sessionStorage so a reload resumes it.
import { PARTY } from '../../../data/party.js';
import { partyAct } from '../engine/partyAct.js';
import { partyView } from '../engine/partyView.js';
import { partyTurnId } from '../engine/partyTurnId.js';
import { newPartyState } from '../engine/newPartyState.js';
import { renderParty } from '../view/renderParty.js';
import { openHostNet } from '../net/openHostNet.js';
import { checkNetwork } from '../net/checkNetwork.js';
import { usedRelay } from '../net/usedRelay.js';
import { partyJoinUrl } from './partyJoinUrl.js';
import { partyCleanName } from './partyCleanName.js';
import { trackEvent } from '../../../analytics/trackEvent.js';
import { t } from '../../../i18n/t.js';

export function createPartyHost(root, { pool, info, state, hostId, saveKey }) {
  const conns = new Map();
  let net = null;
  let netState = 'open';
  let hint = false;
  let check = null;
  let checkRun = 0;
  let timer = null;
  let names = state.conn === 'pass' ? (state.players.length ? state.players.map(p => p.name) : ['', '']) : [];

  const syncNames = () => {
    const inputs = [...root.querySelectorAll('[data-name]')];
    if (inputs.length) names = inputs.map(i => i.value);
  };
  const draw = () => {
    if (!root.isConnected) { stop(); return; }
    renderParty(root, partyView(state, pool, hostId, info, Date.now()), { host: true, net: netState, check, hint, names, act: a => act(a, hostId), local });
  };
  const broadcast = () => conns.forEach((pid, conn) => { if (pid) net?.send(conn, { t: 'view', v: partyView(state, pool, pid, info, Date.now()) }); });
  const schedule = () => {
    clearTimeout(timer);
    if (state.conn === 'online' && ['count', 'q'].includes(state.phase)) {
      timer = setTimeout(() => act({ type: 'tick' }, hostId), Math.max(0, state.cur.endsAt - Date.now()) + 30);
    }
  };
  const commit = () => {
    if (state.phase === 'over' && !state.endSent) {
      state.endSent = true;
      const end = { cert: info.cert.slug, players: state.players.length };
      if (state.conn === 'online') usedRelay([...conns.keys()]).then(relay => trackEvent('party_end', { ...end, relay }));
      else trackEvent('party_end', end);
    }
    try {
      if (state.conn === 'pass' && state.phase !== 'lobby') sessionStorage.setItem(saveKey, JSON.stringify(state));
      else sessionStorage.removeItem(saveKey);
    } catch (_) {}
    schedule();
    broadcast();
    draw();
  };
  function act(a, from) {
    if (state.conn === 'pass' && state.phase === 'lobby') syncNames();
    const who = state.conn === 'pass' && a.type === 'answer' ? partyTurnId(state) : from;
    if (!partyAct(state, pool, a, who, state.conn === 'pass' ? who : hostId, Date.now())) return;
    if (['start', 'again'].includes(a.type)) trackEvent('party_started', { cert: info.cert.slug, mode: state.conn });
    commit();
  }
  function stop() {
    clearTimeout(timer);
    conns.forEach((pid, conn) => net?.send(conn, { t: 'bye' }));
    net?.destroy();
    net = null;
  }
  function onData(conn, msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'hi') {
      const pid = String(msg.pid || '').slice(0, 40);
      const back = state.players.find(p => p.id === pid && p.id !== hostId);
      if (back) { back.on = true; conns.set(conn, pid); commit(); return; }
      const why = state.phase !== 'lobby' ? 'started' : state.players.length >= PARTY.MAX_PLAYERS ? 'full' : !pid || pid === hostId ? 'bad' : '';
      if (why) { net.send(conn, { t: 'no', why }); return; }
      const name = partyCleanName(msg.name, t('party.playerN', { n: state.players.length + 1 }), state.players.map(p => p.name));
      state.players.push({ id: pid, name, score: 0, out: false, on: true });
      conns.set(conn, pid);
      hint = false;
      commit();
      return;
    }
    const pid = conns.get(conn);
    if (msg.t === 'act' && pid && ['answer', 'pick'].includes(msg.a?.type)) act({ type: msg.a.type, data: msg.a.data || {} }, pid);
  }
  function onClose(conn) {
    const pid = conns.get(conn);
    conns.delete(conn);
    if (!pid || [...conns.values()].includes(pid)) return;
    if (state.phase === 'lobby') state.players = state.players.filter(p => p.id !== pid);
    else { const p = state.players.find(x => x.id === pid); if (p) p.on = false; }
    if (!partyAct(state, pool, { type: 'drop' }, hostId, hostId, Date.now())) { commit(); return; }
    commit();
  }
  function goOnline(name) {
    try { localStorage.setItem('qb_party_name', name); } catch (_) {}
    state.players = [{ id: hostId, name: partyCleanName(name, t('party.playerN', { n: 1 })), score: 0, out: false, on: true }];
    runCheck();
  }
  // Network preflight before the room opens (net/checkNetwork.js): a network that blocks
  // phone-to-phone play is named before anyone waits, with Check again, Pass the phone and
  // Try anyway (partyNetHtml). An ok network opens the room at once.
  function runCheck() {
    const run = ++checkRun;
    check = null;
    netState = 'checking';
    draw();
    checkNetwork().then(res => {
      if (run !== checkRun || state.conn !== 'online' || !root.isConnected) return;
      check = res;
      if (res.go) openRoom();
      else { netState = 'blocked'; draw(); }
    });
  }
  function openRoom() {
    netState = 'connecting';
    draw();
    net = openHostNet({
      onOpen(code) {
        state.code = code;
        info.link = partyJoinUrl(code, info.cert.lang);
        netState = 'open';
        setTimeout(() => { if (state.phase === 'lobby' && state.players.length < PARTY.MIN_PLAYERS) { hint = true; draw(); } }, PARTY.CONNECT_MS);
        draw();
      },
      onConn(conn) { conns.set(conn, null); },
      onData,
      onClose,
      onFail() { if (!state.code) { netState = 'failed'; draw(); } },
    });
    setTimeout(() => { if (!state.code && net) { netState = 'failed'; draw(); } }, PARTY.CONNECT_MS);
  }
  function toPass() {
    stop();
    conns.clear();
    const keep = { format: state.format, finale: state.finale, rounds: state.rounds };
    Object.assign(state, newPartyState({ conn: 'pass', scope: state.scope }), keep);
    names = ['', ''];
    netState = 'open';
    hint = false;
    commit();
  }
  function local(name, el) {
    if (name === 'online') { goOnline(root.querySelector('#party-me')?.value || ''); return; }
    if (name === 'pass') { toPass(); return; }
    if (name === 'recheck') { runCheck(); return; }
    if (name === 'anyway') { openRoom(); return; }
    syncNames();
    if (name === 'add' && names.length < PARTY.MAX_PLAYERS) names.push('');
    if (name === 'remove' && names.length > PARTY.MIN_PLAYERS) names.splice(Number(el.dataset.i), 1);
    if (name === 'passStart') {
      const taken = [];
      state.players = names.map((n, i) => {
        const clean = partyCleanName(n, t('party.playerN', { n: i + 1 }), taken);
        taken.push(clean);
        return { id: `p${i}`, name: clean, score: 0, out: false, on: true };
      });
      act({ type: 'start' }, hostId);
      return;
    }
    draw();
    if (name === 'add') root.querySelector(`#party-name-${names.length - 1}`)?.focus();
  }
  window.addEventListener('pagehide', stop);
  window.addEventListener('popstate', () => setTimeout(() => { if (!root.isConnected) stop(); }, 300));
  return { draw, act, local, stop, get state() { return state; } };
}
