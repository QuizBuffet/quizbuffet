// The "Save this course" row as it looks before the course's size is known: the same lead, button
// and size line (sizes as placeholders, the line kept invisible), drawn at once so the row has its
// real height in the first paint and nothing under it jumps when the sizes arrive.
import { t } from '../i18n/t.js';

export function offlinePendingHtml() {
  return `<div class="qb-off"><span class="qb-off-lead">${t('offline.lead')}</span><button type="button" class="qb-off-btn" data-off="save">${t('offline.save')}</button>
      <span class="qb-off-note" style="visibility:hidden">${t('offline.size', { mb: '0.0', dl: '0.0' })}</span></div>`;
}
