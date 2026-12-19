// The join page's form: room code (filled in from a QR link), nickname, Join, and the one-line
// notice about the signaling server, shown before anything connects. msg: an error or status.
import { PARTY } from '../../../data/party.js';
import { partyEsc } from '../view/partyEsc.js';
import { t } from '../../../i18n/t.js';
import { turnEnabled } from '../net/turnEnabled.js';

export function partyJoinFormHtml(code, name, msg = '', busy = false) {
  return `<h1 class="party-title">${t('party.joinTitle')}</h1>
    <form class="party-join" novalidate>
      <p class="party-line">${t('party.joinIntro')}</p>
      <label class="party-label" for="party-code">${t('party.code')}</label>
      <input type="text" id="party-code" class="party-input party-code-input" maxlength="${PARTY.CODE_LEN}" value="${partyEsc(code)}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text">
      <label class="party-label" for="party-me">${t('party.yourName')}</label>
      <input type="text" id="party-me" class="party-input" maxlength="${PARTY.NAME_MAX}" value="${partyEsc(name)}" autocomplete="nickname">
      <p class="party-note">${t('party.joinNote')}</p>${turnEnabled() ? `<p class="party-note">${t('party.relayNote')}</p>` : ''}
      <p class="party-result" role="status">${msg}</p>
      <button type="submit" class="next-btn"${busy ? ' disabled' : ''}>${busy ? t('party.joining') : t('party.join')}</button>
    </form>
    <p class="party-line">${t('party.startOwn')}</p>`;
}
