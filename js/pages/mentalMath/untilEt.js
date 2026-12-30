// Time left until midnight on US Eastern Time (when the next Daily 10 opens), as fmtDur text.
// Steps back by the minute from a first guess, so the two daylight saving days come out right too.
import { fmtDur } from '../typing/fmtDur.js';
import { etDay } from './etDay.js';

const PARTS = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hourCycle: 'h23', hour: 'numeric', minute: 'numeric' });

export function untilEt(now = Date.now()) {
  const p = Object.fromEntries(PARTS.formatToParts(now).map(x => [x.type, x.value]));
  let next = now + (1440 - (Number(p.hour) * 60 + Number(p.minute))) * 60000;
  const today = etDay(now);
  while (etDay(next - 60000) !== today && next - 60000 > now) next -= 60000;
  while (etDay(next) === today) next += 60000;
  return fmtDur(Math.max(1, (next - now) / 60000));
}
