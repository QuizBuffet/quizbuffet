// The right-hand panel on wide play screens: "Leaderboard" (live) and the question progress
// under it. On phones it follows the screen's own content (hidden on the question itself, where
// the foot line gives the standings instead).
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { partyProgressHtml } from './partyProgressHtml.js';
import { t } from '../../../i18n/t.js';

export function partySideHtml(view) {
  return `<aside class="pt-panel pt-side" aria-labelledby="pt-lb-h">
    <div class="pt-side-head"><h2 class="pt-h3" id="pt-lb-h">${t('party.leaderboard')}</h2><span class="pt-side-note">${t('party.live')}</span></div>
    <div class="party-live">${partyPlayersHtml(view)}</div>
    <div class="pt-side-prog">${partyProgressHtml(view)}</div>
  </aside>`;
}
