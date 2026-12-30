// Copy, WhatsApp and (where the phone has a share sheet) Other apps for a result text.
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';

export function shareRowHtml(text, kind) {
  const wa = `https://wa.me/?text=${encodeURIComponent(text)}`;
  return `<div class="mm-share" data-text="${esc(text)}" data-kind="${kind}">
          <button type="button" class="mm-btn" data-act="copy">${esc(t('mm.copy'))}</button>
          <a class="mm-btn" href="${esc(wa)}" target="_blank" rel="noopener" data-act="wa">${esc(t('mm.whatsapp'))}</a>
          <button type="button" class="mm-btn mm-more" data-act="more" hidden>${esc(t('mm.shareMore'))}</button>
        </div>`;
}
