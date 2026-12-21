// The host's Next button (reveal, finale intro): the orange call to action, and online the hint
// that every player's phone is waiting for it. Pass the phone shows the button alone.
import { t } from '../../../i18n/t.js';

export function partyHostNextHtml(view, label) {
  const online = view.conn === 'online';
  return `<button type="button" class="pt-cta pt-cta-wide${online ? ' party-next-host' : ''}" id="next-btn" data-act="next">${label}</button>${online ? `<p class="party-host-hint">${t('party.hostHint')}</p>` : ''}`;
}
