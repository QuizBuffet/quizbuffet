// The search form of one cert, built once and kept: `whole` holds the run-together forms of its
// name, code and aliases ("comptiasecurityplus", "sy0701", "secplus") plus every tail that starts
// at a word ("securityplus", "plus"), and `tokens` maps each word to how much a match on it
// counts (name, code and aliases 1, vendor .9, slug .8, category and keywords .6).
import { searchTokens } from './searchTokens.js';
import { LIVE_CATEGORY } from '../../data/certifications/liveCategory.js';

const cache = new WeakMap();

export function certSearchIndex(cert) {
  let ix = cache.get(cert);
  if (ix) return ix;
  const exact = new Set(), tails = new Set(), tokens = new Map();
  const add = (text, w, whole) => {
    const tk = searchTokens(text);
    for (const t of tk) tokens.set(t, Math.max(tokens.get(t) || 0, w));
    if (!whole || !tk.length) return;
    exact.add(tk.join(''));
    for (let i = 0; i < tk.length; i++) tails.add(tk.slice(i).join(''));
  };
  add(cert.name, 1, true);
  add(cert.code, 1, true);
  for (const a of cert.aliases || []) add(a, 1, true);
  add(cert.vendor, 0.9, false);
  add(cert.slug, 0.8, true);
  add(LIVE_CATEGORY[cert.slug] || cert.category || '', 0.6, false);
  add(cert.keywords, 0.6, false);
  ix = { exact, tails: [...tails], tokens: [...tokens] };
  cache.set(cert, ix);
  return ix;
}
