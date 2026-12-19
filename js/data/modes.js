// Mode registry: every way to play a test, available or planned. Pure data, no imports.
// id: the ?mode=<id> value. label: i18n key. level: 0 always open, 1 after
// SUPERCHARGE_LEVELS.answered answered questions, 2 after any domain is completed (or "Unlock all").
// place: 'start' (the big Start button), 'entry' (small button under Start) or 'panel'
// (inside Supercharge). scopes: where it can launch from ('cert' page, 'domain' page).
// available: false keeps a planned mode invisible everywhere; flip it to true once its
// engine exists (see "Supercharge and the mode registry" in CLAUDE.md). ownSession: the mode keeps
// its own state (not the practice session), so choosing it leaves the mixed practice shuffle alone.
// social ("Make it social", under Start for everyone) is the live-play engine (js/pages/party).
// The old ?mode=quiz-party links are an alias for social (MODE_ALIAS in router/takeModeParam.js).
// It opens the lobby in rounds format; Rounds or Board and every other setting are chosen there.
export const MODES = [
  { id: 'practice',      label: 'mode.practice',     level: 0, place: 'start', scopes: ['cert', 'domain'], available: true },
  { id: 'flashcards',    label: 'mode.flashcards',   level: 0, place: 'entry', scopes: ['cert', 'domain'], available: true, ownSession: true },
  { id: 'social',        label: 'mode.social',       level: 0, place: 'entry', scopes: ['cert', 'domain'], available: true, ownSession: true },
  { id: 'word-scramble', label: 'mode.wordScramble', level: 0, place: 'panel', scopes: ['cert', 'domain'], available: true, ownSession: true },
  { id: 'daily',         label: 'mode.daily',        level: 0, place: 'panel', scopes: ['cert'],           available: true, ownSession: true },
  { id: 'progress-map',  label: 'mode.progressMap',  level: 0, place: 'panel', scopes: ['cert'],           available: false },
  { id: 'teacher',       label: 'mode.teacher',      level: 0, place: 'panel', scopes: ['cert', 'domain'], available: false },
  { id: 'sudden-death',  label: 'mode.suddenDeath',  level: 1, place: 'panel', scopes: ['cert', 'domain'], available: true, ownSession: true },
  { id: 'listen',        label: 'mode.listen',       level: 1, place: 'panel', scopes: ['cert', 'domain'], available: true, ownSession: true },
  { id: 'challenge',     label: 'mode.challenge',    level: 2, place: 'panel', scopes: ['cert', 'domain'], available: false },
];

// Level 1 unlocks after this many answered questions across every test.
export const SUPERCHARGE_LEVEL1_ANSWERS = 20;
