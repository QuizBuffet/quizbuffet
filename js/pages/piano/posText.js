// Where the note sits, in words, worked out from staffPos: "Treble staff, line 2", "space 3",
// "just under the staff", "on ledger line 2 below the staff" and so on.
import { t } from '../../i18n/t.js';
import { staffPos } from './staffPos.js';

export function posText(item) {
  const { s, ledgers } = staffPos(item.p, item.staff);
  const n = ledgers.length;
  const where = s >= 0 && s <= 8 ? (s % 2 === 0 ? t('pn.pos.line', { n: s / 2 + 1 }) : t('pn.pos.space', { n: (s + 1) / 2 }))
    : s === -1 ? t('pn.pos.under')
      : s === 9 ? t('pn.pos.over')
        : s < 0 ? t(s % 2 === 0 ? 'pn.pos.ledBelowOn' : 'pn.pos.ledBelowUnder', { n })
          : t(s % 2 === 0 ? 'pn.pos.ledAboveOn' : 'pn.pos.ledAboveOver', { n });
  return t('pn.pos.full', { staff: t(`pn.staff.${item.staff}`), where });
}
