// The answer panel under the map. Before an answer: the tap hint (find modes) or the four choices
// (Name it, keys 1 to 4 on a computer). After: what was answered, right or not in words and icons,
// and Next (or See my score after the last question).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { placeName } from './placeName.js';

const OK = '<span aria-hidden="true">&#10003;</span>';
const NO = '<span aria-hidden="true">&#10007;</span>';

function choices(ctx, q, got) {
  return `<div class="mp-choices">${q.choices.map((id, i) => {
    const mark = got == null ? '' : id === q.id ? ' mp-c-ok' : id === got ? ' mp-c-no' : '';
    const tag = got == null ? '' : id === q.id ? `<span class="mp-tag">${OK} ${esc(t('mp.rightAnswer'))}</span>` : id === got ? `<span class="mp-tag">${NO} ${esc(t('mp.yourPick'))}</span>` : '';
    return `<button type="button" class="mm-bigbtn mp-c${mark}" data-pick="${id}"${got == null ? '' : ' disabled'}><span class="mp-key" aria-hidden="true">${i + 1}</span><span class="mp-cn">${esc(placeName(ctx.data, id))}</span>${tag}</button>`;
  }).join('')}</div>`;
}

export function panelHtml(ctx) {
  const run = ctx.run, q = run.qs[run.i], got = run.got[run.i];
  const name = placeName(ctx.data, q.id);
  if (got == null) {
    if (run.mode === 'name') return choices(ctx, q, null);
    return `<p class="mp-hint">${esc(t(run.mode === 'us' ? 'mp.tapState' : 'mp.tapCountry'))}</p><p class="mp-note" id="mp-note" aria-live="polite"></p>`;
  }
  const ok = got === q.id;
  const verdict = ok ? `${OK} ${esc(t('mp.right', { name }))}`
    : `${NO} ${esc(t(run.mode === 'name' ? 'mp.wrongPick' : 'mp.wrongTap', { got: placeName(ctx.data, got), name }))}`;
  const last = run.i + 1 >= run.qs.length;
  return `${run.mode === 'name' ? choices(ctx, q, got) : ''}
        <p class="mp-verdict ${ok ? 'mm-ok' : 'mm-no'}" role="status">${verdict}</p>
        <button type="button" class="mm-btn mm-btn-gold mp-next" id="mp-next" data-act="next">${esc(t(last ? 'mp.seeScore' : 'mp.next'))}</button>`;
}
