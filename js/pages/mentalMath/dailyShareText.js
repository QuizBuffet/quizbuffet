// "QuizBuffet Mental Math Daily 10: 8/10", the squares (U+25A0 right, U+25A1 missed, plain shapes,
// no emoji) and the link. No problems or answers.
import { t } from '../../i18n/t.js';
import { shareUrl } from './shareUrl.js';

export function dailyShareText(res) {
  const n = res.filter(Boolean).length;
  return `${t('mm.dailyShare', { score: n, total: res.length })}\n${res.map(r => (r ? '\u25a0' : '\u25a1')).join('')}\n${shareUrl('daily_10')}`;
}
