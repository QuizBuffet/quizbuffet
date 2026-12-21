// One document listener (installed once) for every "Why?" link: sends why_click, then the
// link navigates as a normal in-app link (the SPA link handler routes it).
import { injectWhyCss } from './injectWhyCss.js';
import { trackEvent } from '../../analytics/trackEvent.js';

let bound = false;

export function bindWhyLink() {
  if (bound) return;
  bound = true;
  injectWhyCss();
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a.why-a');
    if (!a) return;
    const qid = a.dataset.why;
    trackEvent('why_click', {
      cert: qid.slice(0, qid.indexOf('/')),
      domain: qid.slice(qid.indexOf('/') + 1, qid.lastIndexOf('#')),
      question_id: qid,
    });
  });
}
