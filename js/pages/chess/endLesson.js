// A lesson is over: keeps the fewest moves it was solved in, counts the play, notes whether every
// lesson is now solved, sends chess_end.
import { trackEvent } from '../../analytics/trackEvent.js';
import { CHESS } from '../../data/chess.js';
import { saveChess } from './saveChess.js';

export function endLesson(ctx) {
  const g = ctx.g, store = ctx.store, id = g.lesson.id;
  if (g.over.solved) store.solved[id] = Math.min(store.solved[id] || Infinity, g.pm);
  store.plays = (store.plays || 0) + 1;
  saveChess(store);
  g.allDone = CHESS.LESSONS.every(l => store.solved[l.id]);
  trackEvent('chess_end', { lesson: id, solved: g.over.solved, moves: g.pm });
}
