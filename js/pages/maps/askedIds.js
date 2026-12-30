// The shapes a mode asks about: the 50 states (DC is drawn, not asked), the countries of one world
// region, or all 195 countries for Name it.
export function askedIds(mode, data) {
  if (mode === 'us') return data.us.shapes.map(s => s.id).filter(id => id !== 'DC');
  return Object.keys(data.world.countries).filter(id => mode === 'name' || data.world.countries[id].r === mode);
}
