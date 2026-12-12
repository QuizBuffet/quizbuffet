// Listening items: tap Play, the browser voice reads the script once, then the questions appear.
// Without a speech voice the script is shown as text instead. A refresh after playing shows the
// questions without replaying (the audio plays once, as on the real test).
import { esc } from './esc.js';
import { TASK_LABELS } from './config.js';
import { speechReady } from './speechReady.js';
import { speakScript } from './speakScript.js';
import { scriptHTML } from './scriptHTML.js';
import { renderMcqList } from './renderMcqList.js';

export function renderListening(ctx, name, scr, el) {
  const t = scr.task, st = ctx.state.sections[name];
  const qs = t.type === 'choose-response'
    ? [{ id: t.id, text: 'Choose the best response.', options: t.options }]
    : t.questions;
  el.innerHTML = `
    <p class="toefl-kind">${TASK_LABELS[t.type]}${t.setting ? ` · ${esc(t.setting)}` : ''}</p>
    <div class="toefl-audio"></div>
    <div class="toefl-qs"></div>`;
  const audioEl = el.querySelector('.toefl-audio');
  const showQs = () => renderMcqList(el.querySelector('.toefl-qs'), qs, st, ctx.save);
  speechReady().then(ok => {
    if (!el.isConnected) return;
    if (!ok) {
      audioEl.innerHTML = `<p class="toefl-note">Your browser has no speech voice, so the script is shown as text. Read it once, then answer.</p>${scriptHTML(t)}`;
      return showQs();
    }
    if (st.played[t.id]) {
      audioEl.innerHTML = '<p class="toefl-status">The audio has played. Answer below.</p>';
      return showQs();
    }
    audioEl.innerHTML = `<p class="toefl-help">The audio plays once. Tap Play when you are ready.</p>
      <button type="button" class="toefl-btn toefl-btn-main toefl-play">Play</button>`;
    audioEl.querySelector('.toefl-play').addEventListener('click', () => {
      st.played[t.id] = true;
      ctx.save();
      audioEl.innerHTML = '<p class="toefl-status" aria-live="polite">Playing. Listen carefully.</p>';
      speakScript(t.audio, t.voices, () => el.isConnected).then(() => {
        if (!el.isConnected) return;
        audioEl.innerHTML = '<p class="toefl-status">The audio has played. Answer below.</p>';
        showQs();
      });
    });
  });
}
