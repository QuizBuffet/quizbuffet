// One note: the step and count, right answers and the run in a row, the sound switch, the staff
// (drawn in code), then before an answer the prompt, after it what was played, right or not, the
// note's name and place on the staff, Next and Report; the keyboard is pinned under it.
import { t } from '../../i18n/t.js';
import { PN } from '../../data/piano.js';
import { esc } from '../mentalMath/esc.js';
import { getSoundEnabled } from '../../utils/soundPref.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { staffSvg } from './staffSvg.js';
import { keyboardHtml } from './keyboardHtml.js';
import { noteName } from './noteName.js';
import { keyName } from './keyName.js';
import { posText } from './posText.js';
import { pitch } from './pitch.js';

export function runHtml(run) {
  const { step, cur, last } = run;
  const rightPc = pitch(cur.p).pc;
  const sound = getSoundEnabled();
  let after;
  if (!last) after = `<p class="pn-ask">${esc(t('pn.ask'))}</p>`;
  else {
    const name = noteName(cur.p);
    const verdict = last.ok ? `<p class="mm-verdict mm-ok">${esc(t('pn.right', { name }))}</p>`
      : `<p class="mm-verdict mm-no">${esc(t('pn.wrong', { pick: keyName(last.pick, step.n >= 15), name }))}</p>`;
    const id = `${cur.p}-${cur.staff[0]}`;
    after = `${verdict}<p class="pn-pos">${esc(posText(cur))}</p>${run.passNow ? `<p class="mm-flag">${esc(t('pn.passNow'))}</p>` : ''}
        <button type="button" id="pn-next" class="mm-btn mm-btn-gold" data-act="next">${esc(t(run.i + 1 >= PN.ROUND ? 'pn.finish' : 'pn.next'))}</button>
        ${reportQuestionHtml({ _storageKey: `piano--step-${step.n}`, id })}`;
  }
  return `
      <div class="pn-run">
        <div class="mm-hud pn-hud"><span class="pn-hstep">${esc(t('pn.stepN', { n: step.n }))}</span><span>${esc(t('pn.of', { n: run.i + 1, total: PN.ROUND }))}</span><span>${esc(t('pn.rightN', { n: run.right }))}</span><span>${esc(t('pn.row', { n: run.row, need: PN.PASS_RUN }))}</span>
          <button type="button" class="pn-snd" data-act="sound" aria-pressed="${sound}">${esc(t(sound ? 'pn.soundOn' : 'pn.soundOff'))}</button></div>
        <p class="pn-title">${esc(t(`pn.step.${step.n}`))}</p>
        <div class="pn-paper">${staffSvg(cur, step.clef, esc(t('pn.staffAria', { staff: t(`pn.staff.${cur.staff}`) })))}</div>
        <div class="pn-after" aria-live="polite">${after}</div>
        <div class="pn-kbwrap">${keyboardHtml(step.n, last, rightPc)}<p class="mm-hint pn-keys">${esc(t('pn.keysHint'))}</p></div>
      </div>`;
}
