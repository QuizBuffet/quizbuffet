// The computer side's move for a lesson: the lone king's defence, the pawn defence, or (in the
// hold lesson) White's attack. tt is the game's search table, kept between moves.
import { defendMate } from './defendMate.js';
import { defendPawns } from './defendPawns.js';
import { attackPawn } from './attackPawn.js';

export function computerMove(lesson, pos, tt) {
  if (tt.size > 400000) tt.clear();
  if (lesson.kind === 'hold') return attackPawn(pos, tt);
  return lesson.kind === 'mate' ? defendMate(pos) : defendPawns(pos, tt);
}
