// The network check's screen before online play (net/checkNetwork.js). check null: "Checking
// your network...". Otherwise the problem in plain words before anyone waits, with Check again
// (after switching to mobile data), Pass the phone (host only; a player is told to ask the host)
// and Try anyway (not when the matchmaking server itself is out of reach).
import { t } from '../../../i18n/t.js';

export function partyNetHtml(check, host) {
  if (!check) return `<p class="party-big" role="status">${t('party.netChecking')}</p>`;
  const pass = host ? `<button type="button" class="next-btn" data-local="pass">${t('party.passInstead')}</button>` : '';
  if (check.verdict === 'unsupported') {
    return `<p class="party-big" role="alert">${t('party.netUnsupported')}</p>
      <p class="party-line">${t(host ? 'party.netUnsupportedNote' : 'party.netUnsupportedJoin')}</p>${pass}`;
  }
  const likely = check.verdict === 'likely-blocked';
  const head = likely ? 'party.netLikely' : check.signaling ? 'party.netBlocked' : 'party.netNoSignal';
  const note = likely ? (host ? 'party.netLikelyNote' : 'party.netLikelyJoin') : (host ? 'party.netBlockedNote' : 'party.netBlockedJoin');
  const anyway = check.signaling ? `<button type="button" class="party-link-btn" data-local="anyway">${t('party.netAnyway')}</button>` : '';
  return `<p class="party-big" role="alert">${t(head)}</p>
    <p class="party-line">${t(note)}</p>
    <button type="button" class="next-btn" data-local="recheck">${t('party.netRecheck')}</button>
    ${pass}${anyway}`;
}
