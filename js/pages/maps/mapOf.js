// The map a question is drawn on: the US map, the mode's region, or (Name it) the region of the
// country asked about.
export function mapOf(mode, data, id) {
  if (mode === 'us') return data.us;
  return data.world.regions[mode === 'name' ? data.world.countries[id].r : mode];
}
