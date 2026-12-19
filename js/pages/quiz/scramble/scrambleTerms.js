// The playable terms of a test from its concepts (js/data/services/<slug>.js) and acronyms
// (js/data/acronyms/<slug>.js), both [{ a: term, d: definition }]. Runs in the browser and in
// scripts/build-scramble.mjs (the build's quality check and the per-test count). Skipped: terms
// with fewer or more letters than SCRAMBLE allows, a word too long for a phone row, too many
// words, a single repeated letter (no scramble can differ from it), a clue that is too short
// once the term is blanked out of it, and duplicates (same letters as an earlier term).
// kind: 'c' concept, 'a' acronym (a round takes concepts first, see startScrRound.js).
import { SCRAMBLE } from '../../../data/scramble.js';
import { termLetters } from './termLetters.js';
import { foldLetter } from './foldLetter.js';
import { maskClue } from './maskClue.js';

export function scrambleTerms(services = [], acronyms = []) {
  const seen = new Set();
  const out = [];
  const list = [...services.map(x => ({ ...x, kind: 'c' })), ...acronyms.map(x => ({ ...x, kind: 'a' }))];
  for (const { a, d, kind } of list) {
    if (!a || !d) continue;
    const term = String(a).trim();
    const letters = termLetters(term);
    const words = term.split(/\s+/);
    const key = foldLetter(letters.join(''));
    if (letters.length < SCRAMBLE.MIN_LETTERS || letters.length > SCRAMBLE.MAX_LETTERS) continue;
    if (words.length > SCRAMBLE.MAX_WORDS || words.some(w => termLetters(w).length > SCRAMBLE.MAX_WORD)) continue;
    if (new Set(key).size < 2 || seen.has(key)) continue;
    const clue = maskClue(d, term).trim();
    if (clue.replace(/_/g, '').trim().length < SCRAMBLE.MIN_CLUE) continue;
    seen.add(key);
    out.push({ a: term, d: clue, def: String(d).trim(), key, kind });
  }
  return out;
}
