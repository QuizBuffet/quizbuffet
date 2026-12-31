// The highest level a challenge round can reach: none on an endless Start round (owner 2026-12-30:
// no cap, players brag about the level they reached; past 72 the numbers keep growing,
// genLevel), 4 in the 1-minute challenge. answerChallenge and the level bar use it.
export function topLevel(run) {
  return run.endless ? Infinity : 4;
}
