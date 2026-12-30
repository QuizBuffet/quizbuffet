// The figures (data/sky/sky.json, written by scripts/build-sky.mjs), loaded once on Start.
let cache = null;
export function loadSky() {
  cache = cache || fetch('/data/sky/sky.json').then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
  cache.catch(() => { cache = null; });
  return cache;
}
