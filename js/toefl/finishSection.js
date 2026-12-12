// Ends a section (Finish tapped or time ran out): scores it, saves, reports the ids-only event,
// then moves on to the next section of a full test or to the results.
import { SECTIONS } from './config.js';
import { trackEvent } from '../analytics/trackEvent.js';
import { scoreSection } from './scoreSection.js';
import { renderBetween } from './renderBetween.js';
import { renderResults } from './renderResults.js';

export function finishSection(ctx, name) {
  const st = ctx.state.sections[name];
  if (!st || st.status === 'done') return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const { correct, total } = scoreSection(ctx.data[name], st.answers);
  Object.assign(st, { status: 'done', correct, total, timedOut: Date.now() >= st.endsAt });
  ctx.save();
  trackEvent('toefl_section_complete', { section: name, correct, total });
  const next = ctx.state.mode === 'full'
    ? SECTIONS.find(s => !ctx.state.sections[s] || ctx.state.sections[s].status !== 'done')
    : null;
  if (next) renderBetween(ctx, name, next);
  else renderResults(ctx);
}
