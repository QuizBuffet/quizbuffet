// Online countdown before a question: which question, the chips, "Get ready" and 3, 2, 1 in a
// cream disc with a dashed ring (the clock ticks it down).
import { partyHeadHtml } from './partyHeadHtml.js';
import { partyDoubleHtml } from './partyDoubleHtml.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyCountHtml(view) {
  const which = view.meta?.stand ? t('party.standTitle') : t('party.qNum', { n: fmtNum(view.num), total: fmtNum(view.total) });
  return `<div class="pt-scr pt-center pt-countscr">
    ${partyDoubleHtml(view)}<p class="pt-kick pt-kick-soft">${which}</p>${partyHeadHtml(view)}
    <p class="party-ready">${t('party.getReady')}</p>
    <div class="pt-count-disc"><p class="party-count party-clock" data-style="count" aria-live="off">${Math.ceil(view.endsIn / 1000)}</p></div>
    <div class="party-live"></div>
  </div>`;
}
