// The map data (data/maps/us.json and world.json, written by scripts/import-maps.mjs), fetched the
// first time a round needs it and kept for the page's life.
const cache = {};
export function loadMaps(name) {
  cache[name] = cache[name] || fetch(`/data/maps/${name}.json`).then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
  cache[name].catch(() => { delete cache[name]; });
  return cache[name];
}
