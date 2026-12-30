// One of Ruskin's exercises by id, and the variant in play (the outline or letter to copy).
import { DR } from '../../data/drawing.js';

export function exInfo(cur) {
  const ex = DR.EXERCISES.find(e => e.id === cur.ex);
  const list = ex.shapes || ex.letters || [];
  return { ex, list, variant: list[cur.v % (list.length || 1)] };
}
