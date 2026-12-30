// The Learn order: letters first, then figures, then punctuation, each sorted shortest to send
// first (sendUnits, ties in alphabet order), cut into groups (MORSE.GROUP; a short last group is
// joined to the one before it). Simplest first, our own order (not the Koch order).
import { MORSE } from '../../data/morse.js';
import { charCode } from './charCode.js';
import { sendUnits } from './sendUnits.js';

function cut(chars, size, kind) {
  const sorted = [...chars].sort((a, b) => sendUnits(charCode(a)) - sendUnits(charCode(b)) || (a < b ? -1 : 1));
  const groups = [];
  for (let i = 0; i < sorted.length; i += size) groups.push(sorted.slice(i, i + size));
  if (groups.length > 1 && groups[groups.length - 1].length < size) groups[groups.length - 2].push(...groups.pop());
  return groups.map(c => ({ kind, chars: c }));
}

let cache = null;

export function learnGroups() {
  if (cache) return cache;
  const letters = Object.keys(MORSE.CODE).filter(k => /[A-Z]/.test(k));
  const figures = Object.keys(MORSE.CODE).filter(k => /[0-9]/.test(k));
  cache = [...cut(letters, MORSE.GROUP.letters, 'letters'), ...cut(figures, MORSE.GROUP.figures, 'figures'), ...cut(MORSE.PUNCT.map(p => p[0]), MORSE.GROUP.punct, 'punct')];
  return cache;
}
