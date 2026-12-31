// The level bar under the top bar: fills with the right answers since the last level change
// (run.up of stepFor(level)) and says how many more raise the level, with the level they lead to at its
// right end (owner mock); at the top level it is full, says so and names the level.
import { stepFor } from './stepFor.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from './esc.js';
import { topLevel } from './topLevel.js';

export function levelBarHtml(run) {
  const top = run.lv >= topLevel(run);
  const need = stepFor(run.lv);
  const left = need - run.up;
  const pct = top ? 100 : Math.round((run.up / need) * 100);
  const text = top ? t('mm.g.lvTop') : t('mm.g.lvUp', { count: left, n: fmtNum(left) });
  return `<div class="mg-lv">
          <p class="mg-lvtext"><span>${esc(text)}</span><span>${esc(t('mm.lvBtn', { n: top ? run.lv : run.lv + 1 }))}</span></p>
          <span class="mg-lvbar" role="progressbar" aria-label="${esc(text)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></span>
        </div>`;
}
