// The voice picker's options: the good voices for the test's language (voicesFor.js) as
// "Name (lang)", the chosen one selected, or one "Phone default" option when there are none.
import { t } from '../../i18n/t.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const opt = (v, label, on) => `<option value="${esc(v)}"${on ? ' selected' : ''}>${esc(label)}</option>`;

export function voiceOptionsHtml(ctx) {
  const list = ctx.voices.map(v => opt(v.voiceURI, `${v.name} (${v.lang})`, ctx.voice?.voiceURI === v.voiceURI)).join('');
  return list || opt('', t('listen.voiceDefault'), true);
}
