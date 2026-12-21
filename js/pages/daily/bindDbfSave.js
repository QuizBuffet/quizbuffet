// Wires "Save this question" exactly like the practice star (mountStarButton.js): toggles the
// question in its own domain's starred list and sends question_starred.
import { toggleStar } from '../../storage/toggleStar.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { starRef } from '../../components/starred/starRef.js';
import { starIcon } from '../../components/starred/starIcon.js';
import { t } from '../../i18n/t.js';

export function bindDbfSave(q) {
  const btn = document.getElementById('dbf-save');
  const { cert, domain, key } = starRef(q);
  if (!btn || !cert) return;
  btn.addEventListener('click', () => {
    const on = toggleStar(cert, key);
    btn.setAttribute('aria-pressed', String(on));
    btn.innerHTML = `${starIcon(on)}<span>${t(on ? 'daily.savedStar' : 'daily.save')}</span>`;
    trackEvent('question_starred', { cert, domain, question_id: `${cert}/${domain}#${q.id}`, starred: on });
  });
}
