// What a level of an endless Start round teaches (genLevel.js): "Fractions" for 8, "Everything mixed"
// from 14 on.
import { t } from '../../i18n/t.js';
import { MM } from '../../data/mentalMath.js';

export const levelName = lv => t(`mm.lvn.${Math.min(lv, MM.LADDER.length + 1)}`);
