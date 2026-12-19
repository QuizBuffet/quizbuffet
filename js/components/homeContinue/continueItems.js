// Up to three tests to pick up on the home page, newest first (qb_recent): each with its quiz
// URL (the domain quiz, or /<cert>/mix/ when the mixed quiz was used), the topic name, how many
// of its questions are answered and the total from counts.json (null offline before it loads).
// Finished topics (every question answered right) and tests no longer live are skipped.
import { certifications } from '../../data/certifications/index.js';
import { getRecent } from '../../storage/getRecent.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';

const MAX = 3;

function answeredIn(cert, slug) {
  try { return Object.keys(getDomainProgress(`${cert}--${slug}`).answers).length; } catch (_) { return 0; }
}

export function continueItems(counts) {
  const out = [];
  for (const r of getRecent()) {
    const cert = certifications.find(c => c.slug === r.c);
    if (!cert) continue;
    const mix = r.d === '__mix__';
    const dom = mix ? null : cert.domains.find(d => d.slug === r.d);
    if (!mix && !dom) continue;
    const slugs = mix ? cert.domains.map(d => d.slug) : [dom.slug];
    const answered = slugs.reduce((n, s) => n + answeredIn(cert.slug, s), 0);
    const per = counts && counts.perDomain && counts.perDomain[cert.slug];
    const total = per ? slugs.reduce((n, s) => n + (per[s] || 0), 0) : null;
    if (!answered) continue;
    if (!mix && getDomainProgress(`${cert.slug}--${dom.slug}`).completed) continue;
    out.push({
      cert, topic: dom ? dom.name : null, answered, total,
      href: mix ? `/${cert.slug}/mix/` : `/${cert.slug}/${dom.slug}/quiz/`,
    });
    if (out.length === MAX) break;
  }
  return out;
}
