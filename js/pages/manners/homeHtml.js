// The start view: one big Start first (owner: "where is start?"), a line on how it plays, and this
// browser's best round. The build draws it too, with Start disabled until the script runs.
import { t } from '../../i18n/t.js';
import { MN } from '../../data/manners.js';
import { esc } from '../mentalMath/esc.js';

export function homeHtml(store, ready) {
  const best = store.plays ? `<p class="mn-best">${esc(t('mn.best', { score: store.best, total: MN.ROUND }))}</p>` : '';
  return `
      <div class="mm-big mn-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${ready ? '' : ' disabled'}><span class="mm-bigt">${esc(t('mn.start'))}</span><span class="mm-bigs">${esc(t('mn.startSub', { n: MN.ROUND }))}</span></button></div>
      <p class="mn-howline">${esc(t('mn.howLine'))}</p>
      ${best}`;
}
