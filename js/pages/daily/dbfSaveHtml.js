// "Save this question": the site's star (My starred, qb_star_<cert>), drawn in the paper's look.
import { getStarred } from '../../storage/getStarred.js';
import { starRef } from '../../components/starred/starRef.js';
import { starIcon } from '../../components/starred/starIcon.js';
import { t } from '../../i18n/t.js';

export function dbfSaveHtml(q) {
  const { cert, key } = starRef(q);
  const on = !!cert && getStarred(cert).includes(key);
  return `<button type="button" class="dbf-save" id="dbf-save" aria-pressed="${on}">${starIcon(on)}<span>${t(on ? 'daily.savedStar' : 'daily.save')}</span></button>`;
}
