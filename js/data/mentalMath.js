// Mental math (/mental-math/, see "Mental math" in CLAUDE.md): rules in one place.
// The problems are Ray's New Intellectual Arithmetic (1877, public domain in the US), in
// data/mental-math/ray.json; every answer is computed from the problem's expression, never typed.
export const MM = {
  PATH: '/mental-math/',
  SOURCE: 'https://archive.org/details/raysnewintellect00rayjrich',
  SECONDS: 60,          // the challenge clock
  SET: 10,              // problems in a lesson set and in the Daily 10
  RIGHT_MS: 900,       // how long a right answer stays on screen in the challenge (a miss waits for Next)
  COMBO_AT: 3,          // the 3rd right answer in a row and every one after it pays double
  COMBO_X: 2,
  POINTS: [10, 20, 30, 40, 50, 60], // per right answer, by level; 5 and 6 (negatives) only on an endless Start round
  STEP: 3,              // right answers that raise the challenge one level (a miss lowers it)
  QUICK_LEN: 60,        // longest problem text the challenge and the Daily 10 use
  // Ray's lessons by topic (lesson numbers, inclusive).
  TOPICS: [['add', 1, 4], ['sub', 5, 8], ['mix', 9, 12], ['mul', 13, 15], ['div', 16, 21]],
  // Rank by best challenge score.
  RANKS: [0, 150, 350, 600, 900, 1300],
  BADGES: ['first', 'perfect', 'topic', 'book', 'daily', 'combo5', 'combo10', 'combo20', 'score250', 'score500', 'score1000', 'plays10', 'plays50', 'streak3', 'streak7', 'streak30'],
};
