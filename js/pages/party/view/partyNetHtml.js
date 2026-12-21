// The network check's screen before online play (net/checkNetwork.js), on one ticket. check null:
// "Checking your network..." with busy dots. Otherwise the problem in plain words before anyone
// waits, with Check again (after switching to mobile data), Pass the phone (host only; a player
// is told to ask the host) and Try anyway (not when the matchmaking server itself is out of reach).
import { partyCardHtml } from './partyCardHtml.js';
import { partyBusyHtml } from './partyBusyHtml.js';
import { PT_WIFI } from './partyIcons.js';
import { t } from '../../../i18n/t.js';

export function partyNetHtml(check, host) {
  const icon = `<span class="pt-notice-ico" aria-hidden="true">${PT_WIFI}</span>`;
  if (!check) return partyCardHtml(`${icon}<p class="pt-notice-h" role="status">${t('party.netChecking')}</p>${partyBusyHtml()}`);
  const pass = host ? `<button type="button" class="pt-btn-ink" data-local="pass">${t('party.passInstead')}</button>` : '';
  if (check.verdict === 'unsupported') {
    return partyCardHtml(`${icon}<p class="pt-notice-h" role="alert">${t('party.netUnsupported')}</p>
      <p class="pt-notice-p">${t(host ? 'party.netUnsupportedNote' : 'party.netUnsupportedJoin')}</p><div class="pt-notice-btns">${pass}</div>`);
  }
  const likely = check.verdict === 'likely-blocked';
  const head = likely ? 'party.netLikely' : check.signaling ? 'party.netBlocked' : 'party.netNoSignal';
  const note = likely ? (host ? 'party.netLikelyNote' : 'party.netLikelyJoin') : (host ? 'party.netBlockedNote' : 'party.netBlockedJoin');
  const anyway = check.signaling ? `<button type="button" class="pt-linkbtn" data-local="anyway">${t('party.netAnyway')}</button>` : '';
  return partyCardHtml(`${icon}<p class="pt-notice-h" role="alert">${t(head)}</p>
    <p class="pt-notice-p">${t(note)}</p>
    <div class="pt-notice-btns"><button type="button" class="pt-cta" data-local="recheck">${t('party.netRecheck')}</button>${pass}</div>${anyway}`);
}
