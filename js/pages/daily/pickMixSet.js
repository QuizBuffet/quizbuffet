// The site-wide Daily Mix: the date picks DAILY.MIX_TESTS domain files from different tests in
// the generated pool (js/data/dailyPool.js: English tests, small files only), and DAILY.MIX_PER
// questions from each, so a phone fetches a handful of small files, not every bank. A file that
// fails to load is replaced by the next one in the same seeded order.
import { DAILY } from '../../data/daily.js';
import { DAILY_POOL } from '../../data/dailyPool.js';
import { certifications } from '../../data/certifications/index.js';
import { loadDailyDomain } from './loadDailyDomain.js';
import { seededRandom } from './seededRandom.js';
import { seededShuffle } from './seededShuffle.js';

export async function pickMixSet(day) {
  const pairs = seededShuffle(DAILY_POOL.flatMap(([c, ds]) => ds.map(d => [c, d])), seededRandom(`qb-daily|${day}|mix`));
  const used = new Set();
  const take = async ([slug, dom]) => {
    const cert = certifications.find(c => c.slug === slug);
    const domain = cert?.domains.find(d => d.slug === dom);
    if (!domain) return [];
    const qs = await loadDailyDomain(cert, domain, true);
    return seededShuffle(qs, seededRandom(`qb-daily|${day}|mix|${slug}/${dom}`)).slice(0, DAILY.MIX_PER);
  };
  const out = [];
  let i = 0;
  while (out.length < DAILY.SIZE && i < pairs.length) {
    const batch = [];
    while (batch.length < Math.ceil((DAILY.SIZE - out.length) / DAILY.MIX_PER) && i < pairs.length) {
      const p = pairs[i++];
      if (!used.has(p[0])) { used.add(p[0]); batch.push(p); }
    }
    for (const qs of await Promise.all(batch.map(take))) out.push(...qs);
  }
  return out.slice(0, DAILY.SIZE);
}
