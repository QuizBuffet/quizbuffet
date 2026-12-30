// An element's state at room temperature in words, marked predicted from element 104 on.
import { t } from '../../i18n/t.js';
import { PT } from '../../data/periodicTable.js';

export function stateText(el) {
  const st = t(`pt.state.${el.st}`);
  return el.z >= PT.PREDICTED_FROM ? t('pt.predicted', { state: st }) : st;
}
