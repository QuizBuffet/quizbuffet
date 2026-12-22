// The drill tabs (ARIA tabs: the selected one is the only tab stop, arrows move between them).
import { t } from '../../i18n/t.js';
import { SNT_DRILLS } from './sntDrills.js';

export function sntTabsHtml(ctx) {
  return `<div class="snt-tabs" role="tablist" aria-label="${t('snt.tabs')}">${SNT_DRILLS.map(d => {
    const on = d.id === ctx.drill;
    return `<button type="button" class="snt-tab" role="tab" id="snt-tab-${d.id}" data-tab="${d.id}" aria-selected="${on}" aria-controls="snt-panel" tabindex="${on ? 0 : -1}">${t(`snt.tab.${d.id}`)}</button>`;
  }).join('')}</div>`;
}
