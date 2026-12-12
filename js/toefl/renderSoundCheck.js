// Opens Listening and Speaking: a short spoken sound check, and for Speaking a microphone check.
// The tap here also unlocks speech on phones that only allow it after a user gesture.
import { speechReady } from './speechReady.js';
import { speakScript } from './speakScript.js';
import { getMic } from './getMic.js';

export function renderSoundCheck(ctx, name, scr, el) {
  const speaking = name === 'speaking';
  el.innerHTML = `
    <p class="toefl-kind">Before you start</p>
    <p class="toefl-help">${speaking
      ? 'Each speaking item plays once and then records your answer. Recordings stay in this browser and are never uploaded; you can play them back in the review. A refresh clears them.'
      : 'Each recording plays once, read by your browser\'s built-in voice. Turn your sound on and check that your phone is not on silent.'}</p>
    <button type="button" class="toefl-btn toefl-btn-main toefl-check">${speaking ? 'Check sound and microphone' : 'Play a sound check'}</button>
    <div class="toefl-check-out" aria-live="polite"></div>`;
  const out = el.querySelector('.toefl-check-out');
  speechReady().then(ok => {
    if (!ok && el.isConnected) out.innerHTML = '<p class="toefl-note">Your browser has no speech voice. Scripts and prompts will be shown as text instead, so you can still take this section.</p>';
  });
  el.querySelector('.toefl-check').addEventListener('click', () => {
    const lines = [];
    if ('speechSynthesis' in window) {
      speakScript([{ speaker: 'A', text: 'This is a sound check. If you can hear this voice, you are ready.' }], { A: 'female' }, () => el.isConnected);
      lines.push('<p class="toefl-status">If you heard a voice, tap Next. If not, turn the volume up and try again.</p>');
    }
    out.innerHTML = lines.join('');
    if (!speaking) return;
    getMic().then(stream => {
      if (!el.isConnected) return;
      out.insertAdjacentHTML('beforeend', stream
        ? '<p class="toefl-status">Microphone ready.</p>'
        : '<p class="toefl-note">The microphone is blocked or missing. You can still do every speaking item: the prompts, timers, and model answers all work, but nothing is recorded. To record, allow the microphone in your browser settings and refresh.</p>');
    });
  });
}
