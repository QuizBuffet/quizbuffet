// Plays move m in game g (either side): the new position, the move list, the counters, and the
// lesson verdict when this move ended it. Returns the move in algebraic notation.
import { makeMove } from './makeMove.js';
import { moveSan } from './moveSan.js';
import { moveUci } from './moveUci.js';
import { lessonVerdict } from './lessonVerdict.js';
import { findVerdict } from './findVerdict.js';

export function applyMove(g, m) {
  const san = moveSan(g.pos, m);
  const mover = g.pos.turn;
  const next = makeMove(g.pos, m);
  if (mover === 'w') g.wm += 1;
  if (mover === g.player) g.pm += 1;
  g.uci.push(moveUci(m));
  g.pos = next;
  g.last = { from: m.from, to: m.to };
  g.slide = true;
  g.sel = -1; g.targets = []; g.promo = null;
  g.over = g.guide ? null : g.line ? findVerdict(g) : lessonVerdict(g.lesson, m, next, g.wm);
  return san;
}
