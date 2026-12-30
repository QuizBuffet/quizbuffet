// A position in words for a screen reader: 'White: king h1, rook a1. Black: king h8.'
import { t } from '../../i18n/t.js';
import { sqName } from './sqName.js';

const ORDER = 'kqrbnp';

export function posText(b) {
  const side = white => b.map((p, sq) => ({ p, sq }))
    .filter(({ p }) => p && (p === p.toUpperCase()) === white)
    .sort((x, y) => ORDER.indexOf(x.p.toLowerCase()) - ORDER.indexOf(y.p.toLowerCase()))
    .map(({ p, sq }) => t('ch.pieceOn', { piece: t(`ch.piece.${p.toLowerCase()}`), sq: sqName(sq) })).join(', ');
  return t('ch.posText', { white: side(true), black: side(false) });
}
