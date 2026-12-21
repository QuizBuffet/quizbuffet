// Today's Listen counts on this device (localStorage qb_listen_day = { d, n, k, f }): d is the
// local calendar day (flashDay), n the questions whose reading started (each once per session),
// k the Knew it presses, f the Didn't know presses. A stored other day reads as zeros.
import { flashDay } from '../quiz/flash/flashDay.js';

export function getListenDay() {
  const today = flashDay();
  let s = null;
  try { s = JSON.parse(localStorage.getItem('qb_listen_day') || 'null'); } catch (_) {}
  if (!s || s.d !== today) return { d: today, n: 0, k: 0, f: 0 };
  return { d: today, n: +s.n || 0, k: +s.k || 0, f: +s.f || 0 };
}
