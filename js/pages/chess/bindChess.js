// The one set of listeners for #ch-app: squares (data-sq), promotion choices (data-promo),
// buttons (data-act), arrow keys on the board and Escape to leave a lesson.
import { CHESS } from '../../data/chess.js';
import { legalMoves } from './legalMoves.js';
import { tapSquare } from './tapSquare.js';
import { playerMove } from './playerMove.js';
import { tryMove } from './tryMove.js';
import { startLesson } from './startLesson.js';
import { openLesson } from './openLesson.js';
import { computerReply } from './computerReply.js';
import { leaveLesson } from './leaveLesson.js';
import { nextLesson } from './nextLesson.js';
import { moveFocus } from './moveFocus.js';
import { renderChess } from './renderChess.js';
import { fitBoard } from './fitBoard.js';
import { setPull } from './setPull.js';

export function bindChess(ctx) {
  const root = ctx.root;
  addEventListener('resize', () => { if (ctx.view === 'play') fitBoard(ctx); });
  root.addEventListener('click', e => {
    const tab = e.target.closest('.ch-tab');
    if (tab) { setPull(root, tab.getAttribute('aria-expanded') === 'true' ? null : tab); return; }
    // a tap anywhere else tucks an open drawer away, and does nothing more
    if (!e.target.closest('.ch-drawer') && !e.target.closest('[data-act]') && setPull(root)) return;
    const sq = e.target.closest('[data-sq]');
    if (sq && root.contains(sq)) { tapSquare(ctx, Number(sq.dataset.sq)); return; }
    const pr = e.target.closest('[data-promo]');
    if (pr && ctx.g?.promo) {
      const { from, to } = ctx.g.promo;
      const m = legalMoves(ctx.g.pos).find(x => x.from === from && x.to === to && x.promo === pr.dataset.promo);
      if (m) (ctx.g.line ? tryMove : playerMove)(ctx, m);
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'start') openLesson(ctx, nextLesson(ctx.store));
    else if (act === 'lesson') startLesson(ctx, Number(b.dataset.li));
    else if (act === 'learn') startLesson(ctx, b.dataset.li ? Number(b.dataset.li) : ctx.g.li, true);
    else if (act === 'gstart') {
      ctx.g.guide.at = 'go';
      if (ctx.g.player !== ctx.g.pos.turn) computerReply(ctx);
      renderChess(ctx, 'board');
    } else if (act === 'book') {
      const box = root.querySelector(`#${b.getAttribute('aria-controls')}`);
      box.hidden = !box.hidden;
      b.setAttribute('aria-expanded', String(!box.hidden));
    } else if (act === 'retry') startLesson(ctx, ctx.g.li);
    else if (act === 'next') openLesson(ctx, Math.min(ctx.g.li + 1, CHESS.LESSONS.length - 1));
    else if (act === 'unpromo') { ctx.g.promo = null; renderChess(ctx, 'board'); }
    else if (act === 'home') leaveLesson(ctx);
  });
  // Escape wherever focus is (a tap does not always move focus into the board)
  root.ownerDocument.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || ctx.view !== 'play' || e.target.closest?.('.rq')) return;
    if (setPull(root)) return;
    if (ctx.g?.promo) { ctx.g.promo = null; renderChess(ctx, 'board'); } else leaveLesson(ctx);
  });
  root.addEventListener('keydown', e => {
    const sq = e.target.closest?.('.ch-sq');
    if (sq && e.key.startsWith('Arrow')) { e.preventDefault(); moveFocus(ctx, Number(sq.dataset.sq), e.key); }
  });
}
