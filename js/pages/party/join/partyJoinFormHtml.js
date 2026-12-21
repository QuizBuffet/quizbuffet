// The join page's form on one ticket: room code (filled in from a QR link), nickname, Join, and
// the one-line notice about the STUN check and PeerJS, shown before anything connects (plus the
// relay note when TURN is on). msg: an error or status. Under the ticket: how to host your own.
import { PARTY } from '../../../data/party.js';
import { partyEsc } from '../view/partyEsc.js';
import { partyCardHtml } from '../view/partyCardHtml.js';
import { t } from '../../../i18n/t.js';
import { turnEnabled } from '../net/turnEnabled.js';

export function partyJoinFormHtml(code, name, msg = '', busy = false) {
  return `<h1 class="party-title">${t('party.joinTitle')}</h1>${partyCardHtml(`<form class="party-join" novalidate>
      <p class="pt-chip-o">${t('mode.social')}</p>
      <h2 class="pt-h2">${t('party.joinShort')}</h2>
      <p class="pt-room-p">${t('party.joinIntro')}</p>
      <label class="pt-label" for="party-code">${t('party.code')}</label>
      <input type="text" id="party-code" class="pt-input pt-code-input" maxlength="${PARTY.CODE_LEN}" value="${partyEsc(code)}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text">
      <label class="pt-label" for="party-me">${t('party.yourName')}</label>
      <input type="text" id="party-me" class="pt-input" maxlength="${PARTY.NAME_MAX}" value="${partyEsc(name)}" autocomplete="nickname">
      <p class="pt-note">${t('party.joinNote')}</p>${turnEnabled() ? `<p class="pt-note">${t('party.relayNote')}</p>` : ''}
      <p class="pt-msg-ink" role="status">${msg}</p>
      <button type="submit" class="pt-cta pt-cta-wide"${busy ? ' disabled' : ''}>${busy ? t('party.joining') : t('party.join')}</button>
    </form>`, `<p class="pt-under">${t('party.startOwn')}</p>`, 'pt-join-card')}`;
}
