// The map game (/skills/maps/, see "Map games" in CLAUDE.md): find the 50 US states, find the
// countries of each world region, or name a highlighted country. Shapes from Natural Earth (public
// domain), written to data/maps/ by scripts/import-maps.mjs.
export const MAPS = {
  PATH: '/skills/maps/',
  SOURCE: 'https://www.naturalearthdata.com/',
  ROUND: 10,
  CHOICES: 4,
  REGIONS: ['africa', 'americas', 'asia', 'europe', 'oceania'],
  MODES: ['us', 'africa', 'americas', 'asia', 'europe', 'oceania', 'name'],
  STATES: 50,
  COUNTRIES: 195,
  // countries asked per region (UN geoscheme); scripts/build-maps.mjs throws if data/maps/world.json differs
  PER_REGION: { africa: 54, americas: 35, asia: 48, europe: 44, oceania: 14 },
  ZOOM_MAX: 12,
  TINY_PX: 16, // a shape smaller than this on screen gets a tap circle
  RING_PX: 18, // the tap circle's radius on screen
  DRAG_PX: 8, // a move under this is still a tap
  MID_PX: 64, // land smaller than this on screen beats a tap circle over it
};
