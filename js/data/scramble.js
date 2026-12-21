// Word Scramble rules (js/pages/quiz/scramble, see "Word Scramble" in CLAUDE.md). Pure data, no imports.
// ROUND: terms per round. MIN_TERMS: a test needs this many playable terms to show the mode.
// MIN_LETTERS/MAX_LETTERS: letters and digits a term may have (spaces and symbols stay fixed and
// do not count); MAX_WORD: longest single word, so its slots fit a phone row; MAX_WORDS: words per term.
// Points (scrPoints.js): a term is worth START and loses DROP every STEP_S seconds on its clock,
// never under FLOOR; each hint (at most HINT_MAX per term) takes HINT_COST off that, never under 0.
// After ROW_AT solves in a row, every solved term pays ROW_X times until a skip resets the streak.
export const SCRAMBLE = {
  ROUND: 10, MIN_TERMS: 10, MIN_LETTERS: 4, MAX_LETTERS: 18, MAX_WORD: 12, MAX_WORDS: 3, MIN_CLUE: 15,
  START: 120, DROP: 5, STEP_S: 3, FLOOR: 40, HINT_COST: 25, HINT_MAX: 2, ROW_AT: 3, ROW_X: 2,
};
