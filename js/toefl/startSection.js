// Starts (or restarts) a section: fresh answers and a countdown from the section's minutes.
import { trackEvent } from '../analytics/trackEvent.js';
import { renderScreen } from './renderScreen.js';

export function startSection(ctx, name, mode) {
  ctx.state.mode = mode;
  ctx.state.sections[name] = {
    status: 'active', endsAt: Date.now() + ctx.data[name].minutes * 60000,
    idx: 0, answers: {}, played: {}, taskEnds: {},
  };
  ctx.save();
  trackEvent('toefl_start', { mode, section: name });
  renderScreen(ctx, name);
  ctx.root.scrollIntoView({ block: 'start' });
}
