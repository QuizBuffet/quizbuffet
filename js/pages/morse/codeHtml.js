// A Morse code drawn as dots and dashes, read out to screen readers in words ("dot dash").
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function codeHtml(code, cls = '') {
  if (!code) return `<span class="mc-code mc-empty${cls ? ` ${cls}` : ''}">${esc(t('mc.nothingSent'))}</span>`;
  const words = [...code].map(s => t(s === '-' ? 'mc.dash' : 'mc.dot')).join(' ');
  const marks = [...code].map(s => `<i class="${s === '-' ? 'mc-dash' : 'mc-dot'}"></i>`).join('');
  return `<span class="mc-code${cls ? ` ${cls}` : ''}" role="img" aria-label="${esc(words)}">${marks}</span>`;
}
