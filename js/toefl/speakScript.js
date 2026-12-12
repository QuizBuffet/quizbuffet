// Reads a script ([{speaker, text}]) aloud, one sentence at a time (long utterances get cut off in
// some browsers). isLive() is checked between sentences so leaving the screen stops the reading.
// The first sentence is spoken synchronously, inside the tap that started it.
import { castVoices } from './castVoices.js';
import { sayLine } from './sayLine.js';

export function speakScript(lines, genders, isLive = () => true) {
  const cast = castVoices(lines, genders || {});
  const parts = [];
  lines.forEach(l => String(l.text).split(/(?<=[.!?])\s+/).filter(Boolean)
    .forEach(t => parts.push({ text: t, cast: cast[l.speaker] || {}, speaker: l.speaker })));
  return new Promise(resolve => {
    const next = (i, prev) => {
      if (i >= parts.length || !isLive()) return resolve();
      const gap = prev && prev !== parts[i].speaker ? 350 : 0;
      const go = () => sayLine(parts[i].text, parts[i].cast).then(() => next(i + 1, parts[i].speaker));
      if (gap && isLive()) setTimeout(go, gap); else go();
    };
    next(0, null);
  });
}
