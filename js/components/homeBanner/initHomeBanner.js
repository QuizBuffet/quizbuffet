// Turns the home banner slot into a slider: dots (real buttons), left and right arrow keys,
// auto-advance every 6 seconds. Swiping is the track's own scroll-snap. The auto-advance waits
// while the pointer or the focus is on the slot and stops for good once the visitor touches it
// or picks a slide. With prefers-reduced-motion there is no auto-advance and no slide animation.
import { t } from '../../i18n/t.js';
import { revealDatedSlides } from './revealDatedSlides.js';

const EVERY_MS = 6000;
let timer = null;

export function initHomeBanner() {
  clearInterval(timer);
  timer = null;
  const root = document.getElementById('home-banner');
  if (!root) return;
  revealDatedSlides(root);
  // The slide art only animates while the slot is on screen (css: .hb.is-away pauses it).
  if (!root.dataset.watched && 'IntersectionObserver' in window) {
    root.dataset.watched = '1';
    new IntersectionObserver(entries => root.classList.toggle('is-away', !entries[entries.length - 1].isIntersecting)).observe(root);
  }
  const track = root.querySelector('.hb-track');
  const dots = root.querySelector('.hb-dots');
  const slides = [...track.children].filter(s => !s.hidden);
  // low-data: Save-Data or a 2g connection (head script), so no auto-advance either.
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('low-data');
  let current = 0;
  let waiting = false;
  let settle = null;

  const mark = i => {
    current = i;
    slides.forEach((s, n) => s.classList.toggle('is-current', n === i));
    [...dots.children].forEach((d, n) => d.setAttribute('aria-current', String(n === i)));
  };
  const go = i => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: n * track.clientWidth, behavior: still ? 'auto' : 'smooth' });
    mark(n);
  };
  const stop = () => { clearInterval(timer); timer = null; };

  dots.innerHTML = slides.map((s, n) => {
    const label = t('home.banner.goTo', { n: n + 1, total: slides.length, title: s.querySelector('.hb-title')?.textContent || '' });
    return `<button type="button" class="hb-dot" aria-label="${label.replace(/"/g, '&quot;')}"></button>`;
  }).join('');
  dots.hidden = slides.length < 2;
  mark(Math.min(slides.length - 1, Math.round(track.scrollLeft / (track.clientWidth || 1))));
  if (slides.length < 2 || root.dataset.wired) return;
  root.dataset.wired = '1';

  dots.addEventListener('click', e => {
    const n = [...dots.children].indexOf(e.target.closest('.hb-dot'));
    if (n < 0) return;
    stop();
    go(n);
  });
  root.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    stop();
    const onSlide = document.activeElement?.classList.contains('hb-slide');
    go(current + (e.key === 'ArrowRight' ? 1 : -1));
    if (onSlide) slides[current].focus({ preventScroll: true });
  });
  // A swipe, or a Tab onto a slide that is off to the side, moves the track by itself.
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => mark(Math.min(slides.length - 1, Math.round(track.scrollLeft / (track.clientWidth || 1)))), 120);
  }, { passive: true });
  root.addEventListener('mouseenter', () => { waiting = true; });
  root.addEventListener('mouseleave', () => { waiting = false; });
  root.addEventListener('focusin', () => { waiting = true; });
  root.addEventListener('focusout', () => { waiting = false; });
  root.addEventListener('touchstart', stop, { passive: true });

  if (still) return;
  timer = setInterval(() => {
    if (!root.isConnected) return stop();
    if (!waiting && !document.hidden && !root.classList.contains('is-away')) go(current + 1);
  }, EVERY_MS);
}
