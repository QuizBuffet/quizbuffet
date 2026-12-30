// One octave of piano keys, C to B (any C counts as C, so one octave answers every note). White
// keys carry their names; black keys from step 13 on, when sharps and flats are asked. After an
// answer the right key is lit gold with a check and a wrong pick is marked with a cross.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { keyName } from './keyName.js';

const WHITES = [0, 2, 4, 5, 7, 9, 11];
const BLACKS = [[1, 1], [3, 2], [6, 4], [8, 5], [10, 6]];
const CHECK = '<svg class="pn-mark" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg class="pn-mark" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';

export function keyboardHtml(stepN, last, rightPc, ready = true) {
  const blackLabels = stepN >= 13, both = stepN >= 15;
  const key = (pc, cls, style = '') => {
    const name = keyName(pc, both);
    const mark = last ? (pc === rightPc ? CHECK : pc === last.pick ? CROSS : '') : '';
    const state = last ? (pc === rightPc ? ' pn-k-right' : pc === last.pick ? ' pn-k-wrong' : '') : '';
    const extra = last ? (pc === rightPc ? `, ${t('pn.keyRight')}` : pc === last.pick ? `, ${t('pn.keyPick')}` : '') : '';
    const label = cls === 'pn-w' || blackLabels ? `<span class="pn-kl">${esc(name)}</span>` : '';
    return `<button type="button" class="pn-k ${cls}${state}"${style} data-pc="${pc}" aria-label="${esc(name + extra)}"${last || !ready ? ' disabled' : ''}>${mark}${label}</button>`;
  };
  return `<div class="pn-kb${both ? ' pn-kb-both' : ''}" role="group" aria-label="${esc(t('pn.keyboard'))}">${WHITES.map(pc => key(pc, 'pn-w')).join('')}${BLACKS.map(([pc, after]) => key(pc, 'pn-b', ` style="left:calc(${after} * 100% / 7 - 6.5%)"`)).join('')}</div>`;
}
