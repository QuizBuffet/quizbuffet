// The colour key under the table: one swatch per block, named in words.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function legendHtml() {
  return `<p class="pt-legend"><span>${esc(t('pt.legend'))}</span>${['s', 'p', 'd', 'f'].map(b => `<span class="pt-key"><i class="pt-sw pt-b${b}" aria-hidden="true"></i>${esc(t('pt.blockLabel', { b }))}</span>`).join('')}</p>`;
}
