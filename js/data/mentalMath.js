// Mental math (/mental-math/, see "Mental math" in CLAUDE.md): rules in one place.
// The problems are Ray's New Intellectual Arithmetic (1877, public domain in the US), in
// data/mental-math/ray.json; every answer is computed from the problem's expression, never typed.
export const MM = {
  // different problems genLevel.js makes on Start: a sampled count on 2026-12-30 found 203,983 distinct ones
  // by level 25 (a floor, and levels have no top). Shown on the page (mm.count); recount before raising it.
  PROBLEMS: 200000,
  PATH: '/mental-math/',
  SOURCE: 'https://archive.org/details/raysnewintellect00rayjrich',
  SECONDS: 60,          // the challenge clock
  SET: 10,              // problems in a lesson set and in the Daily 10
  RIGHT_MS: 900,       // how long a right answer stays on screen in the challenge (a miss waits for Next)
  SPEED: [[3, 2], [6, 1.5]], // [seconds or less, points multiplier] for a quick challenge answer (owner 2026-12-30), compounded with the combo
  COMBO_AT: 3,          // the 3rd right answer in a row and every one after it pays double
  POINTS: [10, 20, 30, 40, 50, 60], // per right answer, by level; levels past 6 pay 10 x level (levelPoints)
  // the 13 teaching levels of an endless Start round, one sample each for the page (genLevel.js makes the
  // problems; names are mm.lvn.<n>); 14 and up mix them all, with no last level (owner 2026-12-30)
  LADDER: [['8 + 5', '8+5'], ['17 \u2212 9', '17-9'], ['58 + 27', '58+27'], ['35 + 7 \u2212 6', '35+7-6'], ['7 \u00d7 8', '7*8'], ['91 \u00f7 7', '91/7'], ['6 \u00d7 9 + 15', '6*9+15'],
    ['3/4 \u00d7 20', '20/4*3'], ['3 \u00d7 25 + 5 \u00d7 10', '3*25+5*10'], ['15% \u00d7 80', '80/10+80/20'], ['88 \u2212 116', '88-116'], ['\u221a196', '\u221a196'], ['22/7 \u00d7 14', '14/7*22']],
  STEP: 3,              // right answers that raise level 1 or 2; one more every 2 levels after (stepFor, owner 2026-12-30)
  QUICK_LEN: 60,        // longest problem text the challenge and the Daily 10 use
  // Ray's lessons by topic (lesson numbers, inclusive).
  TOPICS: [['add', 1, 4], ['sub', 5, 8], ['mix', 9, 12], ['mul', 13, 15], ['div', 16, 21]],
  // Rank by best challenge score.
  RANKS: [0, 500, 2000, 5000, 12000, 25000], // lifetime points (every right answer of every challenge and Start round, owner 2026-12-30: the rank must move while you play)
  BADGES: ['first', 'perfect', 'topic', 'book', 'daily', 'combo5', 'combo10', 'combo20', 'score250', 'score500', 'score1000', 'plays10', 'plays50', 'streak3', 'streak7', 'streak30'],
};
