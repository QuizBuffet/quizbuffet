// The end of a lesson: solved or not in words and an icon (never colour alone), why, the moves it
// took, then Next lesson (or Try again), and the Report control for this lesson.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';

export function verdictHtml(g) {
  const ok = g.over.solved, last = g.li === CHESS.LESSONS.length - 1;
  const why = t(`ch.${ok ? 'win' : 'fail'}.${g.over.why}`, { count: g.pm, n: fmtNum(g.pm), hold: CHESS.HOLD });
  const next = ok && !last ? `<button type="button" class="mm-btn mm-btn-gold" data-act="next" id="ch-next">${esc(t('ch.next'))}</button>` : '';
  const again = `<button type="button" class="mm-btn${ok && !last ? '' : ' mm-btn-gold'}" data-act="retry"${next ? '' : ' id="ch-next"'}>${esc(t('ch.retry'))}</button>`;
  return `<div class="ch-end ${ok ? 'ch-ok' : 'ch-no'}">
          <p class="ch-verdict"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'ch.solved' : 'ch.notYet'))}</p>
          <p class="ch-why">${esc(why)}</p>
          ${ok && g.allDone ? `<p class="ch-why">${esc(t('ch.allDone'))}</p>` : ''}
          <div class="mm-row">${next}${again}<button type="button" class="mm-link" data-act="home">${esc(t('ch.home'))}</button></div>
          ${reportQuestionHtml({ _storageKey: `chess--lesson-${g.lesson.id}`, id: `l${g.lesson.id}` })}
        </div>`;
}
