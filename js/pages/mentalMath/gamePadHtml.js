// The number pad of a challenge round: big raised keys, one gold key that is Check before an
// answer and Next after it (data-act cnext; there is no other Next button). After an answer every
// other key is dimmed and off. An endless Start round reaches negative answers, so its pad has
// four columns with a minus key: 1 2 3 delete / 4 5 6 minus / 7 8 9 and a tall gold key / a wide 0.
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';

export function gamePadHtml(answered, minus) {
  const dis = answered ? ' disabled' : '';
  const k = n => `<button type="button" class="mg-key" data-key="${n}"${dis}>${n}</button>`;
  const del = `<button type="button" class="mg-key mg-key-del" data-key="del" aria-label="${esc(t('mm.padDel'))}"${dis}>&#9003;</button>`;
  const neg = `<button type="button" class="mg-key" data-key="neg" aria-label="${esc(t('mm.padNeg'))}"${dis}>&#8722;</button>`;
  const gold = answered
    ? `<button type="button" class="mg-key mg-key-ok" data-act="cnext" id="mm-next">${esc(t('mm.next'))}</button>`
    : `<button type="button" class="mg-key mg-key-ok" data-key="ok" disabled>${esc(t('mm.check'))}</button>`;
  const keys = minus
    ? `${k(1)}${k(2)}${k(3)}${del}${k(4)}${k(5)}${k(6)}${neg}${k(7)}${k(8)}${k(9)}${gold}${k(0)}`
    : `${k(1)}${k(2)}${k(3)}${k(4)}${k(5)}${k(6)}${k(7)}${k(8)}${k(9)}${del}${k(0)}${gold}`;
  return `<div class="mg-pad${minus ? ' mg-pad4' : ''}" role="group" aria-label="${esc(t('mm.pad'))}">${keys}</div>`;
}
