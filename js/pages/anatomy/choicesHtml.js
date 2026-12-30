// Name it: the four names as big buttons, numbered 1 to 4 for keys. After the answer they are
// marked in words and icons (Right answer, Your pick), never colour alone.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { partName } from './partName.js';

export function choicesHtml(run) {
  const ask = run.order[run.qi];
  const last = run.last;
  return `<div class="an-picks">${run.choices[run.qi].map((id, i) => {
    const right = last && id === ask;
    const mine = last && id === last.pick && !last.ok;
    const tag = right ? `<span class="an-ptag"><span aria-hidden="true">&#10003;</span> ${esc(t('an.rightAnswer'))}</span>` : mine ? `<span class="an-ptag"><span aria-hidden="true">&#10007;</span> ${esc(t('an.yourPick'))}</span>` : '';
    return `<button type="button" class="an-pick${right ? ' an-pick-r' : mine ? ' an-pick-w' : ''}" data-pick="${i}"${last ? ' disabled' : ''}><span class="an-key" aria-hidden="true">${i + 1}</span><span class="an-pn">${esc(partName(id))}${tag}</span></button>`;
  }).join('')}</div>`;
}
