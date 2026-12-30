import { t } from '../../i18n/t.js';
import { OTHER_SIDE } from '../../data/otherSide.js';
import { onOtherSide } from './onOtherSide.js';
import { getSide } from './getSide.js';

// The nav switch: to the Other Side from the tests side, back to tests from the Other Side.
// After a visit to the Other Side, the tests side offers "Back to the Other Side".
export function sideLink() {
  if (onOtherSide()) return { id: 'side', href: '/', label: t('nav.sideTests'), to: 'tests' };
  const back = getSide() === 'other';
  return { id: 'side', href: OTHER_SIDE.HUB, label: `${t(back ? 'nav.sideBack' : 'nav.sideOther')} <span class="nav-soon">${t('career.beta')}</span>`, to: 'other' };
}
