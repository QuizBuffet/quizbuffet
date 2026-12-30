// The modern English name of a part (ANATOMY.NAMES; English in every UI language).
import { ANATOMY } from '../../data/anatomy.js';

export const partName = id => ANATOMY.NAMES[id] || id;
