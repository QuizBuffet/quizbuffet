// Flashcards rules (js/pages/quiz/flash, see "Flashcards" in CLAUDE.md). Pure data, no imports.
// BOXES: days until a card comes back, by box. "Didn't know" puts a card in box 0 (tomorrow);
// each "Knew it" moves it one box up (3 days, a week, two weeks, a month), staying in the last.
// SESSION: the default cards per round (every due card first, then new ones); the start screen
// lets the player pick 10, 20, 30, 50 or all (qb_flash_size, getFlashSize.js).
// SWIPE_PX: how far a touch drag must travel sideways to count as a swipe.
// POINTS: the game layer's base points for a Knew it, by difficulty (unknown difficulty: easy).
// COMBO_MAX: a Knew it scores base x min(COMBO_MAX, 1 + Knew it in a row before it).
export const FLASH = {
  BOXES: [1, 3, 7, 14, 30], SESSION: 20, SWIPE_PX: 80,
  POINTS: { easy: 10, medium: 20, 'medium-hard': 30, hard: 40 }, COMBO_MAX: 5,
};
