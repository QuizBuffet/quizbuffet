// Word Scramble rules (js/pages/quiz/scramble, see "Word Scramble" in CLAUDE.md). Pure data, no imports.
// ROUND: terms per round. MIN_TERMS: a test needs this many playable terms to show the mode.
// MIN_LETTERS/MAX_LETTERS: letters and digits a term may have (spaces and symbols stay fixed and
// do not count); MAX_WORD: longest single word, so its slots fit a phone row; MAX_WORDS: words per term.
// Points: BASE per solved term, plus up to SPEED_MAX when solved within FULL_S + PER_LETTER_S
// seconds per letter, falling to none ZERO_S seconds later; each hint costs HINT_COST; a solved
// term never scores under FLOOR.
export const SCRAMBLE = {
  ROUND: 10, MIN_TERMS: 10, MIN_LETTERS: 4, MAX_LETTERS: 18, MAX_WORD: 12, MAX_WORDS: 3, MIN_CLUE: 15,
  BASE: 100, SPEED_MAX: 50, FULL_S: 3, PER_LETTER_S: 0.5, ZERO_S: 20, HINT_COST: 25, FLOOR: 10,
};
