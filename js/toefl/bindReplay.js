// Review-only replay: "Play it again" reads a listening script, "Hear it" a speaking prompt.
// Hidden when the browser has no speech voice.
import { speechReady } from './speechReady.js';
import { speakScript } from './speakScript.js';

export function bindReplay(el, ctx) {
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-replay],[data-say]');
    if (!b) return;
    if (speechSynthesis.speaking) speechSynthesis.cancel();
    if (b.dataset.replay) {
      const t = ctx.data.listening.tasks.find(x => x.id === b.dataset.replay);
      if (t) speakScript(t.audio, t.voices, () => el.isConnected);
      return;
    }
    for (const t of ctx.data.speaking.tasks) {
      const it = (t.sentences || t.questions || []).find(x => x.id === b.dataset.say);
      if (it) return speakScript([{ speaker: 'A', text: it.text }], { A: 'female' }, () => el.isConnected);
    }
  });
  speechReady().then(ok => {
    if (!ok) el.querySelectorAll('[data-replay],[data-say]').forEach(b => { b.hidden = true; });
  });
}
