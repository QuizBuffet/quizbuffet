// The ready-made post for the share buttons: the score and the link, never the questions.
import { t } from '../../i18n/t.js';
import { FW } from '../../data/famousWords.js';

export function shareText(right, total) {
  return `${t('fw.shareText', { right, total })}\nhttps://quizbuffet.com${FW.PATH}?utm_source=famous_words&utm_medium=share&utm_campaign=famous_words`;
}
