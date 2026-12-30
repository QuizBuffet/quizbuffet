// The constellations game (/skills/constellations/, see "Constellations" in CLAUDE.md). The
// figures and their order are data/sky/src/figures.json (our own stick figures, the beginner list
// easiest first); star positions come from the Bright Star Catalogue (scripts/import-sky.mjs).
export const SKY = {
  PATH: '/skills/constellations/',
  // drawing box of every figure (SVG units), margin, background stars to this magnitude
  W: 1000, H: 700, PAD: 90, BG_MAG: 4.5,
  // star radius = A - B * magnitude, kept between MIN and MAX
  R: { A: 15, B: 3, MIN: 3, MAX: 20 },
  // a learning step is FIG_STEP figures of the beginner list; a round is ROUND questions
  STEP: 4, ROUND: 10,
  // a step is passed with PASS right answers of ROUND
  PASS: 8,
  MODES: ['name', 'star', 'season'],
  SEASONS: ['winter', 'spring', 'summer', 'fall'],
  // evening = about 9 p.m. local standard time; a figure is highest then in the season whose
  // right ascension band holds its centre (fall 21h to 3h, winter 3h to 9h, spring 9h to 15h,
  // summer 15h to 21h), see seasonOf.js
  EVENING_H: 21,
  // circumpolar ("never sets") is checked at this latitude, the middle of the lower 48
  LAT: 40,
  RIGHT_MS: 1400,
};
