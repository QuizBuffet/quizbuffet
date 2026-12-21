// "Run so far": the run's answers as squares (r right, m a miss a heart took, x the miss that
// ended it; run.log), the latest SIZE of them from the start of a row of HEART_EVERY, then empty
// squares. Decorative; the caption beside it says the same in words.
import { SD } from '../../../data/suddenDeath.js';

export function sdbSquaresHtml(log = '', size = 15) {
  const row = SD.HEART_EVERY;
  const start = Math.floor(Math.max(0, log.length - size + 1) / row) * row;
  const part = log.slice(start, start + size);
  return `<span class="sdb-sqs" aria-hidden="true">${Array.from({ length: size }, (_, i) => `<span class="sdb-sq${part[i] ? ` sdb-sq-${part[i]}` : ''}"></span>`).join('')}</span>`;
}
