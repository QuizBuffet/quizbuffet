// The questions a class link names, in the link's order. Each domain file is fetched once; a
// question that is no longer in its file (or a test or domain that is gone) is left out.
import { certifications } from '../../data/certifications/index.js';
import { loadDailyDomain } from '../daily/loadDailyDomain.js';

export async function loadClassQuestions(spec) {
  const certs = spec.tests.map(s => certifications.find(c => c.slug === s) || null);
  const mix = spec.tests.length > 1;
  const need = new Map();
  for (const [ti, di] of spec.items) {
    const cert = certs[ti];
    const domain = cert?.domains[di - 1];
    if (domain) need.set(`${ti}.${di}`, [cert, domain]);
  }
  const byDomain = {};
  await Promise.all([...need].map(async ([k, [cert, domain]]) => { byDomain[k] = await loadDailyDomain(cert, domain, mix); }));
  const qs = spec.items.map(([ti, di, id]) => byDomain[`${ti}.${di}`]?.find(q => q.id === id)).filter(Boolean);
  return { qs, certs: certs.filter(Boolean) };
}
