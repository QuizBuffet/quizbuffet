// A progress ring (decorative: the numbers are in the text beside it) with `done` over `goal`
// written in its middle. `label` replaces the "of N" line (the book screen says "of N pages").
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const R = 42;
const C = 2 * Math.PI * R;

export function ringHtml(done, goal, label) {
  const part = goal ? Math.min(1, done / goal) : 0;
  return `<span class="typ-ring">
      <svg viewBox="0 0 100 100" width="104" height="104" aria-hidden="true" focusable="false"><circle class="typ-ring-bg" cx="50" cy="50" r="${R}" fill="none" stroke-width="10"/><circle class="typ-ring-fg" cx="50" cy="50" r="${R}" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(C * part).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/></svg>
      <span class="typ-ring-in"><span class="typ-ring-n">${fmtNum(done)}</span><span class="typ-ring-of">${label || t('typ.ofN', { n: fmtNum(goal) })}</span></span>
    </span>`;
}
