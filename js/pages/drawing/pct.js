// A share from 0 to 1 as a whole percent in the page's language ("82%").
import { fmtPct } from '../../i18n/fmtPct.js';

export function pct(v) {
  return fmtPct(Math.round(v * 100));
}
