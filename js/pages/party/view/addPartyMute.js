// Puts the sound toggle in the game bar before Exit and unlocks audio on the first tap or key
// press inside the game (browsers only play sound after a gesture).
import { toggleSound } from '../../../utils/soundPref.js';
import { partyMuteHtml } from './partyMuteHtml.js';
import { unlockPartySound } from './partySound.js';

export function addPartyMute(gs) {
  const draw = () => {
    gs.bar.querySelector('.party-mute')?.remove();
    gs.bar.querySelector('.gs-exit').insertAdjacentHTML('beforebegin', partyMuteHtml());
    gs.bar.querySelector('.party-mute').addEventListener('click', () => { toggleSound(); unlockPartySound(); draw(); gs.bar.querySelector('.party-mute').focus(); });
  };
  draw();
  const main = gs.bar.parentElement;
  const unlock = () => unlockPartySound();
  main.addEventListener('pointerdown', unlock, { passive: true });
  main.addEventListener('keydown', unlock);
}
