// The time left until local midnight, as fmtDur text ("12 h 41 min").
import { fmtDur } from './fmtDur.js';

export function untilMidnight(now = new Date()) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return fmtDur((next - now) / 60000);
}
