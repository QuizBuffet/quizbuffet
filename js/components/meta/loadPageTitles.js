// Fetches one test's data/page-titles/<slug>.json once (cached promise per slug). A failure or
// offline miss resolves {} so setMeta() falls back to its own title; the next call tries again.
import { pageTitlesCache } from './pageTitlesCache.js';

export function loadPageTitles(slug) {
  const { maps, promises } = pageTitlesCache;
  if (!/^[a-z0-9-]+$/.test(slug || '')) return Promise.resolve({});
  if (!promises[slug]) {
    promises[slug] = fetch(`/data/page-titles/${slug}.json`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(map => (maps[slug] = map && typeof map === 'object' ? map : {}))
      .catch(() => { delete promises[slug]; return {}; });
  }
  return promises[slug];
}
