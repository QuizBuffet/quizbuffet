// One case, full screen: its place and difficulty, title, the scene and clues, the hint (hidden
// until opened, it costs the case's point), the question with its four choices (pinned at the
// bottom on phones), and once answered: what was picked, right or not in words and icons, the
// solution, Report and Next.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { sceneHtml } from './sceneHtml.js';
import { solutionHtml } from './solutionHtml.js';
import { levelOf } from './levelOf.js';

function picksHtml(c, got) {
  return c.choices.map((ch, i) => {
    let cls = '', tag = '';
    if (got !== null) {
      if (i === c.answer) { cls = ' dt-isright'; tag = `<span class="dt-tag"><span aria-hidden="true">&#10003;</span> ${esc(t('dt.tagRight'))}</span>`; }
      else if (i === got) { cls = ' dt-iswrong'; tag = `<span class="dt-tag"><span aria-hidden="true">&#10007;</span> ${esc(t('dt.tagYours'))}</span>`; }
    }
    return `<button type="button" class="dt-pick${cls}" data-pick="${i}"${got !== null ? ' disabled' : ''}><span class="dt-key" aria-hidden="true">${i + 1}</span><span lang="en">${esc(ch)}</span>${tag}</button>`;
  }).join('');
}

function afterHtml(c, got, hint, isLast) {
  const ok = got === c.answer;
  const pts = ok ? t(hint ? 'dt.pointHint' : 'dt.point1') : t('dt.point0');
  return `
        <div class="dt-after" id="dt-after">
          <p class="mm-verdict ${ok ? 'mm-ok' : 'mm-no'}" role="status"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'dt.right' : 'dt.wrong'))} ${esc(t('dt.youPicked', { a: c.choices[got] }))}${ok ? '' : ` ${esc(t('dt.answerIs', { a: c.choices[c.answer] }))}`}</p>
          <p class="dt-pts">${esc(pts)}</p>
          ${solutionHtml(c)}
          ${reportQuestionHtml({ _storageKey: 'detective--cases', id: c.id })}
          <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" id="dt-next" data-act="next">${esc(t(isLast ? 'dt.seeScore' : 'dt.next'))}</button></div>
        </div>`;
}

export function caseHtml(c, got, hint, total, isLast) {
  const hintBox = hint
    ? `<div class="dt-hint"><p class="mm-lab">${esc(t('dt.hintTitle'))}</p><p lang="en">${esc(c.hint)}</p></div>`
    : got === null ? `<div class="mm-row"><button type="button" class="mm-link" data-act="hint">${esc(t('dt.hintBtn'))}</button></div>` : '';
  return `
      <article class="mm-run dt-case${got === null ? ' dt-open-q' : ''}">
        <p class="mm-hud"><span>${esc(t('dt.caseOf', { n: c.id, total }))}</span><span>${esc(levelOf(c.id))}</span></p>
        <h2 class="mm-h dt-title" tabindex="-1" lang="en">${esc(c.title)}</h2>
        ${sceneHtml(c)}
        ${hintBox}
        <div class="dt-ask">
          <p class="dt-q" lang="en">${esc(c.q)}</p>
          <div class="dt-picks">${picksHtml(c, got)}</div>
          ${got === null ? `<p class="dt-note">${esc(t('dt.pickNote'))}</p>` : ''}
        </div>
        ${got === null ? '' : afterHtml(c, got, hint, isLast)}
      </article>`;
}
