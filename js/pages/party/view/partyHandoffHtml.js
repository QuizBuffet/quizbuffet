// Pass the phone: whose turn it is (a big avatar and "Pass the phone to Ana"), what the next
// question is worth when it is known, the button they press once they hold the phone, and
// every player's score as pills.
import { partyScorePillsHtml } from './partyScorePillsHtml.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { partyNames } from './partyNames.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyHandoffHtml(view) {
  const name = partyNames(view, [view.turn]);
  const p = view.players.find(x => x.id === view.turn);
  const go = view.format === 'board' && !view.stand ? 'party.handoffPick' : 'party.handoffGo';
  const which = view.stand ? t('party.standTitle') : t('party.qNum', { n: fmtNum(view.num), total: fmtNum(view.total) });
  const kick = view.upNext ? `${which} · ${t('party.points', { count: view.upNext, n: fmtNum(view.upNext) })}` : which;
  return `<div class="pt-scr pt-center pt-hand">
    <p class="pt-kick pt-kick-soft">${kick}</p>
    <div class="pt-bigav">${partyAvatarHtml(p?.name || '?')}</div>
    <h2 class="pt-hand-h">${t('party.handoff', { name })}</h2>
    <p class="pt-lead">${t('party.handoffNote', { name })}</p>
    <button type="button" class="pt-cta" id="next-btn" data-act="ready">${t(go, { name })} <span aria-hidden="true">→</span></button>
    <div class="party-live">${partyScorePillsHtml(view)}</div>
  </div>`;
}
