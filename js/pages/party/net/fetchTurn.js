// Fetches TURN relay credentials from Metered (PARTY.TURN, see "TURN relay" in CLAUDE.md) once per
// page and keeps them in memory, so the host's room and a player's join reuse the same answer.
// Resolves to the TURN entries only ([{ urls, username, credential }]; the STUN entry Metered
// also returns is dropped, Google's stays first). Resolves to [] when TURN is not configured,
// and also when the request fails or takes longer than PARTY.TURN_MS: the game then runs on
// STUN only, with nothing shown beyond a console note. A failed fetch is retried next call.
import { PARTY } from '../../../data/party.js';
import { turnEnabled } from './turnEnabled.js';

let cached = null;

const isTurn = s => s && (s.username && s.credential) && [].concat(s.urls || s.url || []).some(u => /^turns?:/i.test(u));

export function fetchTurn(ms = PARTY.TURN_MS) {
  if (!turnEnabled()) return Promise.resolve([]);
  if (cached) return cached;
  const { app, apiKey } = PARTY.TURN;
  const host = app.includes('.') ? app : `${app}.metered.live`;
  const url = `https://${host}/api/v1/turn/credentials?apiKey=${encodeURIComponent(apiKey)}`;
  const run = new Promise(resolve => {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const fail = why => {
      clearTimeout(timer);
      if (cached === run) cached = null;
      console.warn('[party] TURN relay unavailable, using STUN only:', why);
      resolve([]);
    };
    const timer = setTimeout(() => { ctl?.abort(); fail('timeout'); }, ms);
    fetch(url, { signal: ctl?.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'origin' })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(list => {
        const turn = (Array.isArray(list) ? list : list?.iceServers || []).filter(isTurn)
          .map(s => ({ urls: s.urls || s.url, username: s.username, credential: s.credential }));
        if (!turn.length) { fail('no TURN entries'); return; }
        clearTimeout(timer);
        resolve(turn);
      })
      .catch(e => fail(e?.message || 'error'));
  });
  cached = run;
  return run;
}
