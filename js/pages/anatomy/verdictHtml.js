// After an answer: right or not in words (with an icon), what the player tapped or picked, where
// the right part is, then Next and the Report control.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { partName } from './partName.js';
import { boldIn } from './boldIn.js';

export function verdictHtml(run) {
  const ask = run.order[run.qi];
  const last = run.last;
  const name = partName(ask);
  let lines;
  if (last.ok) lines = `<p class="an-verdict mm-ok"><span aria-hidden="true">&#10003;</span> ${esc(t('an.ok'))} ${boldIn(t('an.thatIs', { part: name }), name)}</p>`;
  else {
    const other = run.mode === 'find' ? last.near : last.pick;
    const what = other ? boldIn(t(run.mode === 'find' ? 'an.youTapped' : 'an.youPicked', { part: partName(other) }), partName(other)) : esc(t('an.tooFar'));
    lines = `<p class="an-verdict mm-no"><span aria-hidden="true">&#10007;</span> ${esc(t('an.no'))} ${what}</p><p class="an-where">${boldIn(t('an.isHere', { part: name }), name)}</p>`;
  }
  const end = run.qi + 1 >= run.order.length;
  return `<div class="an-after" role="status">${lines}</div>
      <button type="button" class="mm-btn mm-btn-gold an-next" id="an-next" data-act="next">${esc(t(end ? 'an.finish' : 'an.next'))}</button>
      ${reportQuestionHtml({ _storageKey: `anatomy--${run.plate}`, id: `${run.mode}.${ask}` })}`;
}
