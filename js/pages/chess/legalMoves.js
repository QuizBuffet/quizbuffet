// Every legal move of the side to move: pseudoMoves that do not leave its own king attacked.
import { pseudoMoves } from './pseudoMoves.js';
import { makeMove } from './makeMove.js';
import { inCheck } from './inCheck.js';

export function legalMoves(pos) {
  const white = pos.turn === 'w';
  return pseudoMoves(pos).filter(m => !inCheck(makeMove(pos, m), white));
}
