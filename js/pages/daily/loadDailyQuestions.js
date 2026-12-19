// The questions of a daily already started today, from the keys stored with the run (not
// redrawn), so a deploy that changes the banks mid-day never swaps a phone's questions.
import { certifications } from '../../data/certifications/index.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';
import { sdKey } from '../quiz/sudden/sdKey.js';
import { loadDailyDomain } from './loadDailyDomain.js';

export async function loadDailyQuestions(keys, mix) {
  const byKey = {};
  await Promise.all([...new Set(keys.map(k => k.split('#')[0]))].map(async sk => {
    const { cert: slug, domain: dom } = splitStorageKey(sk);
    const cert = certifications.find(c => c.slug === slug);
    const domain = cert?.domains.find(d => d.slug === dom);
    if (domain) (await loadDailyDomain(cert, domain, mix)).forEach(q => { byKey[sdKey(q)] = q; });
  }));
  return keys.map(k => byKey[k]).filter(Boolean);
}
