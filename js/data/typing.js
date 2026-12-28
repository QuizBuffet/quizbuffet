// Settings of the typing section (/skills/typing/, js/pages/typing/*, scripts/import-books.mjs).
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
  SHELF_FIRST: 8,     // book cards shown before "See all"
  BIG: 6,             // books in the "six biggest" list
  TRY_BOOK: 'the-gettysburg-address', // its first page is the "Try it now" sample (never counted)
  WEEK_BACK: 4,       // the streak card shows this many days before today, today, and the days after up to 7
  // Key lessons in four groups (lesson positions from, to; hue = a --c-<hue>-fill token).
  GROUPS: [{ id: 'home', from: 0, to: 6, hue: 'teal' }, { id: 'top', from: 6, to: 12, hue: 'tang' }, { id: 'bottom', from: 12, to: 17, hue: 'peri' }, { id: 'all', from: 17, to: 22, hue: 'indigo' }],
  // Badges: kind pages (pages typed), streak (days in a row), home (the home row lessons passed),
  // wpm (best page speed), books (books finished). `face` is what the medal shows.
  BADGES: [
    { id: 'page1', kind: 'pages', n: 1, face: '1', hue: 'teal' },
    { id: 'streak3', kind: 'streak', n: 3, face: '3', hue: 'tang' },
    { id: 'homerow', kind: 'home', n: 6, face: '6', hue: 'peri' },
    { id: 'streak7', kind: 'streak', n: 7, face: '7', hue: 'teal' },
    { id: 'wpm40', kind: 'wpm', n: 40, face: '40', hue: 'tang' },
    { id: 'pages100', kind: 'pages', n: 100, face: '100', hue: 'peri' },
    { id: 'book1', kind: 'books', n: 1, face: '', hue: 'indigo' },
  ],
  // Deadline choices offered for a book: pages a day each aims for.
  PACES: [{ id: 'sprint', perDay: 20 }, { id: 'steady', perDay: 8 }, { id: 'easy', perDay: 3 }],
};
