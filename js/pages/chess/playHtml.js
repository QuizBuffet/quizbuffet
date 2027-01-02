// A lesson in play: close, lesson number and title, the goal, the board (Black at the bottom when
// the player is Black), what was just played, then the numbers, the tip and Start over (pull tabs on
// phones, pullsHtml.js). Once the lesson is over the verdict takes their place under the last move.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';
import { boardHtml } from './boardHtml.js';
import { promoHtml } from './promoHtml.js';
import { guideStep } from './guideStep.js';
import { coachHtml } from './coachHtml.js';
import { pullsHtml } from './pullsHtml.js';
import { verdictHtml } from './verdictHtml.js';
import { inCheck } from './inCheck.js';
import { kingSq } from './kingSq.js';
import { lessonMoves } from './lessonMoves.js';
import { guardedSquares } from './guardedSquares.js';
import { cannotTake } from './cannotTake.js';

export function playHtml(g) {
  const l = g.lesson, turn = g.pos.turn;
  const check = inCheck(g.pos) ? kingSq(g.pos.b, turn === 'w') : -1;
  const focus = g.focus >= 0 ? g.focus : g.sel >= 0 ? g.sel : kingSq(g.pos.b, g.player === 'w');
  let guide = null;
  if (g.guide) {
    guide = guideStep(g).move;
    // the words keep naming the move just made while the computer answers
    if (guide) { g.guide.moveTo = guide.to; g.guide.piece = g.pos.b[guide.from].toLowerCase(); g.guide.castle = g.guide.piece === 'k' && Math.abs(guide.to - guide.from) === 2; }
  }
  // crosses: every guarded square after a stalemate; in a guided checkmate lesson, every
  // square the black king may not step on; in the other guided lessons, a piece it may not take
  const guarded = g.over?.why === 'stalemate' ? guardedSquares(g.pos)
    : g.guide?.at !== 'go' ? [] : (l.kind === 'mate' ? guardedSquares({ b: g.pos.b, turn: 'b' }) : cannotTake(g.pos.b, g.player === 'w')).filter(sq => sq !== guide?.from && sq !== guide?.to);
  const board = boardHtml(g.pos.b, { flip: g.player === 'b', sel: g.sel, targets: g.targets, last: g.last, check, guide: guide || (g.hint >= 0 ? { from: g.hint, to: -1 } : null), guarded, play: true, focus: guide ? (g.sel === guide.from ? guide.to : guide.from) : focus, label: t('ch.boardLabel') });
  const tile = (n, label) => `<div class="ch-tile"><b>${fmtNum(n)}</b><span>${esc(label)}</span></div>`;
  const tiles = `<div class="ch-tiles">${tile(g.pm, t('ch.tMoves'))}${tile(lessonMoves(l), t(l.kind === 'find' ? 'ch.tAll' : l.best ? 'ch.tBest' : 'ch.tHold'))}</div>`;
  return `
      <div class="ch-play${g.over ? ' ch-done-l' : g.guide ? ` ch-guided${g.guide.at === 'go' ? '' : ' ch-words'}` : ''}">
        <div class="ch-head">
          <button type="button" class="ch-x" data-act="home" aria-label="${esc(t('ch.quit'))}"><span aria-hidden="true">&#10005;</span></button>
          <div><p class="ch-kick">${esc(t('ch.lessonOf', { n: g.li + 1, total: CHESS.LESSONS.length }))}</p>
          <h2 class="ch-title">${esc(t(`ch.l${l.id}.title`))}</h2></div>
        </div>
        <p class="ch-goal">${esc(t(`ch.goal.${l.kind}`, { hold: CHESS.HOLD }))}</p>
        <div class="ch-stage"><div class="ch-table">${board}${g.promo ? promoHtml(g.player === 'w') : ''}</div><p class="ch-hint">${esc(t('ch.hint'))}</p></div>
        <div class="ch-side">${g.guide ? coachHtml(g) : `<p class="ch-status" role="status" aria-live="polite">${esc(g.said)}</p>
        ${g.over ? verdictHtml(g) + tiles : pullsHtml(g, tiles)}`}</div>
      </div>`;
}
