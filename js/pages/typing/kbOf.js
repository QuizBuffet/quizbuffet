// The keyboard layout in use: the visitor's stored choice (qb_typing.kb), else the layout the
// browser reported (ctx.kbGuess, see detectKb.js), else QWERTY.
import { TYPING_LAYOUTS } from '../../data/typingKeys.js';

export function kbOf(ctx) {
  const kb = ctx.store.kb || ctx.kbGuess;
  return TYPING_LAYOUTS[kb] ? kb : 'qwerty';
}
