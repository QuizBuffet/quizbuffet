// One problem on screen, for a lesson set, the challenge and the Daily 10: the top line (lesson
// and place, or the clock, score, combo and level), the problem, the answer box and, once
// answered, right or not in words with the worked line, and after a miss in a lesson or the Daily
// 10 the quick trick for that problem (trickFor). Once a lesson or Daily 10 problem is answered
// the number pad goes away, so the answer and Next sit where it was on a phone.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { roman } from './roman.js';
import { exprText } from './exprText.js';
import { comboX } from './comboX.js';
import { trickFor } from './trickFor.js';
import { keypadHtml } from './keypadHtml.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';

// The site's Report control for a book problem (mental-math/lesson-<n>#<key>) or a Daily 10 problem
// (mental-math/daily-<date>#d<i>, the same problem for everyone that day). Challenge problems are
// random and pass in a second, so they carry none.
function reportHtml(run) {
  const scope = run.kind === 'daily' ? `daily-${run.day}` : `lesson-${run.lesson}`;
  return reportQuestionHtml({ _storageKey: `mental-math--${scope}`, id: run.cur.key });
}

function hudHtml(run) {
  if (run.kind === 'challenge') {
    const x = comboX(run.combo);
    return `<div class="mm-hud mm-hud-c">
          ${run.endless ? `<span><span class="mm-lab">${esc(t('mm.right'))}</span><b>${fmtNum(run.right)}</b></span>` : `<span class="mm-clock"><span class="mm-lab">${esc(t('mm.time'))}</span><b id="mm-clock">${Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000))}</b></span>`}
          <span><span class="mm-lab">${esc(t('mm.score'))}</span><b id="mm-score">${fmtNum(run.score)}</b></span>
          <span class="mm-combo${x > 1 ? ' mm-hot' : ''}"><span class="mm-lab">${esc(t('mm.combo'))}</span><b>${fmtNum(run.combo)}</b>${x > 1 ? `<i>${esc(t('mm.comboX', { x }))}</i>` : ''}</span>
          <span><span class="mm-lab">${esc(t('mm.levelLabel'))}</span><b>${run.lv}</b></span>
        </div>`;
  }
  const where = run.kind === 'daily' ? t('mm.dailyTitle') : `${t('mm.lessonName', { n: roman(run.lesson) })} · ${t(`mm.topic.${run.topic}`)}`;
  // every Daily 10 problem says its level; a lesson's level is its place in the book
  const lvl = run.kind === 'daily' && run.cur.lv ? `<span>${esc(t('mm.levelLabel'))} ${run.cur.lv}</span>` : '';
  return `<div class="mm-hud"><span>${esc(where)}</span>${lvl}<span>${esc(t('mm.of', { n: run.i + 1, total: run.list.length }))}</span></div>
        <p class="mm-squares mm-dots" aria-hidden="true">${run.list.map((_, i) => `<span class="${i < run.res.length ? (run.res[i] ? 'mm-sq-r' : 'mm-sq-w') : i === run.i ? 'mm-sq-now' : ''}"></span>`).join('')}</p>`;
}

function afterHtml(run) {
  const l = run.last;
  if (!l) return '';
  const unit = l.p.u ? ` ${esc(l.p.u)}` : '';
  const head = l.ok
    ? `<p class="mm-verdict mm-ok"><span aria-hidden="true">&#10003;</span> ${esc(t('mm.right'))}: ${fmtNum(l.p.a)}${l.p.u ? ` ${esc(l.p.u)}` : ''}${l.pts ? ` <b>+${fmtNum(l.pts)}</b>` : ''}</p>`
    : `<p class="mm-verdict mm-no"><span aria-hidden="true">&#10007;</span> ${esc(l.skip ? t('mm.skipped') : t('mm.wrong'))} ${esc(t('mm.answerIs', { a: fmtNum(l.p.a) }))}${unit}</p>`;
  const typed = run.kind === 'challenge' && !l.skip && l.got != null ? `<p class="mm-typed">${esc(t('mm.youTyped', { a: fmtNum(l.got) }))}</p>` : '';
  const next = run.kind === 'challenge' ? (l.ok ? '' : `<button type="button" class="mm-btn mm-btn-gold" data-act="cnext" id="mm-next">${esc(t('mm.next'))}</button>`) : `<button type="button" class="mm-btn mm-btn-gold" data-act="next" id="mm-next">${esc(t(run.i + 1 >= run.list.length ? 'mm.finish' : 'mm.next'))}</button>`;
  const tr = !l.ok ? trickFor(l.p.x) : null;
  const trick = tr ? `<div class="mm-trick"><p class="mm-lab">${esc(t(`mm.trick.${tr.key}`))}</p><ol>${tr.steps.map(st => `<li>${esc(st)}</li>`).join('')}</ol></div>` : '';
  return `${typed}${head}<p class="mm-work"><span class="mm-lab">${esc(t('mm.worked'))}</span> ${esc(exprText(l.p.x))}${unit}</p>${trick}${next}${run.kind === 'challenge' ? '' : reportHtml(run)}`;
}

export function runHtml(run) {
  const p = run.cur;
  const shown = !!run.last && run.kind !== 'challenge';
  return `
      <div class="mm-run${run.kind === 'challenge' ? ' mm-run-c' : ''}">
        ${hudHtml(run)}
        <p class="mm-q" id="mm-q">${esc(p.q)}</p>
        <form class="mm-form" data-form="answer" autocomplete="off">
          <label class="mm-sr" for="mm-in">${esc(t('mm.answer'))}</label>
          <input id="mm-in" class="mm-in" type="text" inputmode="numeric" pattern="-?[0-9,]*" maxlength="8" enterkeyhint="go"${shown ? ' disabled' : ''} aria-describedby="mm-after">
          <button type="submit" class="mm-btn mm-btn-gold"${shown ? ' disabled' : ''}>${esc(t('mm.check'))}</button>
          ${run.kind === 'challenge' ? `<button type="button" class="mm-btn" data-act="skip">${esc(t('mm.skip'))}</button>` : ''}
        </form>
        ${shown ? '' : keypadHtml(false, !!run.endless)}
        <div class="mm-after" id="mm-after" aria-live="polite">${afterHtml(run)}</div>
        ${run.endless ? `<button type="button" class="mm-btn mm-btn-gold mm-done" data-act="done">${esc(t('mm.done'))}</button>` : ''}
        ${run.kind === 'challenge' ? `<p class="mm-hint">${esc(t(run.endless ? 'mm.playHint' : 'mm.goHint', { at: MM.COMBO_AT, x: MM.COMBO_X }))}</p>` : ''}
        <button type="button" class="mm-link" data-act="home">${esc(t('mm.quit'))}</button>
      </div>`;
}
