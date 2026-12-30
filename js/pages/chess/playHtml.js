// A lesson in play: lesson number and moves, the title and goal, the board (Black at the bottom
// when the player is Black), what was just played, and the tip with Start over (or, once the
// lesson is over, the verdict).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';
import { boardHtml } from './boardHtml.js';
import { promoHtml } from './promoHtml.js';
import { verdictHtml } from './verdictHtml.js';
import { inCheck } from './inCheck.js';
import { kingSq } from './kingSq.js';

export function playHtml(g) {
  const l = g.lesson, turn = g.pos.turn;
  const check = inCheck(g.pos) ? kingSq(g.pos.b, turn === 'w') : -1;
  const focus = g.focus >= 0 ? g.focus : g.sel >= 0 ? g.sel : kingSq(g.pos.b, g.player === 'w');
  const board = boardHtml(g.pos.b, { flip: g.player === 'b', sel: g.sel, targets: g.targets, last: g.last, check, play: true, focus, label: t('ch.boardLabel') });
  const best = l.best ? `<p class="ch-best">${esc(t(`ch.best.${l.kind}`, { count: l.best, n: fmtNum(l.best) }))}</p>` : '';
  const foot = g.over ? verdictHtml(g) : `<details class="ch-tip"><summary>${esc(t('ch.tip'))}</summary><p>${esc(t(`ch.l${l.id}.tip`))}</p>${best}</details>
          <div class="mm-row"><button type="button" class="mm-link" data-act="retry">${esc(t('ch.restart'))}</button></div>`;
  return `
      <div class="ch-play">
        <div class="ch-head">
          <p class="ch-kick">${esc(t('ch.lessonOf', { n: g.li + 1, total: CHESS.LESSONS.length }))} · ${esc(t('ch.moves', { n: fmtNum(g.pm) }))}</p>
          <h2 class="ch-title">${esc(t(`ch.l${l.id}.title`))}</h2>
          <p class="ch-goal">${esc(t(`ch.goal.${l.kind}`, { hold: CHESS.HOLD }))}</p>
        </div>
        <div class="ch-stage">${board}${g.promo ? promoHtml(g.player === 'w') : ''}</div>
        <p class="ch-status" role="status" aria-live="polite">${esc(g.said)}</p>
        <div class="ch-foot">${foot}</div>
      </div>`;
}
