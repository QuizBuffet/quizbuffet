// Clears quiz progress after 90 days of inactivity, preserves theme/color/cursor/sound/Supercharge preferences, Sudden Death records, Daily Challenge streaks and my tests, flashcard schedules (qb_flash_<cert>), Listen settings (qb_listen) and reported questions (qb_reported)
const KEY = 'qb_last_active';
const NINETY_DAYS = 90 * 24 * 60 * 60 * 1000;
const PREFS = new Set(['qb_theme', 'qb_color', 'qb_cursor', 'qb_sound', 'qb_difficulty', 'qb_supercharge', 'qb_sudden_best', 'qb_sd_timer', 'qb_daily', 'qb_daily_tests', 'qb_listen', 'qb_reported', KEY]);

export function checkInactivityReset() {
  const last = Number(localStorage.getItem(KEY));
  if (last && Date.now() - last > NINETY_DAYS) {
    Object.keys(localStorage)
      .filter(k => k.startsWith('qb_') && !PREFS.has(k) && !k.startsWith('qb_flash_'))
      .forEach(k => localStorage.removeItem(k));
  }
  localStorage.setItem(KEY, Date.now());
}
