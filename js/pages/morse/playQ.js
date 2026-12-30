// Plays the code of the question on screen (Read it only; Tap it and Ciphers have nothing to hear).
import { playCode } from './playCode.js';

export function playQ(ctx) {
  const q = ctx.run && ctx.run.qs[ctx.run.i];
  if (q && q.kind === 'read') playCode([q.code]);
}
