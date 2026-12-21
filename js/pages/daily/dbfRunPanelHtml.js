// The Today's run panel on the front page: one square per question of the run on hand (the
// counted run, or a practice replay part-way), empty before the first answer.
import { dbfSquaresHtml } from './dbfSquaresHtml.js';
import { t } from '../../i18n/t.js';

export function dbfRunPanelHtml(run, total) {
  return `<section class="dbf-panel dbf-runbox${run && run.res.length ? '' : ' is-empty'}"><h3 class="dbf-pt">${t('daily.runBox')}</h3>
    ${dbfSquaresHtml(run ? run.res : [], total)}</section>`;
}
