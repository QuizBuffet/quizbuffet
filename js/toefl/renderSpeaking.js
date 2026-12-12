// Listen and Repeat and Take an Interview, one sentence or question per screen. One tap plays the
// prompt and then records for the item's time. Listen and Repeat sentences stay hidden (it is a
// listening task) unless there is no speech voice. Without a microphone the timer still runs.
import { esc } from './esc.js';
import { speechReady } from './speechReady.js';
import { speakScript } from './speakScript.js';
import { getMic } from './getMic.js';
import { recordFor } from './recordFor.js';
import { recordings } from './recordings.js';

export function renderSpeaking(ctx, name, scr, el) {
  const t = scr.task, item = scr.sub, st = ctx.state.sections[name];
  const repeat = t.type === 'listen-repeat';
  const list = repeat ? t.sentences : t.questions;
  const secs = item.seconds || (repeat ? 10 : 45);
  el.innerHTML = `
    <p class="toefl-kind">${repeat ? 'Listen and Repeat' : 'Take an Interview'} · ${list.indexOf(item) + 1} of ${list.length}</p>
    <p class="toefl-setting">${esc(t.scenario)}</p>
    <p class="toefl-help">${repeat
      ? `Listen to the sentence once, then say it back exactly as you heard it. You have ${secs} seconds.`
      : `Listen to the question, then answer out loud. You have ${secs} seconds and no preparation time.`}</p>
    <div class="toefl-prompt"></div>
    <div class="toefl-rec" aria-live="polite"></div>`;
  const promptEl = el.querySelector('.toefl-prompt');
  const recEl = el.querySelector('.toefl-rec');
  const live = () => el.isConnected;
  const showText = () => { promptEl.innerHTML = `<p class="toefl-said">${esc(item.text)}</p>`; };
  const showDone = url => {
    recEl.innerHTML = url
      ? `<p class="toefl-status">Recorded. Play it back here or later in the review.</p><audio controls src="${url}"></audio>`
      : '<p class="toefl-status">This item is finished. Tap Next.</p>';
  };
  if (st.played[item.id]) {
    if (!repeat) showText();
    return showDone(recordings[item.id]);
  }
  speechReady().then(ok => {
    if (!live()) return;
    if (!ok) { recEl.innerHTML = '<p class="toefl-note">No speech voice in this browser, so the prompt is shown as text.</p>'; showText(); }
    recEl.insertAdjacentHTML('beforeend', `<button type="button" class="toefl-btn toefl-btn-main toefl-go">${ok ? 'Play and record' : 'Start recording'}</button>`);
    recEl.querySelector('.toefl-go').addEventListener('click', () => {
      st.played[item.id] = true;
      ctx.save();
      const spoken = ok ? speakScript([{ speaker: 'A', text: item.text }], { A: 'female' }, live) : Promise.resolve();
      recEl.innerHTML = ok ? '<p class="toefl-status">Listen.</p>' : '';
      Promise.all([spoken, getMic()]).then(([, stream]) => {
        if (!live()) return null;
        if (!repeat) showText();
        recEl.innerHTML = `<p class="toefl-status">${stream ? 'Recording. Speak now.' : 'No microphone, so nothing is recorded. Say your answer out loud anyway.'} <span class="toefl-clock toefl-rec-clock"></span></p>
          <button type="button" class="toefl-btn toefl-stop">I am done</button>`;
        return recordFor(stream, secs, recEl.querySelector('.toefl-rec-clock'), recEl.querySelector('.toefl-stop'));
      }).then(url => {
        if (url) recordings[item.id] = url;
        if (live()) showDone(url);
      });
    });
  });
}
