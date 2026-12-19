// Turns the home jumbotron (jumbotronHtml.js) into real tabs: role tablist/tab/tabpanel, one slide
// shown, left/right/Home/End on the tabs, swipe on the slides. It rotates every 6 s: the clock is
// the CSS fill of the selected tab's .jb-timer, so hover, focus inside, Pause and being off screen
// (is-away) all hold it with animation-play-state, and its animationend moves to the next slide.
// Pause holds every motion (rotation, ticker, demos); picking a tab, an arrow key or a swipe only
// stops the rotation. Either way the button then reads Play, which starts everything again.
// With prefers-reduced-motion nothing rotates or moves and the Pause button is not shown.
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { loadCounts } from '../../data/counts/loadCounts.js';
import { jumboTickerHtml } from './jumboTickerHtml.js';

export function initJumbotron() {
  const root = document.getElementById('home-jumbo');
  if (!root || root.dataset.wired) return;
  root.dataset.wired = '1';
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const list = root.querySelector('.jb-tabs');
  const tabs = [...list.querySelectorAll('.jb-tab')];
  const slides = tabs.map(b => document.getElementById(`jb-${b.dataset.slide}`));
  const pause = root.querySelector('.jb-pause');
  let current = 0;

  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', t('jumbo.tabs'));
  tabs.forEach((b, i) => {
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', slides[i].id);
    slides[i].setAttribute('role', 'tabpanel');
    slides[i].setAttribute('aria-labelledby', b.id);
  });

  // is-paused: Pause pressed, every motion holds. is-stopped: no rotation (Pause, or a slide picked).
  const label = () => { pause.querySelector('.jb-pause-txt').textContent = t(root.classList.contains('is-stopped') ? 'jumbo.play' : 'jumbo.pause'); };
  const setPaused = on => { root.classList.toggle('is-paused', on); root.classList.toggle('is-stopped', on); label(); };
  const show = (i, focus) => {
    current = (i + tabs.length) % tabs.length;
    tabs.forEach((b, n) => {
      b.setAttribute('aria-selected', String(n === current));
      b.tabIndex = n === current ? 0 : -1;
      slides[n].hidden = n !== current;
    });
    const tab = tabs[current];
    list.scrollTo?.({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'auto' });
    if (focus) tab.focus();
  };
  const take = (i, focus) => { root.classList.add('is-stopped'); label(); show(i, focus); };

  // The box height comes from the CSS (and the inline <style> of index.html), sized for the
  // English slides. A longer language or an odd width only ever grows it to the tallest slide,
  // once here and on a width change, so a rotation never moves the page below.
  const fit = () => {
    root.style.height = '';
    const set = root.offsetHeight;
    const shown = slides.map(s => s.hidden);
    root.style.height = 'auto';
    const need = Math.max(...slides.map(s => { slides.forEach(x => { x.hidden = x !== s; }); return root.offsetHeight; }));
    slides.forEach((s, n) => { s.hidden = shown[n]; });
    root.style.height = need > set ? `${need}px` : '';
  };
  root.classList.add('is-live');
  show(0);
  fit();
  let lastW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lastW && root.isConnected) { lastW = innerWidth; fit(); } });
  if (still) pause.hidden = true;
  else setPaused(false);

  pause.addEventListener('click', () => setPaused(!root.classList.contains('is-stopped')));
  list.addEventListener('click', e => {
    const n = tabs.indexOf(e.target.closest('.jb-tab'));
    if (n >= 0) take(n);
  });
  list.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) take(current + step, true);
    else if (e.key === 'Home') take(0, true);
    else if (e.key === 'End') take(tabs.length - 1, true);
    else return;
    e.preventDefault();
  });
  root.addEventListener('animationend', e => {
    if (!e.target.classList.contains('jb-timer') || root.classList.contains('is-stopped')) return;
    show(current + 1);
  });

  let x0 = null, y0 = 0;
  const track = root.querySelector('.jb-track');
  track.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  track.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) take(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  track.addEventListener('click', e => {
    const a = e.target.closest('a[data-mode]');
    if (!a) return;
    trackEvent('jumbotron_click', { mode: a.dataset.mode });
    if (a.dataset.mode !== 'pick') return;
    // A bare #hash would fire popstate and redraw the page (js/app.js), so scroll by hand.
    e.preventDefault();
    const target = document.getElementById('cert-list')?.previousElementSibling?.previousElementSibling || document.getElementById('cert-list');
    target?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => root.classList.toggle('is-away', !es[es.length - 1].isIntersecting)).observe(root);
    // html.jb-band while the jumbotron or the hero's own search box fills the bottom strip of the
    // screen, where the fixed quick-search bar sits: the CSS fades that bar out so it never covers
    // the tabs, the buttons or the search box it repeats.
    const under = new Set();
    const band = new IntersectionObserver(es => {
      es.forEach(e => (e.isIntersecting ? under.add(e.target) : under.delete(e.target)));
      document.documentElement.classList.toggle('jb-band', [...under].some(el => el.isConnected));
    }, { rootMargin: '-88% 0px 0px 0px' });
    [root, document.getElementById('hero-search-form')].forEach(el => el && band.observe(el));
  }
  loadCounts().then(c => {
    if (!c || !root.isConnected) return;
    const ticker = root.querySelector('.jb-ticker');
    const html = jumboTickerHtml(c.total || 0, c.liveCerts || 0);
    if (ticker.innerHTML !== html) ticker.innerHTML = html;
  });
}
