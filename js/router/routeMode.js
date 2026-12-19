// ?mode= on a test URL. On a cert or domain page (the indexed URL) it selects that mode and
// returns the URL to play it at, keeping any other params (utm). On a quiz URL it only
// validates the param and marks <body data-mode> for the engine. Returns null to stay put.
import { getRouteParams } from './initRouter.js';
import { takeModeParam } from './takeModeParam.js';
import { selectMode } from '../utils/selectMode.js';

export function routeMode(page) {
  const { cert, domain } = getRouteParams();
  const isMix = domain === '__mix__';
  const scope = page === 'cert' || isMix ? 'cert' : 'domain';
  const mode = takeModeParam(scope);
  if (page === 'quiz') { document.body.dataset.mode = mode ? mode.id : 'practice'; return null; }
  if (!mode) return null;
  const url = new URL(selectMode(mode.id, cert, page === 'domain' ? domain : null), location.origin);
  new URLSearchParams(location.search).forEach((v, k) => { if (k !== 'mode') url.searchParams.set(k, v); });
  return url.pathname + url.search;
}
