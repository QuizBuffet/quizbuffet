// A lesson to learn (full screen): the book's notes for it, then every item drawn stroke by
// stroke in the book's direction (start dot, arrowhead at the stop; still pictures with reduced
// motion), its name, a line on its form and any note from the book. Practice starts the lesson's
// round; Draw again replays the drawing.
import { t } from '../../i18n/t.js';
import { SH } from '../../data/shorthand.js';
import { esc } from '../mentalMath/esc.js';
import { strokeSvg } from './strokeSvg.js';
import { itemName } from './itemName.js';
import { itemLook } from './itemLook.js';

const NOTES = { g: 'g', h: 'h', ch: 'ch', sh: 'sh', 'w:the': 'the' };

export function learnHtml(unitId) {
  const u = SH.UNITS.find(x => x.id === unitId);
  const cards = u.items.map(id => {
    const brief = id.startsWith('w:');
    const note = NOTES[id] ? `<p class="sh-note">${esc(t(`sh.note.${NOTES[id]}`))}</p>` : '';
    return `<li class="sh-card">${strokeSvg(id, { anim: true, guide: true })}<p class="sh-name"${brief ? ' lang="en"' : ''}>${esc(itemName(id))}</p><p class="sh-look">${esc(itemLook(id))}</p>${note}</li>`;
  }).join('');
  return `
      <div class="mm-run sh-run sh-learn">
        <p class="mm-lab">${esc(t('sh.learnFor', { n: u.book }))}</p>
        <h2 class="mm-h sh-h">${esc(t(`sh.unit.${u.id}`))}</h2>
        <p class="sh-intro">${esc(t(`sh.intro.${u.id}`))}</p>
        <p class="sh-how">${esc(t('sh.direction'))}</p>
        <ul class="sh-cards">${cards}</ul>
        <div class="sh-foot">
          <button type="button" class="mm-btn" data-act="replay">${esc(t('sh.replay'))}</button>
          <button type="button" class="mm-btn mm-btn-gold" data-act="practice" data-unit="${u.id}">${esc(t('sh.practice'))}</button>
        </div>
      </div>`;
}
