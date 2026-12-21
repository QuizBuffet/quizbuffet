// The intro's fanned hand of five cards (decorative, aria-hidden; a tap deals): four periwinkle
// backs and, in front, the first card of the round showing its domain and keyword in the display
// serif with "Tap to flip". With no card to deal (all caught up) all five show their backs.
import { t } from '../../../i18n/t.js';
import { cornerIdx } from './cornerIdx.js';
import { FLIP } from './flashIcons.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function fanHtml(q, domainName) {
  const backs = '<span class="flc-fc flc-fc-back"></span>'.repeat(4);
  if (!q) return `<div class="flc-fan" aria-hidden="true">${backs}<span class="flc-fc flc-fc-back"></span></div>`;
  const word = String(q.keyword || q._domainName || domainName || '').trim();
  const term = word.charAt(0).toUpperCase() + word.slice(1);
  const longest = Math.max(1, ...term.split(/\s+/).map(w => w.length));
  const fs = Math.max(4.4, Math.min(9, 76 / longest, term.length > 16 ? 6.4 : 9)).toFixed(1);
  return `<div class="flc-fan" aria-hidden="true">${backs}<span class="flc-fc flc-fc-front">${cornerIdx(q.difficulty)}
    <span class="flc-fc-dom">${esc(q._domainName || domainName || '')}</span>
    <span class="flc-fc-term" style="--fs:${fs}">${esc(term)}</span>
    <span class="flc-fc-tap">${t('flash.tap')} ${FLIP}</span></span></div>`;
}
