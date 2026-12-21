// Teacher quiz tile art: a grid of plain coloured seats (no names or initials: nobody is in the
// class yet) and a neutral title, "Your class" over "Share one link". Decorative.
import { t } from '../../../i18n/t.js';

const SEATS = ['y', 'w', 'k', 'y', 'w', 'k', 'y', 'w'];

export function wsArtTeacher() {
  const seats = SEATS.map(c => `<i class="${c}"></i>`).join('');
  return `<span class="ws-art ws-art-teach" aria-hidden="true"><span class="ws-seats">${seats}</span>
    <span class="ws-teach-big"><b>${t('cert.waysClass')}</b><small>${t('cert.waysOneLink')}</small></span></span>`;
}
