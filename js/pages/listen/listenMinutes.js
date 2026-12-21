// Rough minutes Listen takes for LISTEN.PER (20) questions of this set, from the real text it
// reads: the average spoken characters of up to 200 questions (questionScript.js) at LISTEN.CPS
// characters a second times the chosen speed (a voice never goes under 0.92x, below 1x the
// slowness is a rest after each sentence, as createSpeaker.js does), plus the silent beats, the
// thinking pause and the gap before the next question. An estimate: the line says "about".
import { LISTEN } from './listenOptions.js';
import { questionScript } from './questionScript.js';

export function listenMinutes(list, prefs) {
  const sample = list.slice(0, 200);
  if (!sample.length) return 0;
  const rate = prefs.rate;
  let sec = 0;
  for (const q of sample) {
    for (const s of questionScript(q, 1)) {
      if (s.kind === 'beat') sec += s.ms / 1000;
      else if (s.kind === 'gap') sec += prefs.pause;
      else {
        sec += s.say.length / (LISTEN.CPS * Math.max(rate, 0.92));
        if (rate < 1) sec += ((s.say.match(/[.!?](\s|$)/g) || []).length || 1) * (1 - rate) * 2.4;
      }
    }
    sec += LISTEN.GAP_MS / 1000;
  }
  return Math.max(1, Math.round((sec / sample.length) * LISTEN.PER / 60));
}
