// The text of a run as one span per character (class typ-c), so each can be marked as typed,
// missed or current. A paragraph break is a return sign followed by a line break.
import { typEsc } from './typEsc.js';

export function textHtml(text) {
  let html = '';
  for (const ch of text) html += ch === '\n' ? '<span class="typ-c typ-nl">\u21b5</span><br>' : `<span class="typ-c">${typEsc(ch)}</span>`;
  return html;
}
