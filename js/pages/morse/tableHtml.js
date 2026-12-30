// The whole code as a table for the static page: letters, figures, then the punctuation marks
// with their names (from MORSE, the same table the game plays).
import { t } from '../../i18n/t.js';
import { MORSE } from '../../data/morse.js';
import { esc } from '../mentalMath/esc.js';
import { codeHtml } from './codeHtml.js';

const cell = (sign, code, name) => `<li><b>${esc(sign)}</b>${codeHtml(code)}<span class="mc-plain" aria-hidden="true">${esc(code)}</span>${name ? `<span class="mc-pname">${esc(name)}</span>` : ''}</li>`;

export function tableHtml() {
  const keys = Object.keys(MORSE.CODE);
  const letters = keys.filter(k => /[A-Z]/.test(k)).sort().map(k => cell(k, MORSE.CODE[k])).join('');
  const figures = [...'1234567890'].map(k => cell(k, MORSE.CODE[k])).join('');
  const punct = MORSE.PUNCT.map(([s, c, n]) => cell(s, c, t(`mc.p.${n}`))).join('');
  return `<h3>${esc(t('mc.kind.letters'))}</h3><ul class="mc-table">${letters}</ul>
        <h3>${esc(t('mc.kind.figures'))}</h3><ul class="mc-table">${figures}</ul>
        <h3>${esc(t('mc.kind.punct'))}</h3><ul class="mc-table mc-table-p">${punct}</ul>`;
}
