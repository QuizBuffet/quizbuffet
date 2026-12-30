// A line of moves in coordinates ('a1a7 h8g8 ...') from a position, written as numbered algebraic
// notation ('1. Ra7 Kg8 2. Kg2 ...'). Throws on a move that is not legal, so a typo cannot pass.
import { parseFen } from './parseFen.js';
import { findMove } from './findMove.js';
import { moveSan } from './moveSan.js';
import { makeMove } from './makeMove.js';

export function lineSan(fen, line) {
  let pos = parseFen(fen);
  const out = [];
  for (const u of line.split(' ')) {
    const m = findMove(pos, u);
    if (!m) throw new Error(`${fen}: ${u} is not legal after ${out.join(' ')}`);
    const san = moveSan(pos, m);
    out.push(pos.turn === 'w' ? `${pos.full}. ${san}` : (out.length ? san : `${pos.full}... ${san}`));
    pos = makeMove(pos, m);
  }
  return { text: out.join(' '), end: pos };
}
