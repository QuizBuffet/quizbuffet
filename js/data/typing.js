// Settings of the typing section (/typing/, js/pages/typing/*, scripts/import-books.mjs).
// See "Typing practice" in CLAUDE.md.
export const TYPING = {
  PAGE: 560,          // a book page is about this many characters (cut on a sentence end)
  PAGE_MAX: 700,      // and never more than this
  CHUNK: 25,          // pages per data/books/<slug>/<n>.json file
  WPM_DEFAULT: 30,    // speed used for time estimates until this device has its own
  WORD: 5,            // characters per "word" in words a minute
  WPM_MAX: 300,       // a run never reports more than this (pasted text, a script)
  PASS_ACC: 90,       // a lesson counts as done from this accuracy (percent)
  LESSON_CHARS: 120,  // length of a lesson drill
  LOG_DAYS: 60,       // days of pages-per-day history kept per book
  HEAT: [30, 50, 75], // live speed (words a minute over the last HEAT_MS) where the heat levels 1 to 3 start
  HEAT_MS: 3000,      // window the live speed is measured over
  STREAK_SHOW: 20,    // right keys in a row before the streak counter shows
  STREAK_STEP: 50,    // the page flashes at every multiple of this streak
  IDLE_MS: 5000,      // a gap longer than this between keys is not counted as typing time
  // Deadline choices offered for a book: pages a day each aims for.
  PACES: [{ id: 'sprint', perDay: 20 }, { id: 'steady', perDay: 8 }, { id: 'easy', perDay: 3 }],
};
