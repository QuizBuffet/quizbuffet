// "What is a guarded square?" under the six pieces (owner 2027-01-01: explain how it works): a
// small board with a cross on every square the black king may not step on, and three short lines.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { parseFen } from './parseFen.js';
import { boardHtml } from './boardHtml.js';
import { guardedSquares } from './guardedSquares.js';

export function guardHtml() {
  const pos = parseFen('1k6/2R5/3K4/8/8/8/8/8 b - - 0 1');
  return `
        <div class="ch-guard" id="guarded">${boardHtml(pos.b, { guarded: guardedSquares(pos) })}
          <div><h3>${esc(t('ch.grd.title'))}</h3>${['a', 'b', 'c'].map(k => `<p>${esc(t(`ch.grd.${k}`))}</p>`).join('')}</div>
        </div>`;
}
