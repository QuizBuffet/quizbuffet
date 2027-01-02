// A fresh game for lesson li: the book position, no moves yet, guided step by step or not.
// first: the player moves first; line, miss, tries, hint: "find the moves" lessons (tryMove.js).
import { CHESS } from '../../data/chess.js';
import { parseFen } from './parseFen.js';
import { guideOf } from './guideOf.js';

export function newGame(li, guided = false) {
  const lesson = CHESS.LESSONS[li];
  const pos = parseFen(lesson.fen), player = lesson.kind === 'hold' ? 'b' : 'w';
  return {
    li, lesson, pos, uci: [], last: null, sel: -1, targets: [], promo: null,
    guide: guided ? guideOf(lesson) : null,
    over: null, busy: false, wm: 0, pm: 0, tt: new Map(), focus: -1, said: '',
    player, first: pos.turn === player,
    line: lesson.kind === 'find' ? guideOf(lesson).line : null, miss: 0, tries: 0, hint: -1,
  };
}
