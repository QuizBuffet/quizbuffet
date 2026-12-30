// How hard a problem is, 1 to 4, from its expression: 1 small sums; 2 subtraction, bigger numbers
// or several numbers; 3 multiplication; 4 division, mixed operations or an answer over 100.
import { evalExpr } from './evalExpr.js';

export function levelOf(x) {
  const ops = new Set(String(x).replace(/[^+\-*/]/g, ''));
  const nums = (String(x).match(/\d+/g) || []).map(Number);
  const big = Math.max(...nums);
  if (ops.has('/') || ops.size > 1 || evalExpr(x) > 100) return 4;
  if (ops.has('*')) return 3;
  if (ops.has('-') || big > 12 || nums.length > 2) return 2;
  return 1;
}
