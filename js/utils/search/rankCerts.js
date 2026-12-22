// The certs that match a search, best first (score, then a group's lead test, then name). Typo-only matches are dropped
// as soon as anything matches without one, so "network" never drags in near-misses.
import { certScore } from './certScore.js';

export function rankCerts(list, query) {
  const hits = [];
  for (const c of list) {
    const m = certScore(c, query);
    if (m.score) hits.push({ c, s: m.score, f: !!m.fuzzy });
  }
  const sure = hits.some(h => !h.f);
  return hits.filter(h => !sure || !h.f).sort((a, b) => b.s - a.s || (b.c.groupLead ? 1 : 0) - (a.c.groupLead ? 1 : 0) || a.c.name.localeCompare(b.c.name)).map(h => h.c);
}
