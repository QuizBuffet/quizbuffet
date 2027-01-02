// A fresh game for lesson li: the book position, no moves yet, guided step by step or not.
import { CHESS } from '../../data/chess.js';
import { parseFen } from './parseFen.js';
import { guideOf } from './guideOf.js';

export function newGame(li, guided = false) {
  const lesson = CHESS.LESSONS[li];
  return {
    li, lesson, pos: parseFen(lesson.fen), uci: [], last: null, sel: -1, targets: [], promo: null,
    guide: guided ? guideOf(lesson) : null,
    over: null, busy: false, wm: 0, pm: 0, tt: new Map(), focus: -1, said: '',
    player: lesson.kind === 'hold' ? 'b' : 'w',
  };
}
