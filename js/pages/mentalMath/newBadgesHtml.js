// "New badge: <name>" lines on a result screen, one per badge just earned.
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';

export function newBadgesHtml(ids = []) {
  return ids.map(id => `<p class="mm-flag mm-flag-badge">${esc(t('mm.newBadge', { name: t(`mm.badge.${id}`) }))}</p>`).join('');
}
