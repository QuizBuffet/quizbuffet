// "Leave the game?" asked inside the game frame with a native modal <dialog> (focus trapped,
// Escape cancels). Resolves true for Leave, false for Keep playing or Escape. Key presses stay
// inside the dialog, so the quiz shortcuts (a-d, Enter) and the frame's Escape never see them.
import { t } from '../../i18n/t.js';

export function confirmGameExit(host, message) {
  return new Promise(resolve => {
    const dlg = document.createElement('dialog');
    dlg.className = 'gs-dialog';
    dlg.innerHTML = `<p id="gs-dialog-msg"></p>
      <div class="gs-dialog-btns">
        <button type="button" class="gs-stay" autofocus>${t('game.stay')}</button>
        <button type="button" class="gs-leave">${t('game.leave')}</button>
      </div>`;
    dlg.setAttribute('aria-labelledby', 'gs-dialog-msg');
    dlg.querySelector('p').textContent = message;
    const done = ok => { dlg.close(); dlg.remove(); resolve(ok); };
    dlg.addEventListener('keydown', e => e.stopPropagation());
    dlg.addEventListener('cancel', e => { e.preventDefault(); done(false); });
    dlg.querySelector('.gs-stay').addEventListener('click', () => done(false));
    dlg.querySelector('.gs-leave').addEventListener('click', () => done(true));
    host.appendChild(dlg);
    dlg.showModal();
  });
}
