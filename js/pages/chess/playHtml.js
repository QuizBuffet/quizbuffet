// A lesson in play: close, lesson number and title, the goal, the board (Black at the bottom when
// the player is Black), what was just played, the tiles (moves made, best play), the tip and Start
// over. Once the lesson is over the verdict takes the place of the tip, right under the last move.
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
  const tile = (n, label) => `<div class="ch-tile"><b>${fmtNum(n)}</b><span>${esc(label)}</span></div>`;
  const tiles = `<div class="ch-tiles">${tile(g.pm, t('ch.tMoves'))}${l.best ? tile(l.best, t('ch.tBest')) : tile(CHESS.HOLD, t('ch.tHold'))}</div>`;
  const foot = `<div class="ch-foot"><section class="ch-tip"><h3>${esc(t('ch.tip'))}</h3><p>${esc(t(`ch.l${l.id}.tip`))}</p></section>
          <button type="button" class="ch-pill" data-act="retry">${esc(t('ch.restart'))}</button></div>`;
  return `
      <div class="ch-play">
        <div class="ch-head">
          <button type="button" class="ch-x" data-act="home" aria-label="${esc(t('ch.quit'))}"><span aria-hidden="true">&#10005;</span></button>
          <div><p class="ch-kick">${esc(t('ch.lessonOf', { n: g.li + 1, total: CHESS.LESSONS.length }))}</p>
          <h2 class="ch-title">${esc(t(`ch.l${l.id}.title`))}</h2></div>
        </div>
        <p class="ch-goal">${esc(t(`ch.goal.${l.kind}`, { hold: CHESS.HOLD }))}</p>
        <div class="ch-stage"><div class="ch-table">${board}${g.promo ? promoHtml(g.player === 'w') : ''}</div><p class="ch-hint">${esc(t('ch.hint'))}</p></div>
        <div class="ch-side"><p class="ch-status" role="status" aria-live="polite">${esc(g.said)}</p>
        ${g.over ? verdictHtml(g) + tiles : tiles + foot}</div>
      </div>`;
}
