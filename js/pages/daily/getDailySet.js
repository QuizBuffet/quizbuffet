// Today's questions for a daily, the same on every phone for the same UTC date: scope 'mix'
// (the site-wide Daily Mix) or a cert slug. Easy first. Exported on purpose for Quiz Party's
// planned "Play today's challenge with friends": a room can start from getDailySet(scope).
import { certifications } from '../../data/certifications/index.js';
import { pickMixSet } from './pickMixSet.js';
import { pickTestSet } from './pickTestSet.js';
import { byDifficulty } from './byDifficulty.js';
import { utcDay } from './utcDay.js';

export async function getDailySet(scope, day = utcDay()) {
  if (scope === 'mix') return byDifficulty(await pickMixSet(day));
  const cert = certifications.find(c => c.slug === scope);
  return cert ? byDifficulty(await pickTestSet(cert, day)) : [];
}
