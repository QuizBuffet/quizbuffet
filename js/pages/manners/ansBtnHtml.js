// One of the three answer buttons, in its own colour. After an answer ours stays solid with a white
// ring, a wrong pick turns into a dashed outline, the third fades; the tags say it in words.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { ansLabel } from './ansLabel.js';

export function ansBtnHtml(a, i, ours, got) {
  const done = got != null;
  const tags = done ? [a === got && t('mn.yours'), a === ours && t('mn.ours')].filter(Boolean) : [];
  const cls = !done ? '' : a === ours ? ' mn-is-ours' : a === got ? ' mn-is-miss' : ' mn-is-off';
  return `<button type="button" class="mn-a mn-a-${a}${cls}" data-ans="${a}"${done ? ' disabled' : ''}>${done ? '' : `<span class="mn-key" aria-hidden="true">${i + 1}</span>`}<span class="mn-al">${esc(ansLabel(a))}</span>${tags.length ? `<span class="mn-tag">${esc(tags.join(' · '))}</span>` : ''}</button>`;
}
