// Pass the phone: whose turn it is, and the button they press once they hold the phone.
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { partyNames } from './partyNames.js';
import { t } from '../../../i18n/t.js';

export function partyHandoffHtml(view) {
  const name = partyNames(view, [view.turn]);
  const go = view.format === 'board' && !view.stand ? 'party.handoffPick' : 'party.handoffGo';
  return `<p class="party-head">${view.stand ? t('party.standTitle') : t('party.qNum', { n: view.num, total: view.total })}</p>
    <p class="party-big">${t('party.handoff', { name })}</p>
    <button type="button" class="next-btn" id="next-btn" data-act="ready">${t(go, { name })}</button>
    <div class="party-live">${partyPlayersHtml(view)}</div>`;
}
