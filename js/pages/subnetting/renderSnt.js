// Draws the whole drill area into its mount: tabs, the panel with the score line, the question
// and, once answered, the result. `focus` names what gets focus after the draw ('tab', 'input',
// 'verdict', 'choice' or none).
import { sntTabsHtml } from './sntTabsHtml.js';
import { sntBarHtml } from './sntBarHtml.js';
import { sntAskHtml } from './sntAskHtml.js';
import { sntResultHtml } from './sntResultHtml.js';
import { t } from '../../i18n/t.js';

export function renderSnt(ctx, root, focus = '') {
  root.innerHTML = `${sntTabsHtml(ctx)}
    <div class="snt-panel" id="snt-panel" role="tabpanel" aria-labelledby="snt-tab-${ctx.drill}">
      ${sntBarHtml(ctx)}
      ${sntAskHtml(ctx)}
      <div class="snt-live">${sntResultHtml(ctx)}</div>
      <p class="snt-keys">${t('snt.keys')}</p>
    </div>`;
  const el = {
    tab: () => root.querySelector('.snt-tab[aria-selected="true"]'),
    input: () => root.querySelector('#snt-in') || root.querySelector('.snt-choice'),
    verdict: () => root.querySelector('.snt-verdict'),
    choice: () => root.querySelector('.snt-choice'),
    mode: () => root.querySelector('.snt-mode[aria-pressed="true"]'),
  }[focus];
  const target = el && el();
  if (target) target.focus({ preventScroll: focus !== 'verdict' });
}
