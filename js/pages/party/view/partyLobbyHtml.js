// Online lobby. Host: the room ticket (code, join address, Copy invite link, Share where the
// phone has a share sheet, the QR code drawn after), the GAME and HOW YOU SCORE panels, "At the
// table" with the real players so far, and Start; after PARTY.CONNECT_MS with nobody in, "Nobody
// has joined yet" (mobile data advice) and pass the phone. A player: the room code, who is in and
// the host's settings, waiting for Start. Before the room is open: the network check, opening,
// or the failure, each on one ticket. Wide screens: a grid with the table on the right; phones:
// one column that scrolls, Start pinned at the bottom.
import { PARTY } from '../../../data/party.js';
import { partySettingsHtml } from './partySettingsHtml.js';
import { partyScoringHtml } from './partyScoringHtml.js';
import { partyRulePillsHtml } from './partyRulePillsHtml.js';
import { partySeatsHtml } from './partySeatsHtml.js';
import { partyNames } from './partyNames.js';
import { partyEsc } from './partyEsc.js';
import { partyNetHtml } from './partyNetHtml.js';
import { partyCardHtml } from './partyCardHtml.js';
import { partyBusyHtml } from './partyBusyHtml.js';
import { partyWaitHtml } from './partyWaitHtml.js';
import { t } from '../../../i18n/t.js';

export function partyLobbyHtml(view, ui) {
  if (ui.host && (ui.net === 'checking' || ui.net === 'blocked')) return partyNetHtml(ui.check, true);
  if (ui.host && ui.net === 'failed') {
    return partyCardHtml(`<p class="pt-notice-h" role="alert">${t('party.failed')}</p><p class="pt-notice-p">${t('party.tryWifiNote')}</p>
      <div class="pt-notice-btns"><button type="button" class="pt-cta" data-local="pass">${t('party.passInstead')}</button></div>`);
  }
  if (ui.host && !view.code) return partyCardHtml(`<p class="pt-notice-h" role="status">${t('party.connecting')}</p>${partyBusyHtml()}`);
  const shown = (view.link || '').replace(/^https?:\/\//, '').replace(/\?.*$/, '');
  const share = typeof navigator !== 'undefined' && navigator.share;
  const room = ui.host
    ? `<section class="pt-ticket pt-room"><div class="pt-room-copy">
        <p class="pt-kick pt-kick-blue">${t('party.code')}</p><p class="pt-code">${partyEsc(view.code)}</p>
        <p class="pt-room-p">${t('party.joinAt', { url: `<a href="${partyEsc(view.link)}">${partyEsc(shown)}</a>` })}</p>
        <div class="pt-room-btns"><button type="button" class="pt-btn-ink pt-copy" data-local="copy">${t('party.copyLink')}</button>${share ? `<button type="button" class="pt-btn-line" data-local="share">${t('party.share')}</button>` : ''}</div>
      </div><div class="pt-qr-tile"><div class="party-qr" aria-label="${t('party.qrAlt', { code: partyEsc(view.code) })}" role="img"></div></div></section>`
    : `<section class="pt-ticket pt-room pt-room-guest"><div class="pt-room-copy">
        <p class="pt-kick pt-kick-blue">${t('party.code')}</p><p class="pt-code">${partyEsc(view.code)}</p>
        <p class="pt-room-in" role="status">${t('party.joined', { name: partyNames(view, [view.me]) })}</p></div></section>`;
  const enough = view.players.length >= PARTY.MIN_PLAYERS;
  const msgs = [
    ui.host && ui.check?.relayed ? `<p class="pt-msg" role="status">${t('party.netRelay')}</p>` : '',
    ui.host && ui.hint && !enough ? `<div class="pt-msg pt-msg-warn" role="status"><p><strong>${t('party.tryWifi')}</strong> ${t('party.tryWifiNote')}</p></div>` : '',
  ].join('');
  const foot = ui.host
    ? `${msgs ? `<div class="pt-msgs">${msgs}</div>` : ''}${enough ? '' : `<p class="pt-foot-note">${t('party.waitMore')}</p>`}
      <button type="button" class="pt-cta pt-cta-wide" data-act="start"${enough ? '' : ' disabled'}>${t('party.start')}</button>
      <button type="button" class="pt-linkbtn" data-local="pass">${t('party.passInstead')}</button>`
    : partyWaitHtml(view, 'party.waitStart');
  return `<div class="pt-scr pt-lobby">
    <div class="pt-lobby-body">
      ${room}
      ${partySettingsHtml(view, ui.host)}
      <div class="pt-lobby-pills">${partyRulePillsHtml()}</div>
      ${partyScoringHtml()}
      <section class="pt-panel pt-seatsp"><div class="party-live">${partySeatsHtml(view)}</div></section>
    </div>
    <div class="pt-foot pt-lobby-foot">${foot}</div>
  </div>`;
}
