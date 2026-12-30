// One element's facts as a list: number, symbol, name, atomic weight, state, group, period,
// block, category, the year usually credited. Used after every answer and in Explore the table.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { layoutOf } from './layoutOf.js';
import { weightText } from './weightText.js';
import { stateText } from './stateText.js';

export function factsHtml(el) {
  const l = layoutOf(el.z);
  const rows = [
    ['pt.f.number', el.z],
    ['pt.f.symbol', el.s],
    ['pt.f.weight', el.w ? el.w : `${weightText(el)} ${t('pt.massShort')}`],
    ['pt.f.state', stateText(el)],
    ['pt.f.group', l.g ? l.g : t('pt.noGroup')],
    ['pt.f.period', l.p],
    ['pt.f.block', t('pt.blockLabel', { b: l.b })],
    ['pt.f.cat', t(`pt.cat.${el.c}`)],
    ['pt.f.year', el.y ? el.y : t('pt.ancient')],
  ];
  return `<div class="pt-facts"><p class="pt-fname"><b translate="no">${esc(el.s)}</b> ${esc(el.n)}</p><dl>${rows.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>`;
}
