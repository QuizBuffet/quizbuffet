// The Other Side: the learn-and-play half of QuizBuffet (see "The Other Side" in CLAUDE.md).
// Pure data, read by scripts/build-other-side.mjs (hub page) and the nav switch.
// A game with href is live and linked; without href it is shown as coming soon, unlinked.
// checked: the owner had its Beta label removed (every other live game shows Beta).
// added is the day a live game launched (the hub's "Newest" row).
export const OTHER_SIDE = {
  HUB: '/skills/',
  // Pages that belong to the Other Side (the nav switch reads "Back to tests" there).
  PATHS: ['/skills/', '/mental-math/'],
  NEWEST: 3,
  GROUPS: ['numbers', 'music', 'words', 'world', 'science', 'hands'],
  GAMES: [
    { id: 'mental-math', group: 'numbers', href: '/mental-math/', added: '2026-12-30', checked: true },
    { id: 'subnetting', group: 'numbers', href: '/subnetting/', added: '2026-12-22' },
    { id: 'piano', group: 'music', href: '/skills/piano/', added: '2026-12-30' },
    { id: 'typing', group: 'words', href: '/skills/typing/', added: '2026-12-27' },
    { id: 'shorthand', group: 'words', href: '/skills/shorthand/', added: '2026-12-30' },
    { id: 'sign-language', group: 'words' },
    { id: 'morse', group: 'words', href: '/skills/morse/', added: '2026-12-30' },
    { id: 'famous-words', group: 'words', href: '/skills/famous-words/', added: '2026-12-30' },
    { id: 'languages', group: 'words' },
    { id: 'maps', group: 'world', href: '/skills/maps/', added: '2026-12-30' },
    { id: 'constellations', group: 'world', href: '/skills/constellations/', added: '2026-12-30' },
    { id: 'flags', group: 'world', href: '/skills/flags/', added: '2026-12-30' },
    { id: 'periodic-table', group: 'science', href: '/skills/periodic-table/', added: '2026-12-30' },
    { id: 'anatomy', group: 'science', href: '/skills/anatomy/', added: '2026-12-30' },
    { id: 'clouds', group: 'science' },
    { id: 'drawing', group: 'hands', href: '/skills/drawing/', added: '2026-12-30' },
    { id: 'knots', group: 'hands' },
    { id: 'detective', group: 'hands', href: '/skills/detective/', added: '2026-12-30' },
    { id: 'manners', group: 'hands', href: '/skills/manners/', added: '2026-12-30', checked: true },
    { id: 'chess', group: 'hands', href: '/skills/chess/', added: '2026-12-30' },
  ],
};
