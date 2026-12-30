// The challenge scorecard as text to post: points, best combo, right answers, rank and the link.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { shareUrl } from './shareUrl.js';

export function cardShareText(r, rankName) {
  const streak = r.streak > 1 ? ` ${t('mm.shareStreak', { count: r.streak, n: fmtNum(r.streak) })}` : '';
  return `${t(r.endless ? 'mm.sharePlay' : 'mm.shareText', { points: fmtNum(r.score), combo: fmtNum(r.bestCombo), right: fmtNum(r.right), rank: rankName })}${streak}\n${shareUrl('challenge')}`;
}
