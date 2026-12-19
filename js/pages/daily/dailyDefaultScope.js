// Which daily /daily/ opens on: the first of "my tests" not finished today (English tests only;
// a test in another language plays on its own page, in its own language), else the first of
// them, else the site-wide Daily Mix.
import { certifications } from '../../data/certifications/index.js';
import { getMyTests } from '../../storage/getMyTests.js';
import { getDailyRun } from '../../storage/getDailyRun.js';
import { utcDay } from './utcDay.js';

export function dailyDefaultScope() {
  const day = utcDay();
  const mine = getMyTests().filter(s => certifications.some(c => c.slug === s && (c.lang || 'en') === 'en'));
  return mine.find(s => !getDailyRun(s, day)?.done) || mine[0] || 'mix';
}
