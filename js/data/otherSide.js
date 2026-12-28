// The Other Side: the learn-and-play half of QuizBuffet (see "The Other Side" in CLAUDE.md).
// Pure data, read by scripts/build-other-side.mjs (hub page) and the nav switch.
// A game with href is live and linked; without href it is shown as coming soon, unlinked.
// added is the day a live game launched (the hub's "Newest" row).
export const OTHER_SIDE = {
  HUB: '/other-side/',
  // Pages that belong to the Other Side (the nav switch reads "Back to tests" there).
  PATHS: ['/other-side/', '/typing/'],
  NEWEST: 3,
  GROUPS: ['numbers', 'music', 'words', 'world', 'science', 'hands'],
  GAMES: [
    { id: 'mental-math', group: 'numbers' },
    { id: 'subnetting', group: 'numbers', href: '/subnetting/', added: '2026-12-22' },
    { id: 'piano', group: 'music' },
    { id: 'typing', group: 'words', href: '/typing/', added: '2026-12-27' },
    { id: 'shorthand', group: 'words' },
    { id: 'sign-language', group: 'words' },
    { id: 'morse', group: 'words' },
    { id: 'famous-words', group: 'words' },
    { id: 'languages', group: 'words' },
    { id: 'maps', group: 'world' },
    { id: 'flags', group: 'world' },
    { id: 'constellations', group: 'world' },
    { id: 'anatomy', group: 'science' },
    { id: 'periodic-table', group: 'science' },
    { id: 'clouds', group: 'science' },
    { id: 'drawing', group: 'hands' },
    { id: 'knots', group: 'hands' },
    { id: 'chess', group: 'hands' },
    { id: 'manners', group: 'hands' },
    { id: 'detective', group: 'hands' },
  ],
};
