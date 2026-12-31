// The big on-screen number pad (owner 2026-12-30: phone first, nobody fights a tiny keyboard in a
// 1-minute round): 1 to 9, delete, 0, Check. Shown on touch screens (CSS); there the answer box
// keeps the phone keyboard closed (inputmode none, set by bindMm).
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';

export function keypadHtml(off, minus = false) {
  const dis = off ? ' disabled' : '';
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(k => `<button type="button" class="mm-key" data-key="${k}"${dis}>${k}</button>`);
  const del = `<button type="button" class="mm-key mm-key-del" data-key="del" aria-label="${esc(t('mm.padDel'))}"${dis}>&#9003;</button>`;
  const zero = `<button type="button" class="mm-key" data-key="0"${dis}>0</button>`;
  const ok = `<button type="button" class="mm-key mm-key-ok${minus ? ' mm-key-wide' : ''}" data-key="ok" disabled>${esc(t('mm.check'))}</button>`;
  // with a minus key (an endless Start round, which reaches negative answers): minus, 0, delete, then a wide Check
  const tail = minus ? `<button type="button" class="mm-key" data-key="neg" aria-label="${esc(t('mm.padNeg'))}"${dis}>&#8722;</button>${zero}${del}${ok}` : `${del}${zero}${ok}`;
  return `<div class="mm-pad" role="group" aria-label="${esc(t('mm.pad'))}">${keys.join('')}${tail}</div>`;
}
