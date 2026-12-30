// Detective puzzles (/skills/detective/, see "Detective puzzles" in CLAUDE.md): ten original logic
// cases in data/detective/cases.json, each checked by scripts/lib/checkDetective.mjs to have
// exactly one answer. A case solved without its hint is worth 1 point; the hint costs that point.
export const DT = {
  PATH: '/skills/detective/',
  DATA: '/data/detective/cases.json',
  KEY: 'qb_detective',
  // the difficulty word shown on a case: cases 1 to 3, 4 to 7, 8 to 10
  LEVELS: [[1, 3], [4, 7], [8, 10]],
  // score card ranks, the lowest score for each
  RANKS: [0, 4, 7, 10],
};
