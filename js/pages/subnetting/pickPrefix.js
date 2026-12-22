// A random prefix from SUBNET.MIN to SUBNET.MAX, /20 and longer drawn WEIGHT_HIGH times as often.
import { SUBNET } from '../../data/subnetting.js';

export function pickPrefix() {
  const pool = [];
  for (let p = SUBNET.MIN; p <= SUBNET.MAX; p++) {
    for (let i = 0; i < (p >= SUBNET.HIGH_FROM ? SUBNET.WEIGHT_HIGH : 1); i++) pool.push(p);
  }
  return pool[Math.floor(Math.random() * pool.length)];
}
