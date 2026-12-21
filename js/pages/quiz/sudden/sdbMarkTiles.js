// Marks the answered tiles in icons and words, not colour alone: the right answer gets a check
// and "Right answer", a wrong pick a cross and "Your pick"; every tile is then disabled.
import { t } from '../../../i18n/t.js';
import { CHECK, CROSS } from './sdbIcons.js';

export function sdbMarkTiles(q, chosen) {
  document.querySelectorAll('.sdb-tile').forEach(b => {
    b.disabled = true;
    const tag = b.querySelector('.sdb-tag');
    if (b.dataset.id === q.correct) { b.classList.add('sdb-right'); tag.innerHTML = `${CHECK}${t('sd.rightTag')}`; }
    else if (b.dataset.id === chosen) { b.classList.add('sdb-wrong'); tag.innerHTML = `${CROSS}${t('sd.pickTag')}`; }
  });
}
