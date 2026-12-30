// One answer button. Once answered, the right one says so and a wrong pick says so, with icons
// and words, never colour alone.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { knotName } from './knotName.js';

export function choiceHtml(q, id, i) {
  const label = `<span class="kn-ch-n" aria-hidden="true">${i + 1}</span> ${esc(knotName(id))}`;
  if (q.got === null) return `<button type="button" class="kn-ch" data-pick="${i}">${label}</button>`;
  const right = id === q.right, mine = id === q.got;
  const tag = right ? `<span class="kn-tag"><span aria-hidden="true">&#10003;</span> ${esc(t('kn.tagRight'))}</span>`
    : mine ? `<span class="kn-tag"><span aria-hidden="true">&#10007;</span> ${esc(t('kn.tagMine'))}</span>` : '';
  return `<button type="button" class="kn-ch${right ? ' kn-ch-ok' : mine ? ' kn-ch-no' : ''}" disabled>${label}${tag}</button>`;
}
