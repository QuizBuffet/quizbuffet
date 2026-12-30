// The badges row: every badge in MM.BADGES, earned ones filled (with the word "Earned" for screen
// readers), the others outlined with how to get them.
import { t } from '../../i18n/t.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';

export function badgesHtml(bd) {
  const n = MM.BADGES.filter(id => bd[id]).length;
  return `<section class="mm-badges" aria-labelledby="mm-badges-h">
        <h3 id="mm-badges-h" class="mm-kick">${esc(t('mm.badgesTitle'))} <span>${esc(t('mm.badgesCount', { n, total: MM.BADGES.length }))}</span></h3>
        <ul>${MM.BADGES.map(id => `<li class="${bd[id] ? 'mm-got' : ''}"><b>${esc(t(`mm.badge.${id}`))}</b><span>${esc(bd[id] ? t('mm.badgeGot') : t(`mm.badge.${id}.how`))}</span></li>`).join('')}</ul>
      </section>`;
}
