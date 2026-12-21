// The Ledger panel during a run: right, missed and left, counted from the run itself.
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function dbfLedgerHtml(run, total) {
  const right = run.res.filter(Boolean).length;
  const rows = [['daily.ledgerRight', right], ['daily.ledgerMissed', run.res.length - right], ['daily.ledgerLeft', total - run.res.length]];
  return `<section class="dbf-panel dbf-ledger"><h3 class="dbf-pt">${t('daily.ledger')}</h3>
    ${rows.map(([k, n]) => `<p class="dbf-led"><span>${t(k)}</span><b>${fmtNum(n)}</b></p>`).join('')}</section>`;
}
