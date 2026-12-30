// The name of a round's mode for the bar and the result card.
import { t } from '../../i18n/t.js';

export function modeName(run) {
  if (run.mode === 'cipher') return run.type === 'mix' ? t('mc.cipherMix') : t(`mc.c.${run.type}`);
  return t(`mc.mode.${run.mode}`);
}
