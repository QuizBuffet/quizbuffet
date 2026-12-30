// Which Other Side skills this browser has stamped in the hub's passport, read from what the
// games already save (nothing new is stored): typing once a lesson was passed or a counted page
// typed (qb_typing), subnetting once a drill had a right answer (qb_subnet_best), mental math once a set,
// challenge or Daily 10 was finished (qb_mm), drawing once a letter or exercise was checked or a
// paper exercise marked drawn (qb_draw). A game added
// later gets its own line here.
function read(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}

export function stampedGames() {
  const done = new Set();
  const typ = read('qb_typing');
  if (typ && (typ.tp > 0 || Object.keys(typ.lessons || {}).length)) done.add('typing');
  const sn = read('qb_subnet_best');
  if (sn && Object.values(sn).some(v => v > 0)) done.add('subnetting');
  const mm = read('qb_mm');
  if (mm && (mm.plays > 0 || Object.keys(mm.dl || {}).length)) done.add('mental-math');
  const dr = read('qb_draw');
  if (dr && [dr.c, dr.d, dr.p].some(o => o && Object.keys(o).length)) done.add('drawing');
  return done;
}
