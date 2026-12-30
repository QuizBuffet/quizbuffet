// Before each part: its name and place, the directions, one worked example (a level 1 item of the
// bank with its answer shown) and how many questions in how much time; the clock starts on Go.
import { t } from '../../i18n/t.js';
import { AT } from '../../data/armyTest.js';
import { esc } from '../mentalMath/esc.js';
import { promptHtml } from './promptHtml.js';
import { answerText } from './answerText.js';
import { fmtSec } from './fmtSec.js';

export function partIntroHtml(run) {
  const part = AT.PARTS[run.pi];
  const ex = run.examples[part.id];
  return `
      <div class="mm-run at-intro">
        <p class="mm-hud"><span>${esc(t('at.partOf', { n: run.pi + 1, total: AT.PARTS.length }))}</span><span>${esc(t('at.partMeta', { n: part.n, time: fmtSec(part.sec) }))}</span></p>
        <h2 class="mm-h at-h">${esc(t(`at.part.${part.id}`))}</h2>
        <p class="at-dir">${esc(t(`at.dir.${part.id}`))}</p>
        <div class="at-ex"><p class="mm-lab">${esc(t('at.example'))}</p>${promptHtml(part.id, ex)}<p class="at-ex-a">${esc(t('at.exampleAnswer', { a: answerText(part.id, ex, ex.ans) }))}</p></div>
        <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold at-go" data-act="go">${esc(t('at.go', { time: fmtSec(part.sec) }))}</button></div>
        <button type="button" class="mm-link" data-act="home">${esc(t('at.quit'))}</button>
      </div>`;
}
