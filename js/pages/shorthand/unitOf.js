// The game lesson an item belongs to, and a lesson's place in the book order.
import { SH } from '../../data/shorthand.js';

export function unitOf(item) {
  return SH.UNITS.find(u => u.items.includes(item));
}

export function unitIndex(id) {
  return SH.UNITS.findIndex(u => u.id === id);
}
