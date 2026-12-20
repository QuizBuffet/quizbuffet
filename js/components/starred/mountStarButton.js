// The star toggle on a practice question, placed before the flag button in the question header.
// A tap stars or unstars the question for its own domain (qb_star_<cert>, see getStarred.js)
// and sends question_starred.
import { getStarred } from '../../storage/getStarred.js';
import { toggleStar } from '../../storage/toggleStar.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { t } from '../../i18n/t.js';
import { starRef } from './starRef.js';
import { starIcon } from './starIcon.js';
import { injectStarCss } from './injectStarCss.js';

export function mountStarButton(q, sessionKey) {
  const flag = document.getElementById('flag-btn');
  if (!flag || !q) return;
  injectStarCss();
  const { cert, domain, key } = starRef(q, sessionKey);
  if (!cert) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'star-btn';
  const draw = on => {
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? t('star.remove') : t('star.add'));
    btn.title = on ? t('star.remove') : t('star.add');
    btn.innerHTML = starIcon(on);
  };
  draw(getStarred(cert).includes(key));
  btn.addEventListener('click', () => {
    const on = toggleStar(cert, key);
    draw(on);
    trackEvent('question_starred', { cert, domain, question_id: `${cert}/${domain}#${q.id}`, starred: on });
  });
  flag.before(btn);
}
