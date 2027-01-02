// "Meet the pieces" (owner 2027-01-01: say what each piece is, what it does and what it stands for).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { pieceCardHtml } from './pieceCardHtml.js';
import { guardHtml } from './guardHtml.js';

export function piecesHtml() {
  return `
      <section class="ch-group ch-meet" id="pieces" aria-labelledby="ch-pcs-h">
        <p class="ch-kick">${esc(t('ch.pcs.kick'))}</p>
        <h2 id="ch-pcs-h">${esc(t('ch.pcs.title'))}</h2>
        <p class="ch-sub">${esc(t('ch.pcs.sub'))}</p>
        <ul class="ch-pieces">${['k', 'q', 'r', 'b', 'n', 'p'].map(pieceCardHtml).join('')}
        </ul>
        <p class="ch-sub ch-pnote">${esc(t('ch.pcs.note'))}</p>${guardHtml()}
      </section>`;
}
