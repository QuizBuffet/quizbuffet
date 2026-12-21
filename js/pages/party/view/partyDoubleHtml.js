// "Last question: double points!" banner over the countdown, the question and its reveal.
import { PARTY } from '../../../data/party.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyDoubleHtml(view) {
  return view.meta?.double ? `<p class="party-double" role="status">${t('party.doubleBanner', { x: fmtNum(PARTY.LAST_X) })}</p>` : '';
}
