// The tappable table: 118 cells on the 18-column grid (layoutOf), coloured by block, each a button
// with its number and symbol. opts: upTo (cells past it are drawn empty, out of play), ready
// (false at build time: buttons disabled), act (the data-act a tap sends: 'info' in Explore the
// table, 'cell' in a Find it question), mark { z: 'ok' | 'no' } after an answer, sel (the cell
// whose facts are shown). The table scrolls sideways inside its own box on narrow screens.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { ELEMENTS } from '../../data/elements.js';
import { layoutOf } from './layoutOf.js';

export function tableHtml({ upTo = 118, ready = true, act = 'info', mark = {}, sel = 0, done = false }) {
  const cells = ELEMENTS.map(el => {
    const l = layoutOf(el.z);
    const pos = `grid-row:${l.row};grid-column:${l.col}`;
    if (el.z > upTo) return `<span class="pt-cell pt-out" style="${pos}" aria-hidden="true"></span>`;
    const m = mark[el.z];
    const cls = `pt-cell pt-b${l.b}${m ? ` pt-${m}` : ''}${sel === el.z ? ' pt-sel' : ''}`;
    const tag = m === 'ok' ? `<i class="pt-tag" aria-hidden="true">&#10003;</i>` : m === 'no' ? `<i class="pt-tag" aria-hidden="true">&#10007;</i>` : '';
    const label = t('pt.cellLabel', { name: el.n, z: el.z }) + (m === 'ok' ? `, ${t('pt.tagRight')}` : m === 'no' ? `, ${t('pt.tagYours')}` : '');
    const off = !ready || done ? ' disabled' : '';
    return `<button type="button" class="${cls}" style="${pos}" data-act="${act}" data-z="${el.z}" aria-label="${esc(label)}"${sel === el.z ? ' aria-pressed="true"' : act === 'info' ? ' aria-pressed="false"' : ''}${off}><small>${el.z}</small><b translate="no">${esc(el.s)}</b>${tag}</button>`;
  }).join('');
  const rowLab = p => `<span class="pt-flab" style="grid-row:${p + 3};grid-column:1 / span 2">${esc(t('pt.fRow', { p }))}</span>`;
  return `<div class="pt-scroll" tabindex="0" role="group" aria-label="${esc(t('pt.tableLabel'))}"><div class="pt-grid">${cells}${rowLab(6)}${rowLab(7)}</div></div>`;
}
