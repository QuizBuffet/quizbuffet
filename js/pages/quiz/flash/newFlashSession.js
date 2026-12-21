// A fresh deck session for a scope, on the intro screen (see getFlashSession.js). round counts
// the rounds played since the intro; score and combo are the game layer (gradeCard.js).
export function newFlashSession(scope, keys = [], status = 'intro', round = 1) {
  return { scope, status, keys, i: 0, flipped: false, reviewed: 0, knew: 0, sent: false, round, score: 0, combo: 0, best: 0, newBest: false };
}
