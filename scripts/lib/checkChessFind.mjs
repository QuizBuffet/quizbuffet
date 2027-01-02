// Proves what the words of chess lessons 9 to 16 and 20 say about Black's choices (run by
// scripts/check-chess.mjs). mateIn(pos, n): White to move mates in at most n moves.
import { parseFen } from '../../js/pages/chess/parseFen.js';
import { findMove } from '../../js/pages/chess/findMove.js';
import { makeMove } from '../../js/pages/chess/makeMove.js';
import { legalMoves } from '../../js/pages/chess/legalMoves.js';
import { moveSan } from '../../js/pages/chess/moveSan.js';
import { inCheck } from '../../js/pages/chess/inCheck.js';
import { forceQueen } from '../../js/pages/chess/forceQueen.js';

// White mates in at most n moves giving check every time
function checkMate(pos, n) {
  return legalMoves(pos).some(m => {
    const next = makeMove(pos, m);
    if (!inCheck(next)) return false;
    const r = legalMoves(next);
    return !r.length || (n > 1 && r.every(x => checkMate(makeMove(next, x), n - 1)));
  });
}

export function checkFind(l, mateIn) {
  const at = k => `${l.line}${l.more ? ` ${l.more}` : ''}`.split(' ').slice(0, k).reduce((p, u) => makeMove(p, findMove(p, u)), parseFen(l.fen));
  const replies = k => legalMoves(at(k)).map(m => moveSan(at(k), m)).sort().join(' ');
  const play = (k, san) => { const p = at(k); return makeMove(p, legalMoves(p).find(m => moveSan(p, m) === san)); };
  const must = (ok, what) => { if (!ok) throw new Error(`lesson ${l.id}: ${what}`); };
  if (l.id === 9) {
    // Black to move at the end: every answer still loses to a queen
    for (const m of legalMoves(at(13))) must(forceQueen(makeMove(at(13), m), 13), `no forced queen after ${moveSan(at(13), m)}`);
  } else if (l.id === 11) must(mateIn(play(2, 'Kf8'), 1), 'mate after Kf8');
  else if (l.id === 12) {
    must(checkMate(play(1, 'Bxc6'), 4) && checkMate(play(1, 'Qxc6'), 4), 'mate after Black takes back');
    must(replies(3) === 'Bxe7 Qxe7', 'Black has to take the knight');
  } else if (l.id === 13) must(mateIn(play(1, 'Kh8'), 1), 'mate on h7');
  else if (l.id === 14) must(mateIn(play(3, 'Kh8'), 1), 'mate on h7');
  else if (l.id === 15) {
    const ok = legalMoves(at(5)).filter(m => !mateIn(makeMove(at(5), m), 1)).map(m => moveSan(at(5), m)).sort().join(' ');
    must(ok === 'Qe1+ Qe4', `only the queen stops mate, got ${ok}`);
  } else if (l.id === 20) must(replies(5) === 'Ke7', 'one square for the king');
}
