// Featured carousel: a random sample of live certs each visit so every cert gets airtime over time.
// Slides are all rendered up front and cross-faded by class, so nothing below the card ever shifts.
import { loadCounts } from '../../data/counts/loadCounts.js';
import { featuredSlideHtml } from './featuredSlideHtml.js';

const FEATURED_COUNT = 8;
const ROTATE_MS = 6000;
let timer = null;

export function renderFeatured(_legacy, allCerts) {
  const el = document.getElementById('featured');
  if (!el) return;
  const all = Array.isArray(allCerts) ? allCerts : [];
  if (!all.length) { el.innerHTML = ''; return; }
  const certs = [...all].sort(() => Math.random() - 0.5).slice(0, FEATURED_COUNT);

  el.innerHTML = `
    <section class="fc" aria-roledescription="carousel" aria-label="Featured certifications">
      <div class="fc-stage">${certs.map((c, i) => featuredSlideHtml(c, i === 0)).join('')}</div>
      <div class="fc-bar">
        <button class="fc-nav" data-step="-1" aria-label="Previous certification">‹</button>
        <div class="fc-dots">${certs.map((c, i) => `<button class="fc-dot${i === 0 ? ' is-on' : ''}" data-go="${i}" aria-label="Show ${c.name}"></button>`).join('')}</div>
        <button class="fc-nav" data-step="1" aria-label="Next certification">›</button>
      </div>
    </section>`;

  const slides = [...el.querySelectorAll('.fc-slide')];
  const dots = [...el.querySelectorAll('.fc-dot')];
  let idx = 0;
  const show = i => {
    idx = (i + certs.length) % certs.length;
    slides.forEach((s, n) => s.classList.toggle('is-on', n === idx));
    dots.forEach((d, n) => d.classList.toggle('is-on', n === idx));
  };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const start = () => { stop(); timer = setInterval(() => show(idx + 1), ROTATE_MS); };

  el.querySelector('.fc-bar').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    show(b.dataset.go !== undefined ? +b.dataset.go : idx + +b.dataset.step);
    start();
  });
  el.onmouseenter = stop;
  el.onmouseleave = start;
  el.addEventListener('focusin', stop);
  el.addEventListener('focusout', start);

  loadCounts().then(c => {
    const per = (c && c.perCert) || {};
    el.querySelectorAll('[data-count]').forEach(s => { s.textContent = (per[s.dataset.count] || 0).toLocaleString(); });
  });
  start();
}
