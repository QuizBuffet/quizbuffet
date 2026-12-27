// The finger colours of the keyboard guide, named (shown beside the guide on wide screens).
import { t } from '../../i18n/t.js';

export function legendHtml() {
  return `<ul class="typ-legend">${['p', 'r', 'm', 'i', 't'].map(f => `
      <li><span class="typ-sw typ-f-${f}" aria-hidden="true"></span>${t(`typ.fing.${f}`)}</li>`).join('')}
    </ul>`;
}
