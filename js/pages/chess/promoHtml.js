// Which piece a pawn becomes: four big buttons over the board, Queen first.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { pieceSvg } from './pieceSvg.js';

export function promoHtml(white) {
  const btns = ['q', 'r', 'b', 'n'].map(p => `<button type="button" class="ch-pro" data-promo="${p}">${pieceSvg(white ? p.toUpperCase() : p)}<span>${esc(t(`ch.piece.${p}`))}</span></button>`).join('');
  return `<div class="ch-promo" role="group" aria-labelledby="ch-promo-h"><p id="ch-promo-h">${esc(t('ch.promoTitle'))}</p><div class="ch-pros">${btns}</div><button type="button" class="mm-link" data-act="unpromo">${esc(t('ch.cancel'))}</button></div>`;
}
