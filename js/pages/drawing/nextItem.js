// Where Start goes: the first cursive item not yet passed, in lesson order; once every item is
// passed, the first lesson again (all: true).
import { DR } from '../../data/drawing.js';

export function nextItem(store) {
  for (let li = 0; li < DR.LESSONS.length; li++) {
    const ii = DR.LESSONS[li].items.findIndex(id => !((store.c[id] || 0) >= DR.PASS));
    if (ii >= 0) return { li, ii, all: false };
  }
  return { li: 0, ii: 0, all: true };
}
