// Reads ?mode=<id> for a scope ('cert' or 'domain'). Returns the registry entry when that
// mode is available there, else null. The param is dropped from the address bar when it
// names plain practice (the default needs none) or a mode that is unknown or unavailable,
// so the visitor falls back to plain practice. Canonicals never carry ?mode (setMeta.js).
import { MODES } from '../data/modes.js';

export function takeModeParam(scope) {
  const params = new URLSearchParams(location.search);
  const id = params.get('mode');
  if (id === null) return null;
  const mode = MODES.find(m => m.id === id && m.available && m.scopes.includes(scope)) || null;
  if (!mode || mode.id === 'practice') {
    params.delete('mode');
    const rest = params.toString();
    history.replaceState(history.state, '', location.pathname + (rest ? `?${rest}` : '') + location.hash);
  }
  return mode;
}
