// Flashcards rules (js/pages/quiz/flash, see "Flashcards" in CLAUDE.md). Pure data, no imports.
// BOXES: days until a card comes back, by box. "Didn't know" puts a card in box 0 (tomorrow);
// each "Knew it" moves it one box up (3 days, a week, two weeks, a month), staying in the last.
// SESSION: cards per deck session (every due card first, then new ones).
// SWIPE_PX: how far a touch drag must travel sideways to count as a swipe.
export const FLASH = { BOXES: [1, 3, 7, 14, 30], SESSION: 20, SWIPE_PX: 80 };
