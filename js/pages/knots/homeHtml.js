// The home view: one big Start (the trucker's hitch for a new player, else the next lesson not
// done, else the quiz), the ten lessons with their finished drawings, and the quiz. The build
// draws it too, with every button disabled until initKnots.js runs.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { KN } from '../../data/knots.js';
import { esc } from '../mentalMath/esc.js';
import { knotSvg } from './knotSvg.js';
import { finFig } from './finFig.js';
import { knotName } from './knotName.js';
import { nextKnot } from './nextKnot.js';

export function homeHtml(store, ready) {
  const off = ready ? '' : ' disabled';
  const next = nextKnot(store);
  const n = next ? KN.KNOTS.findIndex(k => k.id === next) + 1 : 0;
  const sub = next ? t('kn.startSub', { n, name: knotName(next) }) : t('kn.startQuiz');
  const done = KN.KNOTS.filter(k => store.done?.[k.id]).length;
  const total = KN.QUIZ_NAME + KN.QUIZ_JOB;
  const tiles = KN.KNOTS.map((k, i) => {
    const ok = !!store.done?.[k.id];
    return `<li><button type="button" class="kn-tile${ok ? ' kn-done' : ''}" data-act="lesson" data-knot="${k.id}"${off}>
          ${knotSvg(finFig(k.id), esc(knotName(k.id)))}
          <span class="kn-tile-n">${esc(t('kn.lessonN', { n: i + 1 }))}${ok ? ` <span class="kn-tick"><span aria-hidden="true">&#10003;</span> ${esc(t('kn.doneMark'))}</span>` : ''}</span>
          <b>${esc(knotName(k.id))}</b></button></li>`;
  }).join('');
  return `
      <div class="mm-big kn-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${off}><span class="mm-bigt">${esc(t('kn.start'))}</span><span class="mm-bigs">${esc(sub)}</span></button></div>
      <p class="kn-prog">${esc(t('kn.progress', { done, total: KN.KNOTS.length }))}</p>
      <h2 class="kn-h">${esc(t('kn.lessonsTitle'))}</h2>
      <ol class="kn-list">${tiles}</ol>
      <div class="kn-quizbox">
        <button type="button" class="mm-btn mm-btn-gold" data-act="quiz"${off}>${esc(t('kn.quizBtn'))}</button>
        <p>${esc(t('kn.quizSub', { n: total }))}</p>
        ${store.plays ? `<p class="kn-best">${esc(t('kn.best', { score: fmtNum(store.best), total }))}</p>` : ''}
      </div>
      <p class="kn-safe-all" role="note">${esc(t('kn.safetyAll'))}</p>`;
}
