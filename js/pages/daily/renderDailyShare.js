// Share a finished daily: Share on WhatsApp (wa.me link, no SDK) and Copy result (clipboard).
// Both send the share event with placement 'daily'. If copying fails, the text is shown in a
// box to copy by hand.
import { copyText } from './copyText.js';
import { dailyShareText } from './dailyShareText.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { t } from '../../i18n/t.js';

export function renderDailyShare(el, ctx) {
  const wa = `https://wa.me/?text=${encodeURIComponent(dailyShareText(ctx, 'whatsapp'))}`;
  const params = method => ({ method, cert: ctx.scope, domain: 'mix', placement: 'daily' });
  el.innerHTML = `<a class="dbf-link dbf-wa" href="${wa}" target="_blank" rel="noopener">${t('share.whatsapp')}</a>
    <button type="button" class="dbf-link" id="dl-copy">${t('daily.copy')}</button>
    <p class="dbf-small dbf-copied" id="dl-copied" role="status"></p>`;
  el.querySelector('a').addEventListener('click', () => trackEvent('share', params('whatsapp')));
  el.querySelector('#dl-copy').addEventListener('click', async () => {
    const text = dailyShareText(ctx, 'copy');
    const ok = await copyText(text);
    const msg = el.querySelector('#dl-copied');
    if (ok) msg.textContent = t('daily.copied');
    else {
      msg.innerHTML = `${t('daily.copyFail')}<textarea class="dbf-share-text" readonly rows="3"></textarea>`;
      msg.querySelector('textarea').value = text;
      msg.querySelector('textarea').select();
    }
    trackEvent('share', params('copy'));
  });
}
