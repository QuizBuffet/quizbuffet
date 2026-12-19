// A visitor picked a mode (a Supercharge link or a ?mode= link): sends mode_selected and
// returns the URL to open. Plain practice resumes the current session, like the Start
// buttons; any other cert-wide mode starts a fresh mixed shuffle (the mix session is shared).
import { trackEvent } from '../analytics/trackEvent.js';
import { clearQuizSession } from '../state/clearQuizSession.js';
import { modeLaunchUrl } from './modeLaunchUrl.js';

export function selectMode(modeId, certSlug, domainSlug) {
  trackEvent('mode_selected', { cert: certSlug, domain: domainSlug || 'mix', mode: modeId });
  if (!domainSlug && modeId !== 'practice') clearQuizSession(`${certSlug}--__mix__`);
  return modeLaunchUrl(modeId, certSlug, domainSlug);
}
