// One question of a round: where the player is (mode, n of 10, right so far, a square per
// question), the prompt and four (or two) answer buttons; once answered the buttons show the right
// answer and the player's pick in words and icons (never colour alone), then the verdict, the
// source of every line shown, the Report control and Next. The answer buttons and Next sit in
// .fw-dock, pinned at the bottom of the screen on phones.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { quoteHtml } from './quoteHtml.js';
import { sourceHtml } from './sourceHtml.js';

function pick(label, i, q, got, cls = '') {
  const done = got !== undefined;
  const right = i === q.ans, mine = i === got;
  const tag = done && right ? `<span class="fw-tag fw-tag-r"><span aria-hidden="true">&#10003;</span> ${esc(t('fw.rightAnswer'))}</span>`
    : done && mine ? `<span class="fw-tag fw-tag-w"><span aria-hidden="true">&#10007;</span> ${esc(t('fw.yourPick'))}</span>` : '';
  const state = done ? (right ? ' fw-r' : mine ? ' fw-w' : ' fw-dim') : '';
  return `<button type="button" class="fw-pick${cls}${state}" data-pick="${i}"${done ? ' disabled' : ''}><span class="fw-key" aria-hidden="true">${i + 1}</span><span class="fw-pt">${label}</span>${tag}</button>`;
}

export function questionHtml(run, bank) {
  const q = run.qs[run.i];
  const got = run.got[run.i];
  const done = got !== undefined;
  const lines = (Array.isArray(q.l) ? q.l : [q.l]).map(id => bank.line[id]);
  const right = run.got.filter((g, i) => g === run.qs[i].ans).length;
  const dots = run.qs.map((x, i) => `<span class="${i < run.got.length ? (run.got[i] === x.ans ? 'mm-sq-r' : 'mm-sq-w') : i === run.i ? 'mm-sq-now' : ''}"></span>`).join('');
  let prompt, picks;
  if (q.m === 'when') {
    prompt = `<p class="fw-ask">${esc(t('fw.askWhen'))}</p>`;
    picks = lines.map((l, i) => pick(quoteHtml(l), i, q, got, ' fw-pick-q')).join('');
  } else {
    prompt = `<p class="fw-ask">${esc(t(q.m === 'who' ? 'fw.askWho' : 'fw.askFinish'))}</p>${quoteHtml(lines[0], { gap: q.m === 'finish' && !done, fill: q.m === 'finish' && done })}`;
    picks = q.ch.map((c, i) => pick(`<span lang="en">${esc(c)}</span>`, i, q, got)).join('');
  }
  const after = done ? `
          <div class="fw-after" role="status">
            <p class="mm-verdict ${got === q.ans ? 'mm-ok' : 'mm-no'}"><span aria-hidden="true">${got === q.ans ? '&#10003;' : '&#10007;'}</span> ${esc(t(got === q.ans ? 'fw.right' : 'fw.wrong'))}</p>
            ${lines.map(l => sourceHtml(bank.doc[l.d])).join('')}
            ${lines.map(l => reportQuestionHtml({ _storageKey: `famous-words--${l.d}`, id: l.id })).join('')}
          </div>` : '';
  const next = done ? `<button type="button" class="mm-btn mm-btn-gold fw-next" id="fw-next" data-act="next">${esc(t(run.i + 1 >= run.qs.length ? 'fw.seeScore' : 'fw.next'))}</button>` : '';
  return `
      <div class="fw-run">
        <div class="mm-hud"><span>${esc(t(`fw.mode.${q.m}`))}</span><span>${esc(t('fw.of', { n: run.i + 1, total: run.qs.length }))}</span><span>${esc(t('fw.rightSoFar', { n: fmtNum(right) }))}</span></div>
        <p class="mm-squares mm-dots" aria-hidden="true">${dots}</p>
        <div class="fw-prompt">${prompt}${after}</div>
        <div class="fw-dock">
          <div class="fw-picks${q.m === 'when' ? ' fw-two' : ''}">${picks}</div>
          ${next}
        </div>
      </div>`;
}
