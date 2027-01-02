// A reload in the middle of a lesson: replays the kept moves on the book position (stopping at
// the first one that is not legal) and goes on from there, full screen.
import { t } from '../../i18n/t.js';
import { CHESS } from '../../data/chess.js';
import { newGame } from './newGame.js';
import { findMove } from './findMove.js';
import { applyMove } from './applyMove.js';
import { computerReply } from './computerReply.js';
import { renderChess } from './renderChess.js';

export function resumeGame(ctx, kept) {
  if (!CHESS.LESSONS[kept.li]) return false;
  const g = newGame(kept.li, !!kept.guide);
  g.miss = kept.miss || 0;
  for (const u of kept.uci || []) {
    const m = !g.over && findMove(g.pos, u);
    if (!m) break;
    applyMove(g, m);
  }
  if (g.guide) g.guide.at = kept.guide;
  g.slide = false;
  ctx.g = g; ctx.view = 'play';
  g.said = g.over ? '' : g.pos.turn === g.player ? t('ch.yourMove') : t('ch.thinking');
  renderChess(ctx, 'top');
  if (!g.over && (!g.guide || g.guide.at === 'go') && g.pos.turn !== g.player) computerReply(ctx);
  return true;
}
