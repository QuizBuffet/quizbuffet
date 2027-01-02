// The end of a lesson: solved or not in words and an icon (never colour alone), why, the moves it
// took, then Next lesson (or Try again), and the Report control for this lesson.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';

const FIX = { 1: 'rook', 2: 'rook', 3: 'bishops', 4: 'queen' };

export function verdictHtml(g) {
  const ok = g.over.solved, last = g.li === CHESS.LESSONS.length - 1;
  const why = t(`ch.${ok ? 'win' : 'fail'}.${g.over.why}`, { count: g.over.why === 'findMiss' ? g.miss : g.pm, n: fmtNum(g.over.why === 'findMiss' ? g.miss : g.pm), hold: CHESS.HOLD });
  // a stalemate in a checkmate lesson also says how to win instead
  const fix = g.over.why === 'stalemate' && !ok && FIX[g.lesson.id];
  const next = ok && !last ? `<button type="button" class="ch-key" data-act="next" id="ch-next">${esc(t('ch.next'))}</button>` : '';
  const again = `<button type="button" class="${ok && !last ? 'ch-pill' : 'ch-key'}" data-act="retry"${next ? '' : ' id="ch-next"'}>${esc(t('ch.retry'))}</button>`;
  return `<div class="ch-end ${ok ? 'ch-ok' : 'ch-no'}">
          <p class="ch-verdict"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'ch.solved' : 'ch.notYet'))}</p>
          <p class="ch-why">${esc(why)}</p>${fix ? `
          <p class="ch-why ch-fix">${esc(t(`ch.fix.${fix}`))}</p>` : ''}
          ${ok && g.allDone ? `<p class="ch-why">${esc(t('ch.allDone'))}</p>` : ''}
          <div class="ch-acts">${next}${again}${ok ? '' : `<button type="button" class="ch-pill" data-act="learn">${esc(t('ch.gd.show'))}</button>`}<button type="button" class="ch-link" data-act="home">${esc(t('ch.home'))}</button></div>
          ${reportQuestionHtml({ _storageKey: `chess--lesson-${g.lesson.id}`, id: `l${g.lesson.id}` })}
        </div>`;
}
