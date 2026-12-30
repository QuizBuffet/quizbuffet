// One plate as a figure: our cleaned copy (labels removed) and any marks over it. marks:
// [{ x, y, kind: 'ask' | 'right' | 'wrong' | 'dot', label }], x and y as shares of the plate.
// The browser game and the build's sample questions both draw it.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function figHtml(plate, marks = [], { lazy = false, tap = false } = {}) {
  const alt = t('an.figAlt', { plate: t(`an.plate.${plate.id}`) });
  const dots = marks.map(m => `<span class="an-mark an-${m.kind}" style="left:${(m.x * 100).toFixed(2)}%;top:${(m.y * 100).toFixed(2)}%"${m.label ? '' : ' aria-hidden="true"'}>${m.label ? `<span class="an-tag${m.x > 0.5 ? ' an-tag-l' : ''}">${esc(m.label)}</span>` : ''}</span>`).join('');
  return `<div class="an-fig${tap ? ' an-tapme' : ''}" style="aspect-ratio:${plate.w} / ${plate.h}" data-w="${plate.w}" data-h="${plate.h}"><img src="/icons/anatomy/${plate.id}.webp" alt="${esc(alt)}" width="${plate.w}" height="${plate.h}"${lazy ? ' loading="lazy"' : ''} draggable="false">${dots}</div>`;
}
