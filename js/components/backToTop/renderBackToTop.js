// Floating back-to-top button and its go-to-bottom twin. They appear after the user scrolls past a threshold,
// pulses gently to attract attention, and animates the arrow on hover.
//
// Uses IntersectionObserver on a sentinel placed at the top of the page so we
// never read scrollY (which forces synchronous layout on the main thread).
import { t } from '../../i18n/t.js';

const SHOW_AT = 600; // px scroll before button appears

export function renderBackToTop() {
  // Already on the page: only refresh the labels (the UI language may have changed).
  if (document.getElementById('back-to-top')) {
    [['back-to-top', 'nav.backToTop'], ['go-to-bottom', 'nav.goToBottom']].forEach(([id, key]) => {
      const btn = document.getElementById(id);
      if (btn) { btn.setAttribute('aria-label', t(key)); btn.title = t(key); }
    });
    return;
  }

  // Up button and its twin: same look, the down one sits to its left and jumps to the page end.
  const btns = [
    { id: 'back-to-top', cls: 'back-to-top', label: t('nav.backToTop'), path: 'M12 5l-7 7 1.4 1.4L11 8.8V20h2V8.8l4.6 4.6L19 12z', top: () => 0 },
    { id: 'go-to-bottom', cls: 'back-to-top btt-down', label: t('nav.goToBottom'), path: 'M12 19l7-7-1.4-1.4L13 15.2V4h-2v11.2l-4.6-4.6L5 12z', top: () => document.documentElement.scrollHeight },
  ].map(({ id, cls, label, path, top }) => {
    const btn = document.createElement('button');
    btn.id = id;
    btn.className = cls;
    btn.type = 'button';
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.innerHTML = `
    <svg class="btt-arrow" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="${path}" fill="currentColor"/>
    </svg>`;
    btn.addEventListener('click', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: top(), behavior: reduce ? 'auto' : 'smooth' });
    });
    document.body.appendChild(btn);
    return btn;
  });

  // Sentinel sits at the top of the page; when it scrolls out of view (past
  // SHOW_AT pixels of scroll), the button reveals. No scroll listener, no
  // scrollY reads → zero forced reflow.
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = `position:absolute;top:${SHOW_AT}px;left:0;width:1px;height:1px;pointer-events:none`;
  document.body.appendChild(sentinel);

  const io = new IntersectionObserver(
    ([entry]) => btns.forEach(b => b.classList.toggle('btt-visible', !entry.isIntersecting)),
    { rootMargin: '0px', threshold: 0 }
  );
  io.observe(sentinel);
}
