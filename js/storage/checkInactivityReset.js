// Clears quiz progress after 90 days of inactivity, preserves theme/color/cursor/sound/Supercharge preferences, Sudden Death records, Daily Challenge streaks and my tests, flashcard schedules, best rounds and round size (qb_flash_<cert>, qb_flash_best, qb_flash_size), Listen settings and today's Listen counts (qb_listen, qb_listen_day), reported questions (qb_reported), Word Scramble best rounds (qb_scramble_best) a teacher's class links (qb_class_links) the College page vote (qb_college_vote), the study streak record (qb_study), the home list's collapsed sections and order (qb_home_cats), the Install app pill choice (qb_install_off), subnetting drill best streaks (qb_subnet_best), the owner GA4 switch (qb_owner), typing progress (qb_typing), mental math progress (qb_mm), the 1917 Army test best (qb_army), piano note reading steps (qb_piano), the periodic table step and bests (qb_ptable), Morse progress (qb_morse), map game bests (qb_maps), detective cases (qb_detective), the Is this rude? best (qb_manners), Famous American words bests (qb_words), shorthand lessons (qb_sh), the constellations step and bests (qb_sky), drawing and cursive progress (qb_draw), chess lessons solved (qb_chess), flag quiz bests (qb_wflags), anatomy best scores (qb_anatomy), knots lessons and quiz best (qb_knots), the remembered side (qb_side) and starred questions (qb_star_<cert>)
const KEY = 'qb_last_active';
const NINETY_DAYS = 90 * 24 * 60 * 60 * 1000;
const PREFS = new Set(['qb_theme', 'qb_color', 'qb_cursor', 'qb_sound', 'qb_difficulty', 'qb_supercharge', 'qb_sudden_best', 'qb_sudden_stats', 'qb_sd_timer', 'qb_daily', 'qb_daily_tests', 'qb_listen', 'qb_listen_day', 'qb_reported', 'qb_scramble_best', 'qb_class_links', 'qb_college_vote', 'qb_study', 'qb_home_cats', 'qb_install_off', 'qb_subnet_best', 'qb_owner', 'qb_typing', 'qb_mm', 'qb_army', 'qb_piano', 'qb_ptable', 'qb_morse', 'qb_maps', 'qb_detective', 'qb_manners', 'qb_words', 'qb_sh', 'qb_sky', 'qb_draw', 'qb_chess', 'qb_wflags', 'qb_anatomy', 'qb_knots', 'qb_side', KEY]);

export function checkInactivityReset() {
  const last = Number(localStorage.getItem(KEY));
  if (last && Date.now() - last > NINETY_DAYS) {
    Object.keys(localStorage)
      .filter(k => k.startsWith('qb_') && !PREFS.has(k) && !k.startsWith('qb_flash_') && !k.startsWith('qb_star_'))
      .forEach(k => localStorage.removeItem(k));
  }
  localStorage.setItem(KEY, Date.now());
}
