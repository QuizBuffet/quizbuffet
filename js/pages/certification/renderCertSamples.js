// "Sample questions" on the cert page (#cert-samples): the static sample questions (with their
// Show answer <details>) moved into the SPA view, so visitors and Google's rendered page get the
// same questions as the static HTML. On a direct landing the nodes are moved out of the hidden
// #seo-static (one copy, same ids); after an in-app navigation they are read from this cert's own
// page. All of them stay in the DOM; stepSamples turns the card into a one-at-a-time stepper.
// Returns the question nodes (or []) so the Flashcards preview can show one of them.
import { takeStaticSamples } from './takeStaticSamples.js';
import { stepSamples } from './stepSamples.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function renderCertSamples(cert) {
  const el = document.getElementById('cert-samples');
  if (!el) return Promise.resolve([]);
  const nodes = takeStaticSamples(document, cert.slug);
  if (nodes.length) return Promise.resolve(place(el, cert, nodes));
  return fetch(`/${cert.slug}/`)
    .then(res => (res.ok ? res.text() : ''))
    .then(html => (html ? takeStaticSamples(new DOMParser().parseFromString(html, 'text/html'), cert.slug) : []))
    .then(found => (found.length && el.isConnected ? place(el, cert, found.map(n => document.adoptNode(n))) : []))
    // Offline or blocked: the section is simply left out.
    .catch(() => []);
}

function place(el, cert, nodes) {
  const [h2, ...rest] = nodes;
  const intro = rest.find(n => n.tagName === 'P');
  const qs = rest.filter(n => n.classList?.contains('seo-cq'));
  h2.className = 'cp-title';
  h2.insertAdjacentHTML('afterbegin', '<span class="cp-num" aria-hidden="true"></span>');
  const sec = document.createElement('section');
  sec.className = 'cp-sec cp-samples';
  const head = document.createElement('div');
  head.className = 'cp-head';
  head.append(h2);
  // The static intro says to open Show answer; the stepper checks on a tap instead.
  if (intro) { intro.className = 'cp-note'; intro.textContent = t('cert.samplesNote', { count: qs.length, n: fmtNum(qs.length) }); head.append(intro); }
  const card = document.createElement('div');
  card.className = 'cp-cq-card';
  card.append(...qs);
  sec.append(head, card);
  el.replaceChildren(sec);
  stepSamples(card, cert);
  return qs;
}
