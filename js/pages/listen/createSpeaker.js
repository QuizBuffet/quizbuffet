// Speaks text through the Web Speech API. A voice on the device (Daniel, Samantha...) gets the
// whole part in one utterance, so its intonation flows across sentences; a network voice
// (Google's) gets sentence-sized chunks (splitChunks.js), so Chrome's cutoff of long
// utterances never bites. Pitch is the voice's own. A slow speed (below 1x) stretches a voice into a robot, so
// instead the voice stays near its natural pace (at least 0.92x) and the slowness comes from
// silent rests between sentences (600 ms at 0.75x). stop() cancels; a stale chunk's onend
// after a stop is ignored by its token. The live utterance is kept in a variable so it is not
// garbage collected before onend (a Chrome bug that leaves speech hanging). If onend never
// comes (it happens on some phones), a watchdog moves on once nothing is speaking any more.
import { splitChunks } from './splitChunks.js';

export function createSpeaker() {
  const synth = window.speechSynthesis;
  let token = 0;
  let live = null;
  let dog = 0;

  function say(text, { lang, voice, rate }, done) {
    const my = ++token;
    const onDevice = voice && voice.localService === true && !/google/i.test(voice.name);
    const slow = rate < 1;
    const voiceRate = Math.max(rate, 0.92);
    const restMs = slow ? Math.round((1 - rate) * 2400) : 0;
    const chunks = onDevice && !slow ? [String(text || '').trim()].filter(Boolean) : splitChunks(text);
    let i = 0;
    const step = () => {
      clearInterval(dog);
      if (my !== token) return;
      if (i >= chunks.length) { live = null; done(); return; }
      const chunk = chunks[i++];
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = voice?.lang || lang;
      if (voice) u.voice = voice;
      u.rate = voiceRate;
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        clearInterval(dog);
        if (restMs && i < chunks.length && my === token) dog = setTimeout(step, restMs);
        else step();
      };
      u.onend = end;
      u.onerror = end;
      live = u;
      if (synth.paused) synth.resume();
      synth.speak(u);
      const started = Date.now();
      const limit = 4000 + (chunk.length * 110) / voiceRate;
      dog = setInterval(() => {
        if (my !== token) { clearInterval(dog); return; }
        if (Date.now() - started > limit && !synth.speaking && !synth.pending) end();
      }, 1000);
    };
    step();
  }

  function stop() {
    token++;
    clearInterval(dog);
    live = null;
    synth.cancel();
  }

  return { say, stop, get live() { return live; } };
}
