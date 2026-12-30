// How the game stands for the side to move: 'mate' (checkmated), 'stalemate', 'fifty' (50 moves
// by each side with no capture or pawn move), 'material' (neither side can ever mate), or ''
// when play goes on.
import { legalMoves } from './legalMoves.js';
import { inCheck } from './inCheck.js';
import { hasMatingForce } from './hasMatingForce.js';

export function gameState(pos) {
  if (!legalMoves(pos).length) return inCheck(pos) ? 'mate' : 'stalemate';
  if (pos.half >= 100) return 'fifty';
  if (!hasMatingForce(pos.b, true) && !hasMatingForce(pos.b, false)) return 'material';
  return '';
}
