// One card of "Meet the pieces": the piece in both colours, what it is worth, a small board with a
// dot on every square it can go to, then what it is, how it moves and what it stands for.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { pieceSvg } from './pieceSvg.js';
import { reachOf } from './reachOf.js';

const WORTH = { q: 9, r: 5, b: 3, n: 3, p: 1 };

export function pieceCardHtml(p) {
  const { at, go, take } = reachOf(p), name = t(`ch.piece.${p}`);
  const cells = Array.from({ length: 25 }, (_, i) =>
    `<span class="ch-sq ${i % 2 ? 'ch-d' : 'ch-l'}${i === at ? ' ch-last' : ''}${go.includes(i) ? ' ch-tg' : take.includes(i) ? ' ch-tc' : ''}">${i === at ? pieceSvg(p.toUpperCase()) : ''}</span>`).join('');
  return `
          <li class="ch-piece">
            <div class="ch-ptop">
              <div class="ch-pname">
                <div class="ch-pair" aria-hidden="true"><span class="ch-d">${pieceSvg(p.toUpperCase())}</span><span class="ch-l">${pieceSvg(p)}</span></div>
                <h3>${esc(name)}</h3>
                <p class="ch-worth">${esc(WORTH[p] ? t('ch.pcs.worth', { count: WORTH[p], n: WORTH[p] }) : t('ch.pcs.worthKing'))}</p>
              </div>
              <div class="ch-board ch-mini" role="img" aria-label="${esc(t('ch.pcs.pic', { piece: name }))}">${cells}</div>
            </div>
            <dl>${['what', 'moves', 'means'].map(k => `<dt>${esc(t(`ch.pcs.${k}`))}</dt><dd>${esc(t(`ch.pcs.${p}.${k}`))}</dd>`).join('')}</dl>
          </li>`;
}
