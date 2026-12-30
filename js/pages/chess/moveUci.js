// A move in coordinates ('e2e4', 'g7g8q'), the form findMove reads back.
import { sqName } from './sqName.js';

export function moveUci(m) {
  return sqName(m.from) + sqName(m.to) + m.promo;
}
