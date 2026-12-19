// A fresh Word Scramble round state on the intro screen. status: 'intro' | 'play' | 'done'.
// Per term (cur): order (tile order), slots (tile index per letter slot, or null), hints (letters
// revealed from the start, locked), t0 (when it was shown), state 'play' | 'solved' | 'skipped'.
export function newScrRun(scope) {
  return { scope, status: 'intro', keys: [], i: 0, cur: null, score: 0, streak: 0, bestStreak: 0, res: [], sent: false };
}
