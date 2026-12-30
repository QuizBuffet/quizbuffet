// The four answers of a read or pick question (keys 1 to 4): names for read, drawings for pick.
// A tap is the answer. Once answered they are locked, the right one tagged "Right answer" and a
// wrong pick "Your pick" (icons and words, never colour alone).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { itemInfo } from './itemInfo.js';
import { itemName } from './itemName.js';
import { strokeSvg } from './strokeSvg.js';

export function choicesHtml(q, last) {
  const btns = q.choices.map((id, i) => {
    const right = id === q.item, mine = last && last.pick === i;
    const state = !last ? '' : right ? ' sh-ok' : mine ? ' sh-no' : ' sh-dim';
    const tag = !last ? '' : right ? `<span class="sh-tag"><span aria-hidden="true">&#10003;</span> ${esc(t('sh.rightTag'))}</span>` : mine ? `<span class="sh-tag"><span aria-hidden="true">&#10007;</span> ${esc(t('sh.yourTag'))}</span>` : '';
    const face = q.k === 'pick'
      ? strokeSvg(id, { label: t('sh.choiceN', { n: i + 1 }) })
      : `<span class="sh-cname"${itemInfo(id).type === 'brief' ? ' lang="en"' : ''}>${esc(itemName(id))}</span>`;
    return `<button type="button" class="mm-bigbtn sh-pick${q.k === 'pick' ? ' sh-pick-svg' : ''}${state}" data-pick="${i}"${last ? ' disabled' : ''}><span class="at-key" aria-hidden="true">${i + 1}</span>${face}${tag}</button>`;
  }).join('');
  return `<div class="sh-picks">${btns}</div>`;
}
