// This sitting's situations under the score card, with your answer and, when it differs, ours.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { ansLabel } from './ansLabel.js';

export function reviewHtml(r) {
  const rows = r.items.map((it, k) => {
    const ok = r.got[k] === it.a;
    return `<li class="${ok ? 'mn-rv-ok' : 'mn-rv-no'}"><b class="mn-rn">${r.from + k + 1}</b><div><p class="mn-rs" lang="en">${esc(it.s)}</p><p class="mn-ra"><span aria-hidden="true">${ok ? '&#10003;' : '&#10005;'}</span> ${esc(t('mn.yourAnswer', { answer: ansLabel(r.got[k]) }))}${ok ? '' : ` · ${esc(t('mn.ourAnswer', { answer: ansLabel(it.a) }))}`}</p></div></li>`;
  }).join('');
  return `<h2 class="mn-rh">${esc(t('mn.reviewTitle'))}</h2>
        <ol class="mn-review">${rows}</ol>`;
}
