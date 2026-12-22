// Stores a drill's best streak when the new one beats it (qb_subnet_best).
import { getSubnetBest } from './getSubnetBest.js';

export function saveSubnetBest(drill, streak) {
  const best = getSubnetBest();
  if ((best[drill] || 0) >= streak) return;
  best[drill] = streak;
  try { localStorage.setItem('qb_subnet_best', JSON.stringify(best)); } catch (_) { /* storage full or blocked */ }
}
