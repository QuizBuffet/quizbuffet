// The build-time <title> for a path (trailing slash added) from the loaded test maps, or ''.
import { pageTitlesCache } from './pageTitlesCache.js';

export function pageTitleFor(pathname) {
  const p = pathname.endsWith('/') ? pathname : pathname + '/';
  const map = pageTitlesCache.maps[p.split('/')[1]];
  return map && typeof map[p] === 'string' ? map[p] : '';
}
