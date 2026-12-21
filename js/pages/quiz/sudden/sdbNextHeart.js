// How far the next heart is, in words: "N to the next" while hearts can still be earned, else
// that the hearts are full.
import { SD } from '../../../data/suddenDeath.js';
import { t } from '../../../i18n/t.js';

export function sdbNextHeart(run) {
  if (run.hearts >= SD.HEART_MAX) return t('sd.heartsFull', { max: SD.HEART_MAX });
  return t('sd.runNote', { every: SD.HEART_EVERY, count: SD.HEART_EVERY - run.chain });
}
