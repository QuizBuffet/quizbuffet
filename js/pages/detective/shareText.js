// The ready-made post for the share buttons: points, hints used and the link, never the answers.
import { t } from '../../i18n/t.js';
import { DT } from '../../data/detective.js';

export function shareText(s) {
  return `${t('dt.shareText', { score: s.points, total: s.total, hints: s.hints })}\nhttps://quizbuffet.com${DT.PATH}?utm_source=detective&utm_medium=share&utm_campaign=detective`;
}
