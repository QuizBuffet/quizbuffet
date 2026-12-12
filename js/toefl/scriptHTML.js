// The listening script as printed text, one line per turn with the speaker named.
import { esc } from './esc.js';
import { speakerLabel } from './speakerLabel.js';

export function scriptHTML(task) {
  return `<div class="toefl-script">${(task.audio || []).map(l =>
    `<p><span class="toefl-who">${speakerLabel(task, l.speaker)}:</span> ${esc(l.text)}</p>`).join('')}</div>`;
}
