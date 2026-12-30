// The ready-made post for the share buttons: the score out of the total and the link, never the
// questions or answers.
import { t } from '../../i18n/t.js';
import { AT } from '../../data/armyTest.js';

export function shareText(score, total) {
  return `${t('at.shareText', { score, total })}\nhttps://quizbuffet.com${AT.PATH}?utm_source=army_test&utm_medium=share&utm_campaign=army_test`;
}
