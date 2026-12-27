// The two section tabs, Books and Key lessons (ARIA tabs: arrows move between them).
import { t } from '../../i18n/t.js';

export const TYP_TABS = ['books', 'lessons'];

export function tabsHtml(ctx) {
  return `<div class="typ-tabs" role="tablist" aria-label="${t('typ.tabs')}">${TYP_TABS.map(id => {
    const on = id === ctx.tab;
    return `<button type="button" class="typ-tab" role="tab" id="typ-tab-${id}" data-tab="${id}" aria-selected="${on}" aria-controls="typ-panel" tabindex="${on ? 0 : -1}">${t(`typ.tab.${id}`)}</button>`;
  }).join('')}</div>`;
}
