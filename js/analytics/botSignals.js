// Coarse "does this look like an automated browser" check, sent with every page_view so GA4 can
// group likely bots (see "Bot check" in CLAUDE.md). Cheap synchronous reads only: no canvas, audio
// or WebGL fingerprint, no IDs, nothing stored. Each code adds its weight to bot_score; the codes
// are joined sorted ("nc,tu"), or "none". A real person can trip one weak flag (weight 1);
// treat a score of 3 or more as likely automation.
import { botTimeZone } from './botTimeZone.js';
import { platformMismatch } from './platformMismatch.js';

const CHECKS = [
  // wd: navigator.webdriver is true (automation that was not caught by the head opt-out).
  ['wd', 3, (n) => n.webdriver === true],
  // nl: no navigator.languages list, or an empty one (real browsers always list one).
  ['nl', 2, (n) => !Array.isArray(n.languages) || n.languages.length === 0],
  // sz: screen or outer window size is 0 (headless, or a window that was never drawn).
  ['sz', 2, (n, w) => !w.screen || !w.screen.width || !w.screen.height || w.outerWidth === 0 || w.outerHeight === 0],
  // ws: outer window wider or taller than the screen it is on, by more than 50px.
  ['ws', 1, (n, w) => !!w.screen && w.screen.width > 0 && (w.outerWidth > w.screen.width + 50 || w.outerHeight > w.screen.height + 50)],
  // nc: a desktop or Android Chrome user agent without window.chrome (Android WebViews are skipped:
  // in-app browsers like Facebook's are WebViews and have no window.chrome).
  ['nc', 2, (n, w, ua) => /Chrome\/\d/.test(ua) && !/; wv\)/.test(ua) && typeof w.chrome !== 'object'],
  // tp: a phone or tablet user agent with no touch points.
  ['tp', 2, (n, w, ua) => /Android|iPhone|iPad|Mobile/.test(ua) && !(n.maxTouchPoints > 0)],
  // pf: the user agent's operating system and navigator.platform disagree.
  ['pf', 2, (n, w, ua) => platformMismatch(ua, String(n.platform || ''))],
  // hc: CPU core count missing, or 1 on a desktop user agent (servers and small VMs).
  ['hc', 1, (n, w, ua) => !n.hardwareConcurrency || (n.hardwareConcurrency === 1 && !/Android|iPhone|iPad|Mobile/.test(ua))],
  // pl: no plugins on desktop Chrome (Chrome lists its 5 PDF viewer entries since 2023).
  ['pl', 1, (n, w, ua) => /Chrome\/\d/.test(ua) && !/Android|Mobile/.test(ua) && !!n.plugins && n.plugins.length === 0],
  // tu: time zone is plain UTC (data center machines; people almost always have a named zone).
  ['tu', 1, () => /^(Etc\/)?(UTC|GMT|Universal|Zulu)$/.test(botTimeZone())],
];

export function botSignals(w = window) {
  const n = w.navigator || {};
  const ua = String(n.userAgent || '');
  const hit = [];
  let score = 0;
  for (const [code, weight, test] of CHECKS) {
    let on = false;
    try { on = !!test(n, w, ua); } catch (_) { on = false; }
    if (on) { hit.push(code); score += weight; }
  }
  return { bot_score: score, bot_flags: hit.length ? hit.sort().join(',') : 'none' };
}
