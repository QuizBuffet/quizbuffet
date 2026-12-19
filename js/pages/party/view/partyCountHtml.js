// Online countdown before a question: "Get ready" and 3, 2, 1 (the clock ticks it down).
import { partyHeadHtml } from './partyHeadHtml.js';
import { t } from '../../../i18n/t.js';

export function partyCountHtml(view) {
  return `${partyHeadHtml(view)}
    <p class="party-ready">${t('party.getReady')}</p>
    <p class="party-count party-clock" data-style="count" aria-live="off">${Math.ceil(view.endsIn / 1000)}</p>
    <div class="party-live"></div>`;
}
