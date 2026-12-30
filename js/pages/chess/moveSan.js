// A legal move in standard algebraic notation ('Nf3', 'exd5', 'O-O', 'e8=Q+', 'Rc8#'). The piece
// letters are the English ones (K Q R B N), as in most chess books and apps.
import { legalMoves } from './legalMoves.js';
import { makeMove } from './makeMove.js';
import { inCheck } from './inCheck.js';
import { sqName } from './sqName.js';

export function moveSan(pos, m) {
  const piece = pos.b[m.from].toUpperCase();
  let san;
  if (m.flag === 'castle') san = m.to > m.from ? 'O-O' : 'O-O-O';
  else {
    const capture = pos.b[m.to] !== '' || m.flag === 'ep';
    if (piece === 'P') san = (capture ? `${sqName(m.from)[0]}x` : '') + sqName(m.to) + (m.promo ? `=${m.promo.toUpperCase()}` : '');
    else {
      const rivals = legalMoves(pos).filter(o => o.to === m.to && o.from !== m.from && pos.b[o.from] === pos.b[m.from]);
      let dis = '';
      if (rivals.length) {
        const file = rivals.some(o => (o.from & 7) === (m.from & 7));
        const rank = rivals.some(o => (o.from >> 3) === (m.from >> 3));
        dis = !file ? sqName(m.from)[0] : !rank ? sqName(m.from)[1] : sqName(m.from);
      }
      san = piece + dis + (capture ? 'x' : '') + sqName(m.to);
    }
  }
  const next = makeMove(pos, m);
  if (inCheck(next)) san += legalMoves(next).length ? '+' : '#';
  return san;
}
