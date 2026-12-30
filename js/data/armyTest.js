// The 1917 Army test challenge (/iq-test/, see "1917 Army test" in CLAUDE.md): a history game
// modeled on the Army Alpha test in Army Mental Tests (Yoakum and Yerkes, 1920). For fun, never an
// IQ score. Five parts in the Army's order, each with its own clock; the item counts are half the
// Army's and the clocks keep its pace (seconds per item).
export const AT = {
  PATH: '/iq-test/',
  SOURCE: 'https://archive.org/details/armymentaltests00yoak',
  MEN: 1726966,
  PARTS: [
    { id: 'arith', n: 10, sec: 150, kind: 'type' },
    { id: 'opp', n: 20, sec: 45, kind: 'two' },
    { id: 'sent', n: 12, sec: 60, kind: 'two' },
    { id: 'series', n: 10, sec: 90, kind: 'type' },
    { id: 'anal', n: 20, sec: 90, kind: 'four' },
  ],
};
