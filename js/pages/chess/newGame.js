// A fresh game for lesson li: the book position, no moves yet.
import { CHESS } from '../../data/chess.js';
import { parseFen } from './parseFen.js';

export function newGame(li) {
  const lesson = CHESS.LESSONS[li];
  return {
    li, lesson, pos: parseFen(lesson.fen), uci: [], last: null, sel: -1, targets: [], promo: null,
    over: null, busy: false, wm: 0, pm: 0, tt: new Map(), focus: -1, said: '',
    player: lesson.kind === 'hold' ? 'b' : 'w',
  };
}
