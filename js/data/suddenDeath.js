// Sudden Death rules (js/pages/quiz/sudden). Pure data, no imports.
// TIER_AT: the streak at which questions step up to medium, medium-hard, then hard.
export const SD = {
  HEART_EVERY: 5,     // right answers in a row that earn a heart
  HEART_MAX: 3,       // hearts held at once
  SECONDS: 30,        // per-question timer, when the visitor turns it on
  ADVANCE_MS: 700,    // a right answer shows green this long before the next question
  TIER_AT: [5, 12, 20],
  LIFELINES: ['fifty', 'skip', 'hint'],
};
