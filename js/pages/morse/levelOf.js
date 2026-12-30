// The Learn group a player is on: the first one not passed yet (the last one once all are).
import { learnGroups } from './learnGroups.js';

export function levelOf(store) {
  return Math.min(store.lv || 0, learnGroups().length - 1);
}
