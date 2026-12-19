// The questions a teacher can pick from: one test, one topic (domain) or all of them, each tagged
// with its domain's 1-based place (_di), the number a class link uses.
import { loadDomain } from '../../loader/loadDomain.js';

export async function loadBuilderPool(cert, topic) {
  const doms = cert.domains.map((d, i) => [d, i + 1]).filter(([, di]) => topic === 'all' || Number(topic) === di);
  const lists = await Promise.all(doms.map(async ([d, di]) => (await loadDomain(cert.slug, d.slug, cert)).map(q => ({ ...q, _di: di }))));
  return lists.flat();
}
