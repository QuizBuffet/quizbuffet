// Share of a cert's questions answered correctly, 0 to 1, read from the quiz progress the
// site already stores (qb_<cert>--<domain>). Read only.
import { getDomainProgress } from '../../storage/getDomainProgress.js';

export function certProgress(slug, domains, total) {
  if (!total) return 0;
  let correct = 0;
  for (const d of domains) {
    try { correct += getDomainProgress(`${slug}--${d}`).correct.length; } catch (_) {}
  }
  return Math.min(1, correct / total);
}
