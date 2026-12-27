// Shows the sample page ("Try it now") in the typing box: the first page of TYPING.TRY_BOOK,
// which the build wrote into the page (data-try on #typ-app). It is never counted.
import { newRun } from './newRun.js';
import { renderTyp } from './renderTyp.js';

export function openTry(ctx, quiet = false) {
  ctx.run = newRun('try', ctx.sample.text, { title: ctx.sample.title, lang: '' });
  ctx.view = 'run';
  ctx.slug = '';
  renderTyp(ctx, '', quiet);
}
