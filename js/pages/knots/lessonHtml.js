// One step of a lesson: the drawing, "Step i of n", what to do, what the knot is for, its safety
// line, and Previous, Play (only when motion is welcome) and Next, pinned at the bottom.
import { t } from '../../i18n/t.js';
import { KN } from '../../data/knots.js';
import { KNOT_FIGS } from '../../data/knotFigs.js';
import { esc } from '../mentalMath/esc.js';
import { knotSvg } from './knotSvg.js';
import { knotName } from './knotName.js';

export function lessonHtml(ls, playing, motion) {
  const k = KN.KNOTS.find(x => x.id === ls.id);
  const n = KN.KNOTS.indexOf(k) + 1;
  const name = knotName(k.id);
  const last = ls.step === k.steps - 1;
  const play = motion ? `<button type="button" class="mm-btn kn-play" data-act="play" aria-pressed="${playing}">${esc(t(playing ? 'kn.pause' : 'kn.play'))}</button>` : '';
  return `
      <div class="kn-run">
        <p class="kn-top">${esc(t('kn.lessonOf', { n, total: KN.KNOTS.length }))}</p>
        <h2 class="kn-name">${esc(name)}</h2>
        <div class="kn-fig">${knotSvg(KNOT_FIGS[k.id][ls.step], esc(t('kn.figStep', { name, i: ls.step + 1 })))}</div>
        <p class="kn-step-n">${esc(t('kn.stepOf', { i: ls.step + 1, n: k.steps }))}</p>
        <p class="kn-step" aria-live="polite">${esc(t(`kn.k.${k.id}.s${ls.step + 1}`))}</p>
        <p class="kn-use"><b>${esc(t('kn.forLabel'))}</b> ${esc(t(`kn.k.${k.id}.use`))}</p>
        <p class="kn-safe"><b>${esc(t('kn.safetyLabel'))}</b> ${esc(t(`kn.k.${k.id}.safe`))}</p>
        <div class="kn-foot kn-steps">
          <button type="button" class="mm-btn" data-act="prev"${ls.step ? '' : ' disabled'}>${esc(t('kn.prev'))}</button>
          ${play}
          <button type="button" class="mm-btn mm-btn-gold kn-next" data-act="${last ? 'check' : 'next'}">${esc(t(last ? 'kn.checkBtn' : 'kn.next'))}</button>
        </div>
      </div>`;
}
