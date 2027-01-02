// Proves the chess lessons (see "Chess lessons" in CLAUDE.md). Run by hand after any change to
// js/data/chess.js or the engine (npm run check:chess, about 2 minutes: the two bishops table is
// the slow part). Fails (exit 1) on the first fact that does not hold:
// - the move generator's perft counts (start position depth 1 to 4, Kiwipete 1 to 3, position 3
//   1 to 4) and every lesson position and book line (scripts/lib/checkChessLessons.mjs);
// - mate lessons: an endgame table (scripts/lib/chessMateTable.mjs, built without the browser
//   engine) gives mate in exactly `best` moves, and on the book line every position the table
//   calls mate in 3 or less is mate in exactly that many by a search with the browser engine;
// - queen lessons: White forces a safe queen in exactly `best` moves (forceQueen finds it in
//   2 * best - 1 plies and not in 2 * best - 3);
// - lessons 8 to 21: what their words say about Black's choices (scripts/lib/checkChessFind.mjs);
// - the hold lesson: White cannot force a queen within CHESS.HOLD moves (so Black can hold).
import { CHESS } from '../js/data/chess.js';
import { parseFen } from '../js/pages/chess/parseFen.js';
import { toFen } from '../js/pages/chess/toFen.js';
import { findMove } from '../js/pages/chess/findMove.js';
import { makeMove } from '../js/pages/chess/makeMove.js';
import { legalMoves } from '../js/pages/chess/legalMoves.js';
import { inCheck } from '../js/pages/chess/inCheck.js';
import { forceQueen } from '../js/pages/chess/forceQueen.js';
import { checkPerft, checkLessons } from './lib/checkChessLessons.mjs';
import { mateDepth } from './lib/chessMateTable.mjs';
import { checkFind } from './lib/checkChessFind.mjs';

const fail = msg => { console.error(`check-chess: ${msg}`); process.exit(1); };

// White to move mates in at most n moves against any defence (browser engine, plain search)
function mateIn(pos, n) {
  for (const m of legalMoves(pos)) {
    const next = makeMove(pos, m);
    const replies = legalMoves(next);
    if (!replies.length) { if (inCheck(next)) return true; continue; }
    if (n > 1 && replies.every(r => mateIn(makeMove(next, r), n - 1))) return true;
  }
  return false;
}

try { checkPerft(); checkLessons(); } catch (e) { fail(e.message); }
console.log('  perft, positions and book lines: OK');

for (const l of CHESS.LESSONS) {
  const start = parseFen(l.fen);
  const t0 = Date.now();
  if (l.kind === 'find') {
    try { checkFind(l, mateIn); } catch (e) { fail(e.message); }
  } else if (l.kind === 'mate') {
    let pos = start;
    const onLine = [];
    for (const u of l.line.split(' ')) {
      if (pos.turn === 'w') onLine.push(toFen(pos));
      pos = makeMove(pos, findMove(pos, u));
    }
    const [dtm, ...line] = mateDepth(l.fen, onLine);
    if (dtm !== l.best) fail(`lesson ${l.id}: the table says mate in ${dtm}, the data says ${l.best}`);
    let checked = 0;
    onLine.forEach((f, i) => {
      const d = line[i];
      if (d && d <= 3) checked += 1;
      if (d && d <= 3 && (!mateIn(parseFen(f), d) || (d > 1 && mateIn(parseFen(f), d - 1)))) fail(`lesson ${l.id}: table and engine disagree at ${f} (table: mate in ${d})`);
    });
    if (!checked) fail(`lesson ${l.id}: no book position near the mate to compare table and engine`);
  } else if (l.kind === 'queen') {
    if (!forceQueen(start, 2 * l.best - 1)) fail(`lesson ${l.id}: no forced queen in ${l.best} moves`);
    if (l.best > 1 && forceQueen(start, 2 * l.best - 3)) fail(`lesson ${l.id}: a forced queen comes sooner than ${l.best} moves`);
  } else if (forceQueen(start, 2 * CHESS.HOLD - 1)) fail(`lesson ${l.id}: White can force a queen within ${CHESS.HOLD} moves`);
  console.log(`  lesson ${l.id} (${l.kind}${l.best ? `, ${l.best} moves` : ''}): OK (${Date.now() - t0} ms)`);
}
console.log('check-chess: OK');
