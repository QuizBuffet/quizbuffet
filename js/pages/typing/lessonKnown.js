// Every key taught up to and including lesson number `i` (0-based) of a layout, as one string.
import { lessonsFor } from './lessonsFor.js';

export function lessonKnown(i, kb = 'qwerty') {
  return lessonsFor(kb).slice(0, i + 1).map(l => l.keys || '').join('');
}
