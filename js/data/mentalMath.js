// Mental math (/mental-math/, see "Mental math" in CLAUDE.md): rules in one place.
// The problems are Ray's New Intellectual Arithmetic (1877, public domain in the US), in
// data/mental-math/ray.json; every answer is computed from the problem's expression, never typed.
export const MM = {
  // different problems genLevel.js makes on Start: a sampled count on 2026-12-30 found 283,329 distinct ones, by
  // numbers only, by level 110 (a floor, and levels have no top). Shown on the page (mm.count); recount before raising it.
  PROBLEMS: 200000,
  PATH: '/mental-math/',
  SOURCE: 'https://archive.org/details/raysnewintellect00rayjrich',
  SECONDS: 60,          // the challenge clock
  SET: 10,              // problems in a lesson set and in the Daily 10
  RIGHT_MS: 900,       // how long a right answer stays on screen in the challenge (a miss waits for Next)
  SPEED: [[3, 2], [6, 1.5]], // [seconds or less, points multiplier] for a quick challenge answer (owner 2026-12-30), compounded with the combo
  COMBO_AT: 3,          // the 3rd right answer in a row and every one after it pays double
  POINTS: [10, 20, 30, 40, 50, 60], // per right answer, by level; levels past 6 pay 10 x level (levelPoints)
  STEP: 3,              // right answers that raise a level up to 66, then slowly more (stepFor); the levels are in mentalMathLadder.js
  QUICK_LEN: 60,        // longest problem text the challenge and the Daily 10 use
  // Ray's lessons by topic (lesson numbers, inclusive).
  TOPICS: [['add', 1, 4], ['sub', 5, 8], ['mix', 9, 12], ['mul', 13, 15], ['div', 16, 21]],
  // Rank by best challenge score.
  RANKS: [0, 500, 2000, 5000, 12000, 25000], // lifetime points (every right answer of every challenge and Start round, owner 2026-12-30: the rank must move while you play)
  BADGES: ['first', 'perfect', 'topic', 'book', 'daily', 'combo5', 'combo10', 'combo20', 'score250', 'score500', 'score1000', 'plays10', 'plays50', 'streak3', 'streak7', 'streak30'],
};
