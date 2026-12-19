// A visitor picked a mode (a Supercharge link or a ?mode= link): sends mode_selected and
// returns the URL to open. Plain practice resumes the current session, like the Start
// buttons; any other cert-wide mode starts a fresh mixed shuffle (the mix session is shared),
// unless the mode keeps its own state (ownSession in js/data/modes.js).
import { MODES } from '../data/modes.js';
import { trackEvent } from '../analytics/trackEvent.js';
import { clearQuizSession } from '../state/clearQuizSession.js';
import { modeLaunchUrl } from './modeLaunchUrl.js';

export function selectMode(modeId, certSlug, domainSlug) {
  trackEvent('mode_selected', { cert: certSlug, domain: domainSlug || 'mix', mode: modeId });
  const own = MODES.find(m => m.id === modeId)?.ownSession;
  if (!domainSlug && modeId !== 'practice' && !own) clearQuizSession(`${certSlug}--__mix__`);
  return modeLaunchUrl(modeId, certSlug, domainSlug);
}
