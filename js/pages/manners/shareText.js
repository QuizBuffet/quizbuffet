// The ready-made post for the share buttons: the score and the link, never the situations.
import { t } from '../../i18n/t.js';
import { MN } from '../../data/manners.js';

export function shareText(score, total) {
  return `${t('mn.shareText', { score, total })}\nhttps://quizbuffet.com${MN.PATH}?utm_source=manners&utm_medium=share&utm_campaign=manners`;
}
