// One end event per sitting that answered anything: right and total of this sitting only.
import { trackEvent } from '../../analytics/trackEvent.js';
import { rightIn } from './rightIn.js';

export function sendEnd(run) {
  const total = run.got.length - run.from;
  if (total > 0) trackEvent('manners_end', { right: rightIn(run.items.slice(run.from), run.got.slice(run.from)), total });
}
