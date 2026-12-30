// Whether the lesson is over after move m (made by either side) led to next: null while play goes
// on, else { solved, why } with why naming the reason (an i18n key part). whiteMoves counts the
// White moves made so far, m included.
import { gameState } from './gameState.js';
import { hasMatingForce } from './hasMatingForce.js';
import { queenSafe } from './queenSafe.js';
import { CHESS } from '../../data/chess.js';

export function lessonVerdict(lesson, m, next, whiteMoves) {
  const byWhite = next.turn === 'b';
  const state = gameState(next);
  if (lesson.kind === 'mate') {
    if (state === 'mate') return { solved: true, why: 'mate' };
    if (state === 'stalemate') return { solved: false, why: 'stalemate' };
    if (!hasMatingForce(next.b, true)) return { solved: false, why: 'lost' };
    if (state === 'fifty') return { solved: false, why: 'fifty' };
    return null;
  }
  if (lesson.kind === 'queen') {
    if (byWhite && queenSafe(m, next)) return { solved: true, why: state === 'mate' ? 'mate' : 'queen' };
    if (state === 'stalemate') return { solved: false, why: 'stalemate' };
    if (!byWhite && m.promo) return { solved: false, why: 'blackQueen' };
    if (!next.b.includes('P') && !next.b.includes('Q')) return { solved: false, why: 'pawnLost' };
    if (state === 'fifty') return { solved: false, why: 'fifty' };
    return null;
  }
  // hold: the player is Black
  if (byWhite && queenSafe(m, next)) return { solved: false, why: 'queened' };
  if (state === 'stalemate') return { solved: true, why: 'stalemate' };
  if (!next.b.includes('P') && !next.b.includes('Q')) return { solved: true, why: 'pawnWon' };
  if (!byWhite && whiteMoves >= CHESS.HOLD) return { solved: true, why: 'held' };
  if (state === 'fifty') return { solved: true, why: 'held' };
  return null;
}
