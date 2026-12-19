// Touch swipe on a flipped card: the card follows the finger; let go past FLASH.SWIPE_PX to the
// right for Knew it, to the left for Didn't know, or short of it to snap back. Mouse drags are
// left alone (text selection for copying). A drag marks the card so its click does not flip it.
import { FLASH } from '../../../data/flashcards.js';
import { t } from '../../../i18n/t.js';

export function bindFlashSwipe(drag, card, isFlipped, grade) {
  const badge = drag.querySelector('.flc-badge');
  let start = null;
  let dx = 0;
  const reset = () => {
    start = null;
    drag.style.transform = '';
    drag.classList.remove('flc-dragging');
    badge.textContent = '';
    badge.className = 'flc-badge';
  };
  drag.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' || !isFlipped()) return;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    dx = 0;
  });
  drag.addEventListener('pointermove', e => {
    if (!start || e.pointerId !== start.id) return;
    dx = e.clientX - start.x;
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return;
    if (!drag.classList.contains('flc-dragging')) {
      drag.classList.add('flc-dragging');
      try { drag.setPointerCapture(e.pointerId); } catch (_) {}
    }
    card.dataset.dragged = '1';
    drag.style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`;
    const far = Math.abs(dx) >= FLASH.SWIPE_PX;
    badge.textContent = far ? t(dx > 0 ? 'flash.knew' : 'flash.didnt') : '';
    badge.className = `flc-badge${far ? (dx > 0 ? ' flc-badge-yes' : ' flc-badge-no') : ''}`;
  });
  const end = e => {
    if (!start || e.pointerId !== start.id) return;
    const go = drag.classList.contains('flc-dragging') && Math.abs(dx) >= FLASH.SWIPE_PX;
    const knew = dx > 0;
    reset();
    if (go) grade(knew);
    else setTimeout(() => { delete card.dataset.dragged; }, 0);
  };
  drag.addEventListener('pointerup', end);
  drag.addEventListener('pointercancel', e => { if (start && e.pointerId === start.id) { reset(); delete card.dataset.dragged; } });
}
