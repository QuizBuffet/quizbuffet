// Adds one to today's Listen count field ('n' started, 'k' knew it, 'f' didn't know) and
// returns the counts (see getListenDay.js).
import { getListenDay } from './getListenDay.js';

export function bumpListenDay(field) {
  const s = getListenDay();
  s[field]++;
  try { localStorage.setItem('qb_listen_day', JSON.stringify(s)); } catch (_) {}
  return s;
}
