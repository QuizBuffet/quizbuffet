// Daily Challenge settings (see "Daily Challenge" in CLAUDE.md). Pure data, no imports.
// SIZE: questions in every daily. The site-wide Daily Mix takes MIX_PER questions from each of
// MIX_TESTS different tests a day. POOL_MAX_KB: scripts/build-daily.mjs leaves bigger domain
// files out of the mix pool (js/data/dailyPool.js), so a phone downloads only a few small files.
export const DAILY = { SIZE: 10, MIX_TESTS: 5, MIX_PER: 2, POOL_MAX_KB: 200 };
