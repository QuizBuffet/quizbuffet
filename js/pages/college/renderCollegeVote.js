// The College page vote: one tap on a flavor sends college_interest { flavor } to GA4 and is
// remembered in localStorage.qb_college_vote, so a return visit shows the thanks line instead.
// "Change my choice" shows the buttons again; a new tap sends one more event. No typed text.
import { trackEvent } from '../../analytics/trackEvent.js';

const KEY = 'qb_college_vote';

export function renderCollegeVote(box) {
  const buttons = [...box.querySelectorAll('.col-flavor')];
  const nameOf = slug => buttons.find(b => b.dataset.flavor === slug)?.textContent || '';
  const thanks = document.createElement('p');
  thanks.className = 'col-thanks';
  thanks.setAttribute('role', 'status');
  box.after(thanks);

  const show = slug => {
    const done = !!nameOf(slug);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.flavor === slug)));
    box.hidden = done;
    thanks.hidden = !done;
    if (!done) { thanks.textContent = ''; return; }
    thanks.textContent = `${box.dataset.thanks.replace('{name}', nameOf(slug))} `;
    const change = document.createElement('button');
    change.type = 'button';
    change.className = 'col-change';
    change.textContent = box.dataset.change;
    change.addEventListener('click', () => { box.hidden = false; thanks.hidden = true; buttons.find(b => b.dataset.flavor === slug)?.focus(); });
    thanks.append(change);
  };

  buttons.forEach(b => b.addEventListener('click', () => {
    const flavor = b.dataset.flavor;
    trackEvent('college_interest', { flavor });
    try { localStorage.setItem(KEY, flavor); } catch {}
    show(flavor);
    thanks.querySelector('.col-change')?.focus();
  }));

  let saved = '';
  try { saved = localStorage.getItem(KEY) || ''; } catch {}
  show(saved);
}
